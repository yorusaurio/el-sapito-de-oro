# El sapito de oro

Experiencia privada de Adviento (1–29 de diciembre de 2026) para Vivi: un sobre por día, a medianoche en hora de Lima (`America/Lima`).

Regalo de Sebastián. Sin registro tradicional: acceso por enlace privado intercambiado por una cookie de sesión HttpOnly.

Panel de administración en `/admin` (contraseña) para editar sobres, regalos, textos y ver el progreso.

---

## 1. Arquitectura

| Capa | Ubicación | Rol |
|---|---|---|
| Presentación | `src/app`, `src/components` | UI de Vivi + panel `/admin` |
| Dominio | `src/domain` | Desbloqueo, vistas seguras, validación de catálogo |
| Contenido | Supabase + `src/content` | **Fuente de verdad en DB**; TS = semilla/ejemplos |
| Infraestructura | `src/lib` | Sesiones (Vivi y admin), Supabase, media firmada |

Principios:

- El catálogo editorial vive en `surprise_definitions`, `gift_definitions` y `site_copy`.
- Las sorpresas futuras **nunca** se entregan al cliente: el servidor valida la fecha de Lima.
- No hay cliente Supabase en el navegador ni `NEXT_PUBLIC_` de claves de API.
- Sesión de Vivi y sesión de admin son cookies distintas e independientes.

---

## 2. Estructura del proyecto

```text
el-sapito-de-oro/
├── scripts/                 # enlace, QR, admin:hash
├── src/
│   ├── app/
│   │   ├── admin/           # panel editorial
│   │   ├── acceso/
│   │   ├── calendario/
│   │   ├── sorpresa/[dia]/
│   │   └── regalo/[codigo]/
│   ├── components/
│   ├── content/             # semilla + ejemplos de tipos
│   ├── domain/
│   └── lib/
├── supabase/migrations/
├── tests/
├── netlify.toml
└── .env.example
```

---

## 3. Instalar y arrancar

```bash
npm install
npx supabase start
cp .env.example .env.local
```

En `.env.local`, usa las claves de `npx supabase status` y genera la contraseña del admin:

```bash
npm run admin:hash -- "tu-contraseña"
# pega ADMIN_PASSWORD_HASH=... en .env.local (formato scrypt:N:r:p:... sin comillas)
# Reinicia npm run dev después de cambiar el .env.local
```

```bash
npm run dev
```

Abre `http://localhost:3000/admin/login`.

---

## 4. Panel de administración

URL: `/admin` (tras login en `/admin/login`).

| Sección | Qué hace |
|---|---|
| Resumen | Contadores y actividad reciente |
| Sobres | Lista 1–29 y editor (JSON tipado + subida de media) |
| Regalos | CRUD, códigos QR, estado de reclamación |
| Progreso | Timeline de aperturas y reclamaciones de Vivi |
| Acceso | Crear / renovar / revocar el enlace privado |
| Textos | Bienvenida, calendario y puerta privada |

El contenido del sobre se edita como JSON (ver plantillas en `src/content/surprises/ejemplos.ts`). El `id` del día es inmutable.

Sube fotos/videos/audios desde el editor del día; copia la ruta devuelta al JSON (`path`).

---

## 5. Supabase

Migraciones:

1. `…_init_sapito.sql` — progreso, sesiones, RLS, bucket.
2. `…_editorial_catalog.sql` — catálogo editorial + seed de 29 días.

Local: `npx supabase db reset` o `npx supabase migration up`.  
Remoto: `npx supabase db push` (o SQL Editor).

---

## 6. Variables de entorno

| Variable | Uso |
|---|---|
| `SUPABASE_URL` | Proyecto (solo servidor) |
| `SUPABASE_SERVICE_ROLE_KEY` | Solo servidor |
| `NEXT_PUBLIC_SITE_URL` | Dominio público (enlaces y QR) |
| `SUPABASE_MEDIA_BUCKET` | Bucket privado (default `sorpresas`) |
| `ADMIN_PASSWORD_HASH` | Hash scrypt del panel `/admin` |
| `SAPITO_PREVIEW_NOW` | Solo local: simular fecha |

---

## 7. Enlace de Vivi y QR

Desde el panel (**Acceso**) o por CLI:

```bash
npm run enlace -- nuevo
npm run enlace -- nuevo --renovar
npm run enlace -- revocar
npm run qr
```

---

## 8. Despliegue Netlify

1. Conecta el repo (`netlify.toml` ya configurado).
2. Configura las variables (incluida `ADMIN_PASSWORD_HASH` de producción).
3. Aplica ambas migraciones en el Supabase de producción.
4. Genera el enlace de Vivi y entra a `/admin` con tu contraseña.

---

## 9. Seguridad

- Admin: cookie HttpOnly (`__Host-sapito-admin` en producción), distinta de la de Vivi.
- RLS deny-by-default en todas las tablas; solo `service_role` desde el servidor.
- Login admin con retraso fijo ante fallo.
- No compartas el hash ni la contraseña; renueva con `npm run admin:hash`.

---

## 10. Pruebas

```bash
npm test
npm run typecheck
npm run build
npm run test:db
npm run test:integration   # con next dev + .env.local
```

---

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Desarrollo |
| `npm run admin:hash -- "…"` | Hash de contraseña admin |
| `npm run enlace -- nuevo` | Enlace privado de Vivi |
| `npm run qr` | QR desde `gift_definitions` |
| `npm test` / `test:db` / `test:integration` | Pruebas |
