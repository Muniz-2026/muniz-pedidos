/* MUÑIZ Pedidos - service worker  ·  v312
     · v312: Command Center, the demo check of Dec 16: Live's "idling 45m+" counts the same units as Fleet's IDLING 45M+
       (heard from in 3 h, engine on 45 min+, trucks and equipment; Fleet's tile says how many of each). Live's crews: a
       workday is a day a third of the crew trucks worked (a weekend day one truck worked no longer pushes real days out),
       "N active crews", and the tips name the foremen not counted. People, PM cards and Live's supervisors show the
       person's truck, not equipment under their name. Haul's foreman card shows the job number in force today (the
       office's dated list). GPS VERIFIED (Live, Fuel) names the POs with no GPS fix, which count against the %; Tie-out
       says "no GPS fix" for them, not "no tracker".
     · v311: Catalog photos: RSS 100533 (UM12810 vibrator, 1-1/8" head) no longer shows a picture of the 1-1/2"
       (38 mm) head. Its photo is out of fotos_rss.json and fotos_hd_rss.json (FOTOS hashes rewritten) and its picture
       link is out of catalog_rss.json; patch271 clears the same link in the catalog table. No exact photo exists online.
     · v310: Pedidos: phones no longer get catalog prices (foremen never see them, office only). The live catalog asks for no
       price, the built-in list and the catalog files carry none, and the copy saved on a phone loses its prices the first time
       it opens; orders go out with no price (the server prices each line itself, patch264, which must run first). The supplier
       email's NTE price comes from the office price list after the office PIN; the supervisors' tray hides $ when the server
       sends none. Command Center Live: the COMMITTED · 7 DAYS tile is hidden (the week's total stays in SPEND · 14
       DAYS); the other tiles fill whole rows.
     · v309: Command Center Ledger: "fed through" (the feeder's last check, amber when late) and the files it could not add
       (NEEDS A LOOK); BILLED for a month still filling compares the same days of the month before (also Projects);
       English for the station-ticket codes in Fuel. Fuel: a PO's gallons and $ from its station tickets are rounded
       (no 107.69000000000001), and gas or dyed diesel the PO declared no longer flags "Statement says REGULAR, PO says
       DIESEL" (the server's fuel bill check flags undeclared gas since Sep 17; diesel on a gas PO still flags).
     · v308: Command Center, after the Dec 9 demo check: every number with something behind it opens that list in every room,
       Haul's sides and dossiers included (a chip says what is showing; the chip's ✕ or the same tile again clears it). Fuel:
       FLAGGED counts real problems (roster flags and notes counted apart; a flag it does not know, like the fuel bill check's,
       counts), the odometer shows the reading the check used, no BY UNIT tab. Live / Fleet: silent trackers alike, pickup miles
       on 7 days, far units out of the map fit, a star at the office.
       Bar charts labeled under the bars. Catalog NO PHOTO counts what the phones show. Rules: an English label and meaning for
       every knob. Orders: an automatic PO reads "the approver · PO issued automatically". Projects: "Roster from the
       look-ahead", fixed in place. Haul FOREMEN reads a spare truck with no registered driver. Permits: PAST EXPIRY is its own
       number; "N of the last 7 days". Ledger tiles in ink. Activity: the office order button in English. Pedidos: the built-in
       name lists corrected. This header keeps the 10 newest notes (git has the rest).
     · v307: Pedidos, fixes from a test with 5 first-time users (Dec 8). CASI LISTO says inside the card that the office already
       has the order (S####) or that there is no signal, with no notice over its buttons. ¿ERES TÚ? the first time a phone uses a
       name or switches names. Taps in the first instant of a screen don't count. Fuel step 3: tapping the grey GENERAR PO says
       what is missing; 0 miles warns (never blocks); a reload while REGISTRANDO… no longer makes a second PO; the fuel tapped on
       the station card stays picked. Hauling: ← during PIDIENDO PO… and the same truck again gives the same H PO. A name typed
       with page code shows as text. Nobody approves their own order from the phone that sent it. Catalog: what can't be bought
       goes last and says the office orders it; chips in one order with accents; "Toca el material para agregarlo". New name
       needs first and last name. Spanish labels (SUPERVISORES, GERENTES DE PROYECTO, + INGLÉS), "Clave incorrecta", one time
       format, no colored dots on the fuel cards. The phone's BACK button does what the screen's ← does (it left the app).
       After a rerun of the 5 users (Dec 9): the catalog no longer jumps under a second tap; a double tap on SÍ, YA LO MANDÉ
       no longer opens "add to the previous order"; the same items ordered again later the same day are a new order (they were
       dropped as a repeat); a fuel request still in the air plus SACAR OTRO no longer makes a second PO; a fuel badge picks
       that fuel only; Hauling asks for the office PIN itself after the app was closed (the tap did nothing) and keeps the
       same H PO across a restart; names are letters only; "1 pieza", "obra"; the cart's − at 1 offers DESHACER; nobody
       rejects their own order either.
       After a third run (Dec 9): a double tap no longer lands on the next screen (VER MI PEDIDO, ENTRAR, MATERIALES, the
       office PIN pad, Hauling); closing the app at ¿ERES TÚ? asks again; MATERIALES on an office name asks for the office PIN
       first; PEDIDO ENVIADO shows the S number and updates in place, with MIS PEDIDOS and VOLVER AL MENÚ; a fuel PO still in
       the air after a restart shows PO PENDIENTE (same request again); fuel chips 44 px, odometer tenths dropped, "millas";
       store list ← goes to the menu; long text wraps; Spanish wording fixes.
     · v306: Pedidos HAULING: after the yard, "¿Qué camión va?" (V-FEC, V-JCE, V-JLI, V-RLO or CAMIÓN RENTADO); the PO carries
       the truck (patch253), whose GPS gives the job: Marcelo's = the job site it unloads at next, Pilot Knob = the one it came
       from. Command Center HAUL gets a fifth side, POs: the H POs with truck, job and cost code, SET CODE (the office's code
       wins), filters, search and ↓ EXCEL in the PO Number List layout. Activity names the Hauling screens and buttons.
     · v305: Pedidos HAULING: after TU PO ES, LISTO asks "¿Ya lo anotaron en el ticket?" (SÍ, YA QUEDÓ / VOLVER AL PO), like fuel.
     · v304: Pedidos: a HAULING card on Tito's menu (under COMBUSTIBLE). Tap it, pick MARCELO'S or PILOT KNOB, and the phone
       shows a PO number H1001, H1002… (create_haul_po, patch252; needs the office PIN). Nobody else sees the card.
     · v303: Command Center Fuel and Orders: the WHEN date filter is a small calendar that fits the box (the From/To date boxes
       ran off the right edge in Edge, with a sideways scrollbar). Click a day, or a first and last day; double-click applies.
     · v302: Command Center Fuel and Orders filters: opening WHEN again with a date already set no longer blanks the page (v301
       bug); the date fields take any day (the calendar was limited to the range on screen); a filter that fails closes itself.
     · v301: Command Center Fuel: the PURCHASE ORDERS headers filter like Excel. WHEN takes a day or a from/to range, any date on
       file; WHO, UNIT, FUEL, JOBSITE and STATION open a checklist with search, OK and Clear. Phones get the same buttons above the list.
       Orders gets the same: WHEN, FOREMAN, PROV, JOBSITE, SUPERVISOR, STATUS and LANE.
   Two jobs: (1) load instantly and work offline in the field, (2) make sure
   nobody is stuck on an old version. Rules:
     · Same-origin app files (html/js/css/json) are NETWORK-FIRST with a short
       timeout: if there is signal the phone always runs the newest files;
       if not, it falls back to the copy it has. The network fetch asks the
       server to revalidate (no-cache), so unchanged files come back as a tiny
       304 and cost almost nothing.
     · When a new sw.js is published (this file changes), the new worker takes
       over immediately (skipWaiting + clients.claim). Since v212 updater.js reloads
       each open page at a safe moment (never in the middle of an order or a PO); a page without it
       is reloaded by the worker after 1.5 s. So a push reaches all phones the next time they look.
     · Remote product photos go to the network: an <img> answer is opaque (status 0), so no copy is
       kept (Nov 10 audit). Supabase REST, function
       and auth calls bypass the worker: nothing from the database is stored on the
       device, and the office machine stops filling Cache Storage with every poll (v213).
     · The phones pre-cache only the phone pages: the Command Center files are cached
       on first use by the office browser, not pushed to every foreman phone (v213).
     · sw.js itself is never answered from the phone's copy: updater.js reads it
       to know the published version (v213).
     · When code (html/js/css) has to come from the phone's copy, the page is
       told (MUNIZ_STALE, and in its MUNIZ_VERSION answer): it may be running an
       older version than the one published (v213).
   Publishing rule: EVERY push must change this file (bump the version below).
   The version line is what makes phones notice. */
