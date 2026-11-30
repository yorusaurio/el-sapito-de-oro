-- El sapito de oro — esquema inicial
--
-- Modelo de seguridad:
--   * Todas las tablas tienen RLS activado y NINGUNA política para anon/authenticated:
--     desde la Data API pública no se puede leer ni escribir nada.
--   * Solo el servidor de Next.js (con la clave service_role) accede a los datos,
--     a través de las funciones de este archivo y de lecturas acotadas por recipient_id.
--   * Los tokens de acceso y de sesión se guardan únicamente como hash SHA-256.
--   * El contenido de las sorpresas vive en el código; aquí solo se guarda el progreso.

-- ---------------------------------------------------------------------------
-- Tablas
-- ---------------------------------------------------------------------------

create table public.recipients (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  display_name text not null check (length(display_name) between 1 and 80),
  welcomed_at timestamptz,
  created_at timestamptz not null default now()
);
comment on table public.recipients is 'Destinataria(s) del calendario. Hoy: Vivi.';

create table public.access_links (
  id uuid primary key default gen_random_uuid(),
  recipient_id uuid not null references public.recipients (id) on delete cascade,
  token_hash text not null unique check (token_hash ~ '^[0-9a-f]{64}$'),
  label text check (length(label) <= 80),
  created_at timestamptz not null default now(),
  expires_at timestamptz,
  revoked_at timestamptz,
  last_used_at timestamptz,
  use_count integer not null default 0 check (use_count >= 0)
);
comment on table public.access_links is 'Enlaces privados. Solo se guarda el hash del token, nunca el token.';
create index access_links_recipient_id_idx on public.access_links (recipient_id);

create table public.sessions (
  id uuid primary key default gen_random_uuid(),
  recipient_id uuid not null references public.recipients (id) on delete cascade,
  access_link_id uuid references public.access_links (id) on delete set null,
  token_hash text not null unique check (token_hash ~ '^[0-9a-f]{64}$'),
  user_agent text check (length(user_agent) <= 300),
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  expires_at timestamptz not null,
  revoked_at timestamptz
);
comment on table public.sessions is 'Sesiones de dispositivo creadas al abrir un enlace privado (cookie HttpOnly).';
create index sessions_recipient_id_idx on public.sessions (recipient_id);
create index sessions_access_link_id_idx on public.sessions (access_link_id);

create table public.surprise_progress (
  recipient_id uuid not null references public.recipients (id) on delete cascade,
  surprise_id text not null check (surprise_id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(surprise_id) <= 64),
  first_opened_at timestamptz not null default now(),
  last_opened_at timestamptz not null default now(),
  open_count integer not null default 1 check (open_count >= 1),
  primary key (recipient_id, surprise_id)
);
comment on table public.surprise_progress is 'Sorpresas descubiertas. surprise_id es el id estable definido en el código.';

create table public.gift_claims (
  id uuid primary key default gen_random_uuid(),
  recipient_id uuid not null references public.recipients (id) on delete cascade,
  gift_id text not null unique check (gift_id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(gift_id) <= 64),
  status text not null default 'claimed' check (status in ('claimed', 'redeemed', 'cancelled')),
  claimed_at timestamptz not null default now(),
  redeemed_at timestamptz,
  note text check (length(note) <= 500)
);
comment on table public.gift_claims is 'Reclamaciones de regalos. gift_id es único: cada regalo se reclama una sola vez.';
create index gift_claims_recipient_id_idx on public.gift_claims (recipient_id);

-- ---------------------------------------------------------------------------
-- Row Level Security: activado en todo, sin políticas públicas (deny by default)
-- ---------------------------------------------------------------------------

alter table public.recipients enable row level security;
alter table public.access_links enable row level security;
alter table public.sessions enable row level security;
alter table public.surprise_progress enable row level security;
alter table public.gift_claims enable row level security;

revoke all on table
  public.recipients, public.access_links, public.sessions, public.surprise_progress, public.gift_claims
from public, anon, authenticated;

grant select, insert, update, delete on table
  public.recipients, public.access_links, public.sessions, public.surprise_progress, public.gift_claims
to service_role;

-- ---------------------------------------------------------------------------
-- Funciones (solo ejecutables por service_role)
-- ---------------------------------------------------------------------------

-- Intercambia un enlace privado válido por una sesión nueva. Devuelve el recipient_id o null.
create function public.open_session(
  p_token_hash text,
  p_session_hash text,
  p_expires_at timestamptz,
  p_user_agent text default null
) returns uuid
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_link_id uuid;
  v_recipient_id uuid;
begin
  update public.access_links
     set last_used_at = now(), use_count = use_count + 1
   where token_hash = p_token_hash
     and revoked_at is null
     and (expires_at is null or expires_at > now())
  returning id, recipient_id into v_link_id, v_recipient_id;

  if v_link_id is null then
    return null;
  end if;

  insert into public.sessions (recipient_id, access_link_id, token_hash, expires_at, user_agent)
  values (v_recipient_id, v_link_id, p_session_hash, p_expires_at, left(p_user_agent, 300));

  return v_recipient_id;
end;
$$;

