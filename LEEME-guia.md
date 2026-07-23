# 🚀 Guía para publicar tu Panel Financiero (gratis)

Tu panel lee **en vivo** la base de Notion "💰 Mis Movimientos" y se actualiza solo.
Ya dejé creado el sitio en tu Netlify: **panel-finanzas-familia** y la base ya está enlazada.
Solo faltan 2 cosas que tú haces una vez: **(A)** darle permiso a Notion y **(B)** publicar el código.

---

## PASO A — Crear la "llave" de Notion (2 minutos)

1. Entra a 👉 https://www.notion.so/my-integrations
2. Clic en **"New integration"** (Nueva integración).
   - Nombre: `Panel Finanzas` · Tipo: **Internal**.
   - Asóciala a tu espacio de trabajo.
3. Clic en **"Save"**. Verás un **"Internal Integration Secret"** (empieza con `ntn_` o `secret_`).
   👉 **Cópialo** (es tu llave). No la compartas con nadie.
4. Abre tu base **💰 Mis Movimientos** en Notion → botón **•••** (arriba a la derecha)
   → **"Connections"** / "Conexiones" → busca **Panel Finanzas** y conéctala.
   (Esto le da permiso a la web para leer tus datos.)

---

## PASO B — Publicar el código en Netlify

### Opción recomendada: conectar con GitHub (una vez, y luego se actualiza solo)

1. Sube esta carpeta a un repositorio de GitHub (con GitHub Desktop o subiendo los archivos
   en github.com → "New repository" → "uploading an existing file").
2. En Netlify: https://app.netlify.com → **"Add new site" → "Import an existing project"**
   → elige GitHub → selecciona tu repositorio.
3. Netlify detecta `netlify.toml` solo. Clic en **"Deploy"**.

### Opción rápida: arrastrar la carpeta

1. Entra a 👉 https://app.netlify.com/drop
2. Arrastra **toda la carpeta `finanzas`** a la página.
3. Espera a que termine. Te dará una dirección web.

> Si al abrir la web ves una **lista de archivos** en vez del panel, o dice
> "función no encontrada", avísame y lo ajusto en un minuto.

---

## PASO C — Pegar la llave de Notion en Netlify

1. En Netlify, entra a tu sitio → **Site configuration → Environment variables**.
2. Clic en **"Add a variable"** y crea:
   - **Key:** `NOTION_TOKEN`  · **Value:** (pega la llave del Paso A)  → guarda.
3. (Opcional pero recomendado, para que nadie más lo vea) agrega otra:
   - **Key:** `PANEL_PASSWORD`  · **Value:** una contraseña que tú elijas.
4. Ve a **Deploys → "Trigger deploy" → "Deploy site"** para que tome la llave.

✅ Listo. Abre la dirección web de tu sitio y verás tu panel con datos reales.
Cada vez que Claudia registre algo en Gmail o tú clasifiques en Notion, **recarga la página** y ahí estará.

---

## Notas
- Todo es **gratis** (Netlify free + Notion free).
- La base de datos sigue siendo **Notion** — nada cambia en cómo Claudia la llena.
- Variables ya configuradas por mí: `NOTION_DATABASE_ID` (el id de tu base).
- Si algo falla, la web te muestra un mensaje claro de qué revisar.
