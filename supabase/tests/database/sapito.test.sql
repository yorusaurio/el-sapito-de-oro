begin;
create extension if not exists pgtap with schema extensions;

select plan(38);

-- RLS activado en todas las tablas expuestas ---------------------------------
select ok((select relrowsecurity from pg_class where oid = 'public.recipients'::regclass), 'RLS en recipients');
select ok((select relrowsecurity from pg_class where oid = 'public.access_links'::regclass), 'RLS en access_links');
select ok((select relrowsecurity from pg_class where oid = 'public.sessions'::regclass), 'RLS en sessions');
select ok((select relrowsecurity from pg_class where oid = 'public.surprise_progress'::regclass), 'RLS en surprise_progress');
select ok((select relrowsecurity from pg_class where oid = 'public.gift_claims'::regclass), 'RLS en gift_claims');
select ok((select relrowsecurity from pg_class where oid = 'public.surprise_definitions'::regclass), 'RLS en surprise_definitions');
select ok((select relrowsecurity from pg_class where oid = 'public.gift_definitions'::regclass), 'RLS en gift_definitions');
select ok((select relrowsecurity from pg_class where oid = 'public.site_copy'::regclass), 'RLS en site_copy');
select is(
  (select count(*) from pg_policies where schemaname = 'public'),
  0::bigint,
  'No existen políticas públicas: anon/authenticated no tienen acceso a filas'
);

-- anon y authenticated no pueden leer, escribir ni ejecutar funciones ---------
set local role anon;
select throws_ok('select * from public.recipients', '42501', null, 'anon no puede leer recipients');
select throws_ok('select * from public.access_links', '42501', null, 'anon no puede leer access_links');
select throws_ok($$insert into public.gift_claims (recipient_id, gift_id) values (gen_random_uuid(), 'x')$$, '42501', null, 'anon no puede insertar reclamaciones');
select throws_ok($$select public.claim_gift(gen_random_uuid(), 'regalo')$$, '42501', null, 'anon no puede reclamar regalos');
select throws_ok($$select public.issue_access_link('vivi', repeat('f', 64))$$, '42501', null, 'anon no puede crear enlaces');
reset role;

set local role authenticated;
select throws_ok('select * from public.sessions', '42501', null, 'authenticated no puede leer sesiones');
select throws_ok('select * from public.surprise_progress', '42501', null, 'authenticated no puede leer progreso');
select throws_ok($$select public.mark_surprise_opened(gen_random_uuid(), 'dia-01')$$, '42501', null, 'authenticated no puede marcar sorpresas');
reset role;

-- Flujo del servidor (service_role) ------------------------------------------
set local role service_role;

-- Aísla el escenario de residuos de pruebas de integración previas (rollback al final).
delete from public.surprise_progress
 where recipient_id = (select id from public.recipients where slug = 'vivi');
delete from public.gift_claims
 where recipient_id = (select id from public.recipients where slug = 'vivi');
delete from public.sessions
 where recipient_id = (select id from public.recipients where slug = 'vivi');
delete from public.access_links
 where recipient_id = (select id from public.recipients where slug = 'vivi');

select lives_ok($$select public.issue_access_link('vivi', repeat('a', 64), 'prueba')$$, 'service_role crea un enlace privado');
select is(
  public.open_session(repeat('b', 64), repeat('c', 64), now() + interval '1 day'),
  null::uuid,
  'Un token desconocido no abre sesión'
);
select is(
  public.open_session(repeat('a', 64), repeat('1', 64), now() + interval '1 day', 'iPhone'),
  (select id from public.recipients where slug = 'vivi'),
  'El enlace abre sesión en el dispositivo A'
);
select is(
  public.open_session(repeat('a', 64), repeat('2', 64), now() + interval '1 day', 'Laptop'),
  (select id from public.recipients where slug = 'vivi'),
  'El mismo enlace abre sesión en el dispositivo B'
);
select is(
  (select display_name from public.resolve_session(repeat('1', 64))),
  'Vivi',
  'La sesión del dispositivo A identifica a Vivi'
);

-- Progreso compartido entre dispositivos
select lives_ok(
  $$select public.mark_surprise_opened((select recipient_id from public.resolve_session(repeat('1', 64))), 'dia-01')$$,
  'Dispositivo A abre la sorpresa del día 1'
);
select is(
  (select array_agg(surprise_id) from public.surprise_progress
    where recipient_id = (select recipient_id from public.resolve_session(repeat('2', 64)))),
  array['dia-01'],
  'El dispositivo B recupera el progreso del dispositivo A'
);
select is(
  (select open_count from public.mark_surprise_opened((select id from public.recipients where slug = 'vivi'), 'dia-01')),
  2,
  'Reabrir una sorpresa es idempotente y solo incrementa el contador'
);

-- Reclamación única
select is(
  (select newly_claimed from public.claim_gift((select id from public.recipients where slug = 'vivi'), 'regalo-de-prueba')),
  true,
  'La primera reclamación se registra'
);
select is(
  (select newly_claimed from public.claim_gift((select id from public.recipients where slug = 'vivi'), 'regalo-de-prueba')),
  false,
  'La segunda reclamación no crea otra fila'
);
select is(
  (select count(*) from public.gift_claims where gift_id = 'regalo-de-prueba'),
  1::bigint,
  'Solo existe una reclamación por regalo'
);
select throws_ok(
  $$insert into public.gift_claims (recipient_id, gift_id) select id, 'regalo-de-prueba' from public.recipients where slug = 'vivi'$$,
  '23505',
  null,
  'La restricción única impide duplicados incluso con inserciones directas'
);

-- Expiración y revocación
insert into public.sessions (recipient_id, token_hash, expires_at)
select id, repeat('3', 64), now() - interval '1 minute' from public.recipients where slug = 'vivi';
select is(
  (select count(*) from public.resolve_session(repeat('3', 64))),
  0::bigint,
  'Una sesión expirada no se resuelve'
);
select lives_ok($$select public.revoke_session(repeat('2', 64))$$, 'Se puede cerrar una sesión concreta');
select is((select count(*) from public.resolve_session(repeat('2', 64))), 0::bigint, 'La sesión cerrada ya no se resuelve');
select is(public.revoke_access('vivi'), 2, 'revoke_access revoca todas las sesiones no revocadas (incluida la expirada)');
select is(
  public.open_session(repeat('a', 64), repeat('4', 64), now() + interval '1 day'),
  null::uuid,
  'Un enlace revocado ya no abre sesión'
);
reset role;

-- Storage privado
select is((select public from storage.buckets where id = 'sorpresas'), false, 'El bucket de multimedia es privado');

-- Catálogo editorial sembrado
select is((select count(*) from public.surprise_definitions), 29::bigint, 'Hay 29 sorpresas en el catálogo');
select is((select type from public.surprise_definitions where day = 29), 'final', 'El día 29 es tipo final');
select ok((select exists(select 1 from public.gift_definitions where id = 'regalo-de-prueba')), 'Existe el regalo de prueba');

select * from finish();
rollback;