-- Devuelve la destinataria de una sesión vigente y registra la actividad.
create function public.resolve_session(p_session_hash text)
returns table (recipient_id uuid, display_name text, welcomed_at timestamptz)
language plpgsql
security invoker
set search_path = ''
as $$
#variable_conflict use_column
begin
  return query
  with active as (
    update public.sessions s
       set last_seen_at = now()
     where s.token_hash = p_session_hash
       and s.revoked_at is null
       and s.expires_at > now()
    returning s.recipient_id
  )
  select r.id, r.display_name, r.welcomed_at
    from active a
    join public.recipients r on r.id = a.recipient_id;
end;
$$;

create function public.revoke_session(p_session_hash text)
returns void
language sql
security invoker
set search_path = ''
as $$
  update public.sessions set revoked_at = now()
   where token_hash = p_session_hash and revoked_at is null;
$$;

create function public.mark_welcomed(p_recipient_id uuid)
returns void
language sql
security invoker
set search_path = ''
as $$
  update public.recipients set welcomed_at = coalesce(welcomed_at, now()) where id = p_recipient_id;
$$;

-- Registra que una sorpresa fue abierta. Idempotente: conserva la primera fecha.
create function public.mark_surprise_opened(p_recipient_id uuid, p_surprise_id text)
returns table (first_opened_at timestamptz, open_count integer)
language plpgsql
security invoker
set search_path = ''
as $$
#variable_conflict use_column
begin
  return query
  insert into public.surprise_progress as sp (recipient_id, surprise_id)
  values (p_recipient_id, p_surprise_id)
  on conflict (recipient_id, surprise_id) do update
     set last_opened_at = now(), open_count = sp.open_count + 1
  returning sp.first_opened_at, sp.open_count;
end;
$$;

-- Reclama un regalo de forma atómica. La restricción única sobre gift_id garantiza
-- que dos solicitudes simultáneas no puedan crear dos reclamaciones.
create function public.claim_gift(p_recipient_id uuid, p_gift_id text)
returns table (claim_id uuid, status text, claimed_at timestamptz, newly_claimed boolean)
language plpgsql
security invoker
set search_path = ''
as $$
#variable_conflict use_column
begin
  return query
  insert into public.gift_claims as gc (recipient_id, gift_id)
  values (p_recipient_id, p_gift_id)
  on conflict (gift_id) do nothing
  returning gc.id, gc.status, gc.claimed_at, true;

  if not found then
    return query
    select gc.id, gc.status, gc.claimed_at, false
      from public.gift_claims gc
     where gc.gift_id = p_gift_id and gc.recipient_id = p_recipient_id;
  end if;
end;
$$;

-- Crea un enlace privado nuevo (opcionalmente revocando los anteriores y sus sesiones).
create function public.issue_access_link(
  p_recipient_slug text,
  p_token_hash text,
  p_label text default null,
  p_revoke_others boolean default false
) returns uuid
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_recipient_id uuid;
  v_link_id uuid;
begin
  select id into v_recipient_id from public.recipients where slug = p_recipient_slug;
  if v_recipient_id is null then
    raise exception 'No existe la destinataria "%"', p_recipient_slug;
  end if;

  if p_revoke_others then
    update public.access_links set revoked_at = now()
     where recipient_id = v_recipient_id and revoked_at is null;
    update public.sessions set revoked_at = now()
     where recipient_id = v_recipient_id and revoked_at is null;
  end if;

  insert into public.access_links (recipient_id, token_hash, label)
  values (v_recipient_id, p_token_hash, p_label)
  returning id into v_link_id;

  return v_link_id;
end;
$$;

-- Revoca todos los enlaces y sesiones de una destinataria. Devuelve cuántas sesiones cerró.
create function public.revoke_access(p_recipient_slug text)
returns integer
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_recipient_id uuid;
  v_sessions integer;
begin
  select id into v_recipient_id from public.recipients where slug = p_recipient_slug;
  if v_recipient_id is null then
    raise exception 'No existe la destinataria "%"', p_recipient_slug;
  end if;

  update public.access_links set revoked_at = now()
   where recipient_id = v_recipient_id and revoked_at is null;
  update public.sessions set revoked_at = now()
   where recipient_id = v_recipient_id and revoked_at is null;
  get diagnostics v_sessions = row_count;
  return v_sessions;
end;
$$;

revoke execute on function
  public.open_session(text, text, timestamptz, text),
  public.resolve_session(text),
  public.revoke_session(text),
  public.mark_welcomed(uuid),
  public.mark_surprise_opened(uuid, text),
  public.claim_gift(uuid, text),
  public.issue_access_link(text, text, text, boolean),
  public.revoke_access(text)
from public, anon, authenticated;

grant execute on function
  public.open_session(text, text, timestamptz, text),
  public.resolve_session(text),
  public.revoke_session(text),
  public.mark_welcomed(uuid),
  public.mark_surprise_opened(uuid, text),
  public.claim_gift(uuid, text),
  public.issue_access_link(text, text, text, boolean),
  public.revoke_access(text)
to service_role;

-- ---------------------------------------------------------------------------
-- Datos iniciales y Storage
-- ---------------------------------------------------------------------------

insert into public.recipients (slug, display_name)
values ('vivi', 'Vivi')
on conflict (slug) do nothing;

-- Bucket PRIVADO para fotos, videos y audios. Sin políticas en storage.objects:
-- solo el servidor (service_role) puede leer y firmar URLs temporales.
insert into storage.buckets (id, name, public)
values ('sorpresas', 'sorpresas', false)
on conflict (id) do nothing;