const CACHE = "muniz-pedidos-v312";
const SHELL = [
  "./","./index.html","./updater.js","./app.js","./styles.css","./pedidos-ui.css","./pedidos-motion.js","./manifest.json","./config.js","./link_rescue.js","./pedidos_db.js","./mz_track.js","./pedidos_menu.js","./camion.js","./camion.css","./catalog_ace.json","./catalog_cmc.json","./catalog_rss.json","./catalog_whitecap.json","./fuel.html","./fuel.js","./fuel.css","./bandeja.html","./bandeja.js","./bandeja.css",
  "./icon-192.png","./icon-512.png","./apple-touch-icon.png","./fuel.webmanifest"
];
const NET_TIMEOUT_MS = 3500;
/* without these the app cannot run: if they fail to download, the install fails
   and the phone KEEPS the version it has (old cache is never deleted first) */
const CRITICAL = ["./index.html","./updater.js","./app.js","./styles.css","./config.js","./link_rescue.js","./pedidos_db.js","./pedidos_menu.js","./fuel.js"];
/* the pages the phones keep a copy of: with no signal and no copy of their own, only these fall back to the Pedidos
   home. Any other page (the Command Center, admin) is only ever answered with itself (v226) */
const PHONE_PAGES = SHELL.filter(u => u === "./" || /\.html$/.test(u)).map(u => new URL(u, location.href).pathname);

