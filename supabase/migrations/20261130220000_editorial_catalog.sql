-- Catálogo editorial: sorpresas, regalos y textos del sitio.
-- Misma política de seguridad: RLS activo, sin políticas públicas; solo service_role.

create table public.surprise_definitions (
  id text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(id) <= 64),
  day integer not null unique check (day between 1 and 29),
  type text not null check (type in (
    'carta', 'foto', 'video', 'audio', 'cancion', 'recuerdo',
    'cupon', 'regalo', 'experiencia', 'final'
  )),
  title text not null check (length(title) between 1 and 200),
  subtitle text check (subtitle is null or length(subtitle) <= 200),
  hint text check (hint is null or length(hint) <= 200),
  placeholder boolean not null default true,
  content jsonb not null,
  extras jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  constraint surprise_final_day_29 check (
    (day = 29 and type = 'final') or (day <> 29 and type <> 'final')
  )
);
comment on table public.surprise_definitions is 'Contenido editorial de cada sobre. El progreso sigue en surprise_progress por id.';

create table public.gift_definitions (
  id text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(id) <= 64),
  code text not null unique check (code ~ '^[A-Za-z0-9_-]{16,64}$'),
  kind text not null check (kind in ('cupon', 'regalo', 'experiencia')),
  title text not null check (length(title) between 1 and 200),
  description jsonb not null default '[]'::jsonb,
  redeem text check (redeem is null or length(redeem) <= 500),
  available_from_day integer not null check (available_from_day between 1 and 29),
  placeholder boolean not null default true,
  updated_at timestamptz not null default now()
);
comment on table public.gift_definitions is 'Regalos/cupones/experiencias reclamables por QR.';

create table public.site_copy (
  id text primary key default 'default' check (id = 'default'),
  copy jsonb not null,
  updated_at timestamptz not null default now()
);
comment on table public.site_copy is 'Textos de bienvenida, calendario y puerta privada. Una sola fila.';

alter table public.surprise_definitions enable row level security;
alter table public.gift_definitions enable row level security;
alter table public.site_copy enable row level security;

revoke all on table
  public.surprise_definitions, public.gift_definitions, public.site_copy
from public, anon, authenticated;

grant select, insert, update, delete on table
  public.surprise_definitions, public.gift_definitions, public.site_copy
to service_role;

-- ---------------------------------------------------------------------------
-- Seed: 29 sobres provisionales + regalo de prueba + copy del sitio
-- ---------------------------------------------------------------------------

insert into public.site_copy (id, copy) values (
  'default',
  '{
    "name": "El sapito de oro",
    "welcome": {
      "eyebrow": "Una carta para Vivi",
      "line": "Frase provisional: aquí irán unas palabras de Sebastián para recibirte.",
      "intro": "Del 1 al 29 de diciembre, cada día guarda una pequeña sorpresa. Algunas son para leer, otras para mirar, escuchar o reclamar.",
      "rhythm": "A medianoche, hora de Lima, se abre un sobre nuevo.",
      "cta": "Abrir el calendario"
    },
    "calendar": {
      "anticipation": "Mensaje provisional: Sebastián escribirá aquí algo para esperar cada día.",
      "before": "El primer sobre se abre el 1 de diciembre.",
      "birthday": "Hoy es tu día.",
      "after": "Todas las cartas siguen aquí, para cuando quieras volver."
    },
    "gate": {
      "title": "Esta carta tiene destinataria",
      "body": "Para entrar, abre el enlace privado que recibiste en este dispositivo."
    }
  }'::jsonb
) on conflict (id) do nothing;

insert into public.gift_definitions (id, code, kind, title, description, redeem, available_from_day, placeholder)
values (
  'regalo-de-prueba',
  '4S8-thJqHwgKTNh6rElT',
  'experiencia',
  'Regalo de prueba',
  '["Contenido provisional: este regalo existe solo para probar el flujo de los códigos QR.","Reemplázalo por un regalo real o elimínalo antes del 1 de diciembre."]'::jsonb,
  'Muéstrale esta pantalla a Sebastián.',
  1,
  true
) on conflict (id) do nothing;

insert into public.surprise_definitions (id, day, type, title, subtitle, placeholder, content)
select
  'dia-' || lpad(d::text, 2, '0'),
  d,
  'carta',
  'Sorpresa del ' || d || ' de diciembre',
  'Contenido provisional',
  true,
  jsonb_build_object(
    'paragraphs', jsonb_build_array(
      'Este sobre todavía está en preparación.',
      'Sebastián reemplazará este texto provisional con la sorpresa de este día.'
    )
  )
from generate_series(1, 28) as d
on conflict (id) do nothing;

insert into public.surprise_definitions (id, day, type, title, subtitle, placeholder, content)
values (
  'dia-29-final',
  29,
  'final',
  'El gran final',
  'Contenido provisional',
  true,
  '{
    "epigraph": "Epígrafe provisional: una frase breve para abrir el último sobre.",
    "chapters": [
      {
        "kind": "mensaje",
        "text": "Capítulo provisional. Sebastián irá construyendo este final durante diciembre."
      },
      {
        "kind": "carta",
        "greeting": "Saludo provisional,",
        "paragraphs": ["Esta es la estructura de la carta final. Su texto definitivo todavía no está escrito."],
        "signature": "Firma provisional"
      }
    ]
  }'::jsonb
) on conflict (id) do nothing;
