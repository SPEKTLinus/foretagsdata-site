// Kör en oförändrad Vercel-funktion (api/*.js) i en Cloudflare Worker: bygger req/res som liknar Vercels.
export async function korVercel(handler, request) {
  const url = new URL(request.url);
  const headers = Object.fromEntries([...request.headers].map(([k, v]) => [k.toLowerCase(), v]));
  headers.host = url.host;
  let body;
  if (request.method !== "GET" && request.method !== "HEAD") {
    const typ = headers["content-type"] || "";
    try {
      if (typ.includes("application/json")) body = await request.json();
      else if (typ.includes("form")) body = Object.fromEntries(await request.formData());
      else body = await request.text();
    } catch {
      body = {};
    }
  }
  const req = {
    method: request.method,
    url: url.pathname + url.search,
    headers,
    query: Object.fromEntries(url.searchParams),
    body,
  };
  let status = 200, text = "";
  const ut = new Headers();
  const res = {
    setHeader(k, v) { ut.set(k, String(v)); return res; },
    getHeader(k) { return ut.get(k); },
    status(s) { status = s; return res; },
    json(o) { if (!ut.has("Content-Type")) ut.set("Content-Type", "application/json; charset=utf-8"); text = JSON.stringify(o); return res; },
    send(t) { text = typeof t === "object" && t !== null ? JSON.stringify(t) : String(t ?? ""); return res; },
    end(t) { if (t !== undefined) text = String(t); return res; },
    redirect(a, b) { status = typeof a === "number" ? a : 307; ut.set("Location", typeof a === "number" ? b : a); return res; },
  };
  await handler(req, res);
  const tom = status === 204 || status === 304 || request.method === "HEAD";
  return new Response(tom ? null : text, { status, headers: ut });
}