/* v251 · product photos have their own copy on the phone, and a release does not throw it away. Before, every release
   emptied the whole copy and GitHub Pages stamps every file as new on each deploy, so each phone downloaded all the photos
   again (11 MB) after every release, and read 15 MB of them on every open. Each photo file is kept under the hash of its
   content (FOTOS): the same hash is answered from the phone with no request; a new hash is downloaded once.
   A release that changes a photo file rewrites FOTOS (tools/release/v251/fotos_map.js) — a stale hash = stale photos. */
const FOTOS = {"fotos_ace.json":"c5703c1898c2aa80","fotos_cmc.json":"05b6f8bfffea2264","fotos_rss.json":"b8b3c634e881c122","fotos_whitecap.json":"de6bfcbec2fd7483","fotos_hd_ace.json":"659b6a19950089c9","fotos_hd_cmc.json":"1106d7e476e8478f","fotos_hd_rss.json":"6c44e790e1348497","fotos_hd_whitecap.json":"6d2985d4406f1921"};
const FCACHE = "muniz-fotos";
const THUMBS = ["fotos_ace.json","fotos_cmc.json","fotos_rss.json","fotos_whitecap.json"];
const isFoto = n => Object.prototype.hasOwnProperty.call(FOTOS, n);
const fotoKey = n => new URL("./" + n + "?h=" + FOTOS[n], location.href).href;
const fotoBusy = new Map();
async function fotoSha(buf) { const d = await crypto.subtle.digest("SHA-256", buf); return Array.from(new Uint8Array(d)).map(x => x.toString(16).padStart(2, "0")).join(""); }
/* older versions of a photo file go once its current version is on the phone (or the file is no longer used) */
async function fotoPrune(c) {
  const keep = new Set(Object.keys(FOTOS).map(fotoKey));
  for (const r of await c.keys()) {
    if (keep.has(r.url)) continue;
    const n = new URL(r.url).pathname.split("/").pop();
    if (!isFoto(n) || await c.match(fotoKey(n), { ignoreVary: true })) await c.delete(r);
  }
}
/* download one photo file into the photo copy (one download at a time per file); true = it is on the phone */
function fotoFill(n) {
  if (fotoBusy.has(n)) return fotoBusy.get(n);
  const p = (async () => {
    try {
      const c = await caches.open(FCACHE), key = fotoKey(n);
      if (await c.match(key, { ignoreVary: true })) return true;
      const res = await fetch(new Request("./" + n, { cache: "no-cache" }));
      if (!res || res.status !== 200) return false;
      await c.put(key, res);
      await fotoPrune(c);
      return true;
    } catch (err) { return false; } finally { fotoBusy.delete(n); }
  })();
  fotoBusy.set(n, p); return p;
}
/* the copies an earlier version kept inside its release copy move over, when they are byte for byte the current file */
async function fotoSeed() {
  const c = await caches.open(FCACHE);
  for (const n of Object.keys(FOTOS)) {
    try {
      if (await c.match(fotoKey(n), { ignoreVary: true })) continue;
      const old = await caches.match(new URL("./" + n, location.href).href, { ignoreVary: true });
      if (!old || old.status !== 200) continue;
      const buf = await old.arrayBuffer();
      if ((await fotoSha(buf)).slice(0, 16) !== FOTOS[n]) continue;
      await c.put(fotoKey(n), new Response(buf, { status: 200, headers: { "Content-Type": "application/json" } }));
    } catch (err) { }
  }
}
async function fotoServe(n) {
  try {
    const c = await caches.open(FCACHE), key = fotoKey(n);
    const hit = await c.match(key, { ignoreVary: true }); if (hit) return hit;
    await fotoFill(n);
    const got = await c.match(key, { ignoreVary: true }); if (got) return got;
  } catch (err) { }
  try { return await fetch("./" + n); } catch (err) { return Response.error(); }   // the copy could not be kept (no room): the network, as before
}

