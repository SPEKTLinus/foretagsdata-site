// foretagsdata-site på Cloudflare: statiska filer + samma api/-funktioner som på Vercel (oförändrade).
// Appen pratar alltid med foretagsdata.spekt.se: /api/licens, /api/uppdatering, /api/abonnemang, version.json.
import { korVercel } from "./vercel-adapter.js";
import abonnemang from "../api/abonnemang.js";
import bestall from "../api/bestall.js";
import borttagning from "../api/borttagning.js";
import licens from "../api/licens.js";
import prov from "../api/prov.js";
import uppdatering from "../api/uppdatering.js";

const API = {
  "/api/abonnemang": abonnemang,
  "/api/bestall": bestall,
  "/api/borttagning": borttagning,
  "/api/licens": licens,
  "/api/prov": prov,
  "/api/uppdatering": uppdatering,
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const fn = API[url.pathname.replace(/\/$/, "")];
    if (fn) return korVercel(fn, request);
    return env.ASSETS.fetch(request);
  },
};
