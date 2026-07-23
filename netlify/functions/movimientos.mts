import type { Context, Config } from "@netlify/functions";

// Lee la base "💰 Mis Movimientos" de Notion en vivo y la devuelve como JSON limpio.
// El token se guarda como variable de entorno en Netlify (NUNCA en el código).

const NOTION_VERSION = "2022-06-28";
const DEFAULT_DB_ID = "ffec06b3dd284a95b056b4ebaa75f83a";

export default async (req: Request, _context: Context) => {
  const token = Netlify.env.get("NOTION_TOKEN");
  const dbId = Netlify.env.get("NOTION_DATABASE_ID") || DEFAULT_DB_ID;

  // Protección con contraseña OPCIONAL: solo se activa si defines PANEL_PASSWORD en Netlify.
  const panelPassword = Netlify.env.get("PANEL_PASSWORD");
  if (panelPassword) {
    const key = req.headers.get("x-panel-key");
    if (key !== panelPassword) {
      return json({ error: "auth", mensaje: "Contraseña incorrecta." }, 401);
    }
  }

  if (!token) {
    return json({ error: "config", mensaje: "Falta configurar NOTION_TOKEN en Netlify (Site settings → Environment variables)." }, 500);
  }

  try {
    const movimientos: any[] = [];
    let cursor: string | undefined;

    do {
      const body: Record<string, unknown> = {
        page_size: 100,
        sorts: [{ property: "Fecha", direction: "ascending" }],
      };
      if (cursor) body.start_cursor = cursor;

      const res = await fetch(`https://api.notion.com/v1/databases/${dbId}/query`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Notion-Version": NOTION_VERSION,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const detalle = await res.text();
        return json({ error: "notion", status: res.status, mensaje: "Notion no respondió bien. Revisa el token y que la base esté compartida con la integración.", detalle }, 502);
      }

      const data = await res.json();
      for (const page of data.results ?? []) {
        const p = page.properties ?? {};
        movimientos.push({
          f: p["Fecha"]?.date?.start ?? null,
          desc: joinText(p["Descripción"]?.title),
          cat: p["Categoría"]?.select?.name ?? "❓ Sin clasificar",
          tipo: p["Tipo"]?.select?.name ?? "",
          monto: p["Monto (S/)"]?.number ?? 0,
          det: joinText(p["🔍 Detalle real"]?.rich_text),
        });
      }
      cursor = data.has_more ? data.next_cursor : undefined;
    } while (cursor);

    return json({ ok: true, updated: new Date().toISOString(), movimientos }, 200, 60);
  } catch (e: any) {
    return json({ error: "server", mensaje: "Error al consultar Notion.", detalle: String(e?.message ?? e) }, 500);
  }
};

function joinText(arr: any): string {
  if (!Array.isArray(arr)) return "";
  return arr.map((x: any) => x.plain_text ?? "").join("");
}

function json(obj: unknown, status = 200, cacheSeconds = 0) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": cacheSeconds ? `public, max-age=${cacheSeconds}` : "no-store",
    },
  });
}

export const config: Config = {
  path: "/api/movimientos",
};