self.addEventListener("install", (e) => { e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  const ok = await Promise.all(SHELL.map(u => c.add(new Request(u, { cache: "no-cache" })).then(() => u, () => null)));
  const missing = CRITICAL.filter(u => ok.indexOf(u) < 0);
  if (missing.length) { await caches.delete(CACHE); throw new Error("install incomplete: " + missing.join(",")); }
  /* v251 · photos: what the phone already has moves over; only a missing or changed thumbnail file is downloaded */
  try { await fotoSeed(); await Promise.all(THUMBS.map(fotoFill)); } catch (err) { }
  self.skipWaiting();
})()); });

/* pages that run updater.js answer MUNIZ_ACK and reload themselves at a safe
   moment. Pages that DON'T answer are old builds with no updater: after 1.5 s
   the worker reloads them itself (client.navigate), so even phones stuck on a
   weeks-old version come over the first time they open the app. */
const acked = new Set();
self.addEventListener("activate", (e) => { e.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => k !== CACHE && k !== FCACHE).map(k => caches.delete(k)));
  try { await fotoPrune(await caches.open(FCACHE)); } catch (err) { }
  await self.clients.claim();
  const cl = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  cl.forEach(c => c.postMessage({ type: "MUNIZ_SW_ACTIVATED", cache: CACHE }));
  await new Promise(r => setTimeout(r, 1500));
  for (const c0 of cl) {
    if (acked.has(c0.id)) continue;                       // a page with updater.js: it reloads itself at a safe moment
    let c = null; try { c = await self.clients.get(c0.id); } catch (err) { }   // must be re-fetched right before navigate() or Chromium ignores it
    if (!c || typeof c.navigate !== "function") continue;
    try { await Promise.race([c.navigate(c.url), new Promise(r => setTimeout(r, 3000))]); } catch (err) { }   // the navigation happens; its promise may never settle
  }
})()); });

/* ---------- push notifications (Command Center) ----------
   The database pings notify-po, which sends a Web Push to every office phone
   that turned notifications on in Mando. We show it and, on tap, open Mando. */
