// KRANG CRM - Firma del preventivo via link.
// GET ?k=<codice>: restituisce il preventivo CIFRATO (la chiave non e' mai qui). POST {k,r}: salva la risposta CIFRATA del cliente (una sola).
// Il server conosce solo l'impronta SHA-256 del codice e due testi cifrati: non legge ne' preventivo ne' firma.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const ORIGINS = ["https://ivanopregnolato-rgb.github.io"];
const PER_IP_HOUR = 40;
function cors(req: Request) {
  const o = req.headers.get("origin") || "";
  return {
    "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0],
    "Access-Control-Allow-Headers": "content-type, apikey, authorization, x-client-info",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Vary": "Origin",
  };
}
const out = (req: Request, body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors(req), "Content-Type": "application/json", "Cache-Control": "no-store" } });
const hex = async (s: string) =>
  [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))].map((x) => x.toString(16).padStart(2, "0")).join("");
const URL_ = Deno.env.get("SUPABASE_URL")!, SK = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const H = { apikey: SK, Authorization: `Bearer ${SK}`, "Content-Type": "application/json" };
const rest = (path: string, init: RequestInit = {}) => fetch(`${URL_}/rest/v1/${path}`, { ...init, headers: { ...H, ...(init.headers || {}) } });
const B64U = /^[A-Za-z0-9_-]+$/;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(req) });
  let k = "", r = "";
  if (req.method === "GET") k = new URL(req.url).searchParams.get("k") || "";
  else if (req.method === "POST") {
    try { const b = await req.json(); k = String(b?.k ?? ""); r = String(b?.r ?? ""); } catch { return out(req, { err: "bad" }, 400); }
    if (r.length < 20 || r.length > 200000 || !B64U.test(r)) return out(req, { err: "bad" }, 400);
  } else return out(req, { err: "method" }, 405);
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(k)) return out(req, { err: "link" }, 404);
  const h = await hex(k);
  const q = await rest(`quote_links?h=eq.${h}&select=doc,resp,exp,resp_at`);
  const qj = q.ok ? await q.json() : [];
  if (!qj.length) return out(req, { err: "link" }, 404);
  const row = qj[0];
  if (new Date(row.exp).getTime() < Date.now()) return out(req, { err: "scaduto" }, 410);
  if (req.method === "GET") return out(req, { doc: row.doc, done: !!row.resp, at: row.resp_at });
  if (row.resp) return out(req, { err: "gia" }, 409);
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "?";
  const ipx = (await hex("kcrm-quote|" + ip)).slice(0, 24);
  const hr = new Date(Date.now() - 36e5).toISOString();
  const c = await rest(`quote_links?ipx=eq.${ipx}&resp_at=gte.${hr}&select=h`, { headers: { Prefer: "count=exact", Range: "0-0" } });
  const n = parseInt((c.headers.get("content-range") || "0/0").split("/")[1] || "0", 10) || 0;
  if (n >= PER_IP_HOUR) return out(req, { err: "tetto" }, 429);
  const up = await rest(`quote_links?h=eq.${h}&resp=is.null`, {
    method: "PATCH", headers: { Prefer: "return=representation" },
    body: JSON.stringify({ resp: r, resp_at: new Date().toISOString(), ipx }),
  });
  if (!up.ok) return out(req, { err: "salva" }, 500);
  if (!(await up.json()).length) return out(req, { err: "gia" }, 409);
  rest(`quote_links?exp=lt.${new Date(Date.now() - 30 * 864e5).toISOString()}`, { method: "DELETE" }).catch(() => {});
  return out(req, { ok: true });
});