self.addEventListener("push", (e) => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (err) { d = { title: "Muñiz · Command Center", body: e.data ? e.data.text() : "" }; }
  const title = d.title || "Muñiz · Command Center";
  e.waitUntil(self.registration.showNotification(title, {
    body: d.body || "", tag: d.tag || undefined, renotify: !!d.tag,
    icon: "./icon-192.png", badge: "./icon-192.png", timestamp: d.ts || Date.now(),
    data: { url: d.url || "./mando.html", tag: d.tag || "" }
  }));
});
/* v249 · a tap opens the exact thing the push is about (Tito, Nov 9: "when i click on an order notification I want it to open up
   that exact order and not just take me to the orders tab. Same with the idle notification I want it to take me to the live tab
   and go to that exact fleet location that is idling"). The database names each push by what it is about — tag mat-/matpo-<order
   id>, fuel-<fuel PO id>, notracker-<F####>, fidle-/dump-<tracker id> — and the Command Center opens #order/…, #fuelpo/… and
   #unit/… (mando.js MZjump). Any other push keeps its own address. A notification shown before v249 has its tag on itself. */
function exactLink(url, tag) {
  const t = String(tag || ""); let m;
  if ((m = /^(?:mat|matpo)-(\d+)$/.exec(t))) return "./mando.html#order/" + m[1];
  if ((m = /^fuel-(\d+)$/.exec(t))) return "./mando.html#fuelpo/" + m[1];
  if ((m = /^notracker-(F\d+)$/i.exec(t))) return "./mando.html#fuelpo/" + m[1].toUpperCase();
  if ((m = /^(?:fidle|dump)-(\d+)$/.exec(t))) return "./mando.html#unit/" + m[1];
  return url;
}
function ourPage(u) { try { const x = new URL(u || "./mando.html", self.registration.scope); return x.origin === self.location.origin ? x.href : null; } catch (err) { return null; } }
/* an open Command Center from v249 on opens the link in place and answers MUNIZ_OPENED; an older one doesn't answer */
const asked = new Map();
function askPage(client, url) {
  return new Promise(res => {
    const id = Math.random().toString(36).slice(2);
    let t = 0;
    const done = ok => { clearTimeout(t); asked.delete(id); res(ok); };
    asked.set(id, () => done(true));
    t = setTimeout(() => done(false), 2000);
    try { client.postMessage({ type: "MUNIZ_OPEN", url: url, id: id }); } catch (err) { done(false); }
  });
}
/* v283 · dispatch (spec2 §7): a push to a big-truck driver (tag "haul-<stop id>", sent by dsp_announce through notify-po only
   in LIVE) opens or focuses the PHONE app on ./index.html#camion, never the Command Center. An open Pedidos window is only
   focused, never navigated: a driver in the middle of a fuel PO keeps his screen (the trucker screen re-reads its stop when the
   app comes back to the front). No Pedidos window (or focus refused) → a new one on ./index.html#camion. */
function haulOpen() {
  const target = ourPage("./index.html#camion");
  return (async () => {
    const wins = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const ours = wins.filter(c => ourPage(c.url) && !/mando\.html/.test(c.url));
    const phone = ours.find(c => { try { const p = new URL(c.url).pathname; return /\/(index\.html)?$/.test(p); } catch (err) { return false; } }) || ours[0];
    if (phone) { try { await phone.focus(); return; } catch (err) { } }
    await self.clients.openWindow(target);
  })();
}
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const data = e.notification.data || {};
  const plain = ourPage(data.url) || ourPage("./mando.html");   // only our own pages open from a notification
  const target = ourPage(exactLink(data.url, data.tag || e.notification.tag)) || plain;
  if (/^haul-/.test(String(data.tag || e.notification.tag || ""))) { e.waitUntil(haulOpen()); return; }   // v283 · dispatch: the phone app
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const mando = wins.find(c => /mando\.html/.test(c.url));
    if (!mando) { await self.clients.openWindow(target); return; }
    try { await mando.focus(); } catch (err) { }
    if (target !== plain && await askPage(mando, target)) return;
    /* a page from before v249 (or no answer): the push's own address, as before */
    if (typeof mando.navigate === "function") { try { await Promise.race([mando.navigate(plain), new Promise(r => setTimeout(r, 3000))]); } catch (err) { } }
  })());
});

self.addEventListener("message", (e) => {
  const d = e.data || {};
  if (d.type === "MUNIZ_ACK" && e.source) acked.add(e.source.id);
  if (d.type === "MUNIZ_SKIP_WAITING") self.skipWaiting();
  /* v251 · the page asks for a photo file to be kept (the ACE zoom photos): downloaded only if it is not on the phone */
  if (d.type === "MUNIZ_WARM_FOTOS" && Array.isArray(d.names)) e.waitUntil(Promise.all(d.names.filter(isFoto).map(fotoFill)));
  if (d.type === "MUNIZ_OPENED" && asked.has(d.id)) asked.get(d.id)();   // v249: the page opened the notification's link
  if (d.type === "MUNIZ_VERSION" && e.source) e.source.postMessage({ type: "MUNIZ_SW_VERSION", cache: CACHE, stale: stale.has(e.source.id) });
});

/* v247: pages that just opened from the phone's copy: their files come from that copy at once for 20 s */
const fast = new Map();
function markFast(id) { if (!id) return; const now = Date.now(); fast.set(id, now); fast.forEach((t, k) => { if (now - t > 60000) fast.delete(k); }); }
/* pages whose code came from the cache because the network failed or was too slow (kept 10 min) */
const stale = new Map();
function markStale(id) {
  if (!id) return;
  const now = Date.now(); stale.set(id, now);
  stale.forEach((t, k) => { if (now - t > 600000) stale.delete(k); });
  self.clients.get(id).then(c => { if (c) c.postMessage({ type: "MUNIZ_STALE", cache: CACHE }); }, () => { });
}

function withTimeout(p, ms) {
  return new Promise((res, rej) => { const t = setTimeout(() => rej(new Error("timeout")), ms); p.then(v => { clearTimeout(t); res(v); }, err => { clearTimeout(t); rej(err); }); });
}

self.addEventListener("fetch", (e) => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (/\/sw\.js$/.test(url.pathname)) return;         // the version check (updater.js) always asks the server
    const fn = url.pathname.split("/").pop();
    if (isFoto(fn) && !url.search) { e.respondWith(fotoServe(fn)); return; }   // v251: photos from their own copy, by content hash
    const nav = req.mode === "navigate", code = nav || /(\.(html?|js|css)|\/)$/.test(url.pathname), cid = e.resultingClientId || e.clientId;
    // app files: newest if there is signal, cached copy if not
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      const ask = () => fetch(new Request(req, { cache: "no-cache" })), net = ask();
      if (!nav && cid && fast.has(cid) && Date.now() - fast.get(cid) < 20000) {
        const quick = await c.match(req);
        if (quick) { net.then(res => { if (res && res.status === 200) c.put(req, res.clone()); }, () => { }); return quick; }
      }
      try {
        const res = await withTimeout(net, NET_TIMEOUT_MS);
        if (res && res.status === 200) { c.put(req, res.clone()); return res; }
        if (res && res.status === 304) { const cached = await c.match(req); if (cached) return cached; }
        const cached = await c.match(req); if (cached && code) { markStale(cid); if (nav) markFast(cid); } return cached || res;
      } catch (err) {
        const cached = await c.match(req) || (nav ? await c.match(req, { ignoreSearch: true }) : undefined);
        if (cached) { if (code) markStale(cid); if (nav) markFast(cid); return cached; }
        if (nav && PHONE_PAGES.indexOf(url.pathname) >= 0) { const home = await c.match("./index.html"); if (home) { markStale(cid); markFast(cid); return home; } }
        /* no copy on this device (the Command Center is saved on first use, and every release starts an empty copy):
           a slow answer is still the right page, so wait for it; a page load asks again for ~8 s (a computer just
           back from sleep has no network for a moment). Never another page instead (v226) */
        let tries = nav ? 6 : 1;
        for (let p = net; ; p = ask()) {
          try { const res = await p; if (res && res.status === 200) c.put(req, res.clone()); return res; }
          catch (err2) { if (--tries <= 0) return Response.error(); }
          await new Promise(r => setTimeout(r, 1500));
        }
      }
    })());
    return;
  }
  // Supabase REST, function and auth calls: straight to the network, never stored on the device
  if (/^\/(rest|functions|auth)\/v1\//.test(url.pathname)) return;
  // product photos (remote): try network, fall back to cache, else the emoji placeholder handles it
  e.respondWith((async () => {
    try { const res = await fetch(req);
      if (res && res.status === 200) caches.open(CACHE).then(c => c.put(req, res.clone()));
      return res;
    } catch (err) { const cached = await caches.match(req); return cached || Response.error(); }
  })());
});
