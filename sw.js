/* MUÑIZ Pedidos - service worker  ·  v310
     · v310: Pedidos: phones no longer get catalog prices (foremen never see them, office only). The live catalog asks for no
       price, the built-in list and the catalog files carry none, and the copy saved on a phone loses its prices the first time
       it opens; orders go out with no price (the server prices each line itself, patch264, which must run first). The supplier
       email's NTE price comes from the office price list after the office PIN; the supervisors' tray hides $ when the server
       sends none.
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
     · v300: Pedidos: Hector Segura left Muniz. Off the built-in name list (PERSONAL) and the office PO screen's "who picks it up" list (CHOFERES).
     · v299: Pedidos: the "PO … ya lo tiene · pasa a recoger" notice is a small dark card at the bottom (above any bottom bar), not a
       green band over the header and search. It hides after 6 s, goes away with a swipe in any direction or the ✕, and tapping it
       opens MIS PEDIDOS. Once per PO per phone, and an office phone viewing as a foreman does not get it.
     · v298: Command Center: type-to-search lists in forms (Add item, cost code, names, units, places) open a themed list that
       matches the other dropdowns, in place of the browser's own popup; every typed word is searched, accents ignored.
     · v297: Pedidos: every catalog photo shows the item itself. A content check of all 595 photos failed 107: 75 are replaced by
       the exact part (62, checked by the number or size printed on it) or the same plain item, size or product line (13), and 20
       with no right photo found are taken out (no photo is better than a wrong one); parche248 removes their web photo links.
     · v296: Pedidos: the AI's matches in the catalog search no longer carry the black "✨ SUGERIDO" mark; they still go first
       in the same list, and adding one still teaches the typed word to that item. When the search shows look-alike items
       (the orange "No encontré … exacto" box), the box also says which store has the item when the AI names one ("Lo tiene …").
     · v295: Pedidos: 143 catalog photos that were blurry, soft, missing or wrong are replaced by sharp ones from the maker, the
       distributor or a store that sells the same item (the exact brand and part where the name has one). Command Center product
       editor: a new photo needs at least 800 px on its long side once its white border is cut, and a blown-up photo is refused.
     · v294: Pedidos: the catalog search understands the foremen's words: the store's best matches by meaning (Claude, the catalog-ai Edge
       Function, parche242) go first in the same list, marked SUGERIDO; adding one teaches the word to that item; whole words and word starts
       rank above letters inside another word ("drill" no longer finds "ladrillo" first). Same search box, nothing new to tap.
     · v293: Command Center Projects → 6-WEEK LOOK-AHEAD: the Friday look-ahead workbook brought in (read on the office computer: crews by week, each with its job and contract) as a grid of the next six weeks, and the picked job's scope on the map beside it with SET STATUS, so the Friday meeting stays on one screen (parche239).
     · v292: Command Center Projects → SCOPE: every project's Nearmap scope lines, areas and pins on the map in red / blue / green (not started / in progress / done); click them (or drag a box) and set the status; BRING IN NEARMAP FILES brings each project's export in once, checked first (parche238); the 811 ticket window's map shows the scope near the ticket.
     · v291: Command Center People: DELETE PERSON on one of two names for the same person moves everything to the other name, then deletes it (merge_person, parche212); RESTORE moves it back.
     · v290: Pedidos: CRISTIAN ALEXIS SANCHEZ on the home name list in place of Omar Alfredo Hernandez (approved by José Luis Zamarripa, truck V-OHE); with parche237 a person inactive in People leaves the phones' list.
     · v289: Command Center Haul → DISPATCH → REQUESTS fits a laptop window: beside the map the table no longer scrolls sideways (every ⋯ in sight) and its cells break only between words.
     · v288: Command Center Haul → DISPATCH: REQUESTS is one table (a row per request, the truck it goes on in that truck's color, Unassigned with the reason) beside the map of the trucks' routes; what the office can do is in each row's ⋯ menu.
     · v287: Command Center Haul → DISPATCH: a route opens on a page of its own (its stops as a timeline with planned vs actual, the map of its road driven and still planned, Planned vs Actual by week and month).
     · v286: Command Center Haul → DISPATCH: on a phone the toolbar's "Rule ran …" lines up with the mode and the GPS age.
     · v285: Command Center Haul → DISPATCH opens on ROUTES: one table of the four big dump trucks (route, driver, start time, its stops as boxes, deviation, stop status, current stop), every stop from the truck's own GPS in every mode (parche231); a row opens the truck's day with its map; the rest of the board one click away.
     · v284: Pedidos: a truck driver whose phone reloads the page (the phone bringing it back, or a new version arriving while he chooses the station) comes back on fuel, not on the material stores; if fuel cannot open he goes back to the names with a message instead of a blank screen; the menu's three "no abrió" messages now show (pedidos_menu.js 2.16).
     · v283: Pedidos: CAMIÓN — a big-truck driver sees his next stop and a foreman can ask for a truck (dispatch); while the dispatch mode is off nothing changes on any phone.
     · v282: Command Center Haul → Foremen / Truckers payroll: a job with several job numbers (CAUDI) takes the one the office's dated list has in force that day (parche227).
     · v281: Fuel: when the miles typed fit another truck, one tap puts that truck's plate in (the phone's plate memory after a truck swap).
     · v280: Command Center fuel PO odometer: TENTHS (tenths digit typed) and NO_READING shown; red only for a real mismatch (parche226).
     · v279: Command Center Orders: EDIT ITEMS — change quantities or remove items on an order after its PO (office; parche224).
     · v278: Command Center Haul → Foremen / Truckers payroll: a day is the truck's whole day (it stopped counting at 5 PM) and first / last on a job site are real GPS times (parche221).
     · v277: Haul → Small dumps: each truck's route today on the map, like Truckers (its own color, on its label and tile).
     · v276: Haul → Foremen: on a day a foreman changed trucks, the trucks in the order he drove them.
     · v275: Command Center Haul → Foremen: one line per foreman (a truck change no longer makes a second line).
     · v274: Command Center Haul: click a stop in a day's list (foreman or trucker) and the map goes to that stop.
     · v273: Command Center maps: the moving triangle points the way the truck is driving (GPS heading).
     · v272: Command Center maps: the moving triangle is the same size as the circles.
     · v271: Command Center maps: a moving unit is a triangle (Fleet / Live, Haul, Projects) + legends.
     · v270: Command Center PERMITS: a live ticket's chip ("Live · N days left") is green.
     · v269: Command Center PERMITS: "no live ticket" counted and listed by place (a truck and its machines at one spot = one line), the past-expiry list reads the days with no live ticket there, utilities that rarely answer are not flagged (parche216).
     · v268: Command Center PERMITS: the 811 / ROW board (parche213's locate_board): renew today, crews without a ticket, permits ending, not marked; paste ticket numbers; ticket, permit and crew-place windows; search. Before parche213 the old room shows.
     · v267: Command Center Haul → FOREMEN: a truck is named by who drove it that week (truck_drivers) and a truck-day can carry the office's cost code (payroll_day_codes), parche211.
     · v266: Command Center Haul: UNKNOWN PLACES · TEACH THE SYSTEM moved to the bottom of the page.
     · v265: Command Center Fleet / Live map: a click on empty map or the search box's ✕ clears a highlight and shows every unit again.
     · v264: Command Center Fleet / Live map: full screen (corner button, Esc to leave) + find any unit inside it.
     · v263: Command Center order window: the jobsite list = the scheduled jobs (jobsites table), not only past orders.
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
     · v214: the office PIN lives in the database (parche175): MODO OFICINA asks office_unlock,
       the accepted PIN travels with PEDIR PARA and TICKET, config.js carries names only.
     · v215: supervisors enter the bandeja by tapping their name (parche176); only the office types a PIN.
     · v216: the Command Center's EDIT PO also changes a fuel PO's station (parche177).
     · v217: the Command Center's ACTIVITY room fits an iPhone (phone cards, feed times).
     · v218: the Command Center on a phone: rooms switch at once, ACTIVITY opens fast, search fits.
     · v219: tapping a room tab leaves the search (the box clears, the room shows).
     · v220: the fuel app no longer re-sends old failed attempts (they became ghost POs).
     · v226: a page this device has no copy of waits for the network instead of opening as another page (Oct 27:
       the Command Center opened as Pedidos). Only the phone pages fall back to the Pedidos home.
     · v227: the Command Center's browser tab shows its plain name (no badge count in front).
     · v234: the Command Center's Fleet room has no TRUCK IDLE tile (it counted 8 days and skid steers' work as truck idle).
     · v235: the Command Center's Fuel → IDLE tab has no IDLE · TRUCKS & PICKUPS total tile.
     · v236: the Command Center's ACTIVITY feed scrolls back through the whole day (it showed the newest 160 rows).
     · v237: the Command Center's Permits room: a ROW permit turns amber 14 days before it expires (parche188), and
       a permit replaced before its date reads "replaced · valid through <date>", not "expired".
     · v238: the fuel app refuses an odometer that doesn't match Fleetio + the GPS miles since (parche189; the
       office can still go ahead), and the Command Center's fuel PO window shows each PO's odometer check.
     · v239: the odometer never stops a fuel PO (Tito, Oct 29: "do not block anyone from being able to fuel"):
       a reading that doesn't match only warns, and the office sees the PO flagged (parche190).
     · v240: a long order's approval text carries a short link (texts over ~1,000 characters reached Miguel's phone
       without the order in the link): the supervisor's phone loads the order from the server (order_for_link,
       parche192); a cut link is rescued the same way; a link that can't open tells Tito and offers the Bandeja.
     · v241: the Command Center's Haul room has a FOREMEN side, and on it and on TRUCKERS the week of where each one
       worked (the job site the truck sat at most of the day, from its GPS, and that job's cost code from the crew
       emails), with an Excel of foremen and truckers for payroll (Claudia, Nov 6).
     · v242: weeks on that grid open at once (the nightly payroll_days answers when parche193 has run, the week before
       read ahead, GPS read eight trucks at a time otherwise), and the whole Command Center redraws and refreshes in the
       background without blocking a click or a scroll (Tito, Nov 6: "laggy and not very smooth").
     · v243: every map in the Command Center's Haul room has the Fleet / Live map's style switch (MAP, STREETS,
       NEARMAP AERIAL, LABELS).
     · v244: every Haul map zooms with the mouse wheel, like the Fleet map.
     · v245: a fuel PO that meets a moment with no signal tries again by itself (same tap, up to 25 s) before SIN SEÑAL;
       the Command Center shows such a blip in grey ("no signal for a moment · F#### went through 3 s later").
     · v246: the Command Center's Live map shows only what the board's tab lists (All, Crews, Moving, Idling, Dark).
     · v247: the phone app's iPhone pass (docs/DESIGN.md): readable sizes, 44 px taps, clear errors, undo, a page that
       opened from the phone's copy takes its files from that same copy at once (no 3.5 s wait per file).
     · v248: the OFICINA button and MODO OFICINA show only under an office name (Tito, Claudia). A phone where the office
       PIN had been entered showed them under every name tapped after it.
     · v249: tapping a notification opens the exact thing it is about: an order's push opens that order, a fuel PO's push
       that PO, an idle truck's push the Live map on that truck (Tito, Nov 9). The push's tag carries the id.
     · v250: speed, quick fixes after the Nov 9 audit: the pages connect to the database while they load, the catalog
       files start with the scripts, the Command Center builds its number / time formatters once and reads its ten live
       lists together on first load. Nothing changes in how phones cache or update.
     · v251: the product photos are kept in their own copy ("muniz-fotos") under the hash of their content, and a release
       no longer deletes or re-downloads them (it was 11 MB per phone per release). The catalog asks for a vendor's photos
       when that vendor is opened, not for all of them on every open. Code files: exactly as before.
     · v252: the Command Center's CREWS ON SITE comes from the foremen's trucks — where each has been working (payroll's
       places) and where it is now — not from the crew email (Tito, Nov 10). Phones: nothing changes.
     · v253: Pedidos' bottom bars end above the iPhone home indicator (index.html viewport-fit=cover: iOS answered
       0 for the safe area, and the green PEDIR PARA / MANDAR button ran off the bottom of the screen, Nov 10).
     · v254: Pedidos: the read-aloud buttons are gone for everyone (ESCUCHAR MI PEDIDO on the cart, ESCUCHAR EL
       PEDIDO on the supervisor's review, the Bandeja's speaker): 0 taps since Oct 22 (Tito, Nov 10: "it is not being used").
     · v255: Pedidos: the marking paint is ordered by the can (1–11) or by the box of 12, at most one box per order;
       a box goes in the order as 12 cans of the same code, the way ACE bills it (Tito, Nov 10). Everything else is unchanged.
     · v256: the Command Center's search opens the exact record: a fuel PO's window, an invoice's window (its lines),
       a statement ticket, a person's card, not only the room (Tito, Nov 10). Phones: nothing changes.
     · v257: Pedidos: the cart has no COPIAR TEXTO button (foremen's and supervisors' carts): MANDAR sends the order.
       It was tapped once in 3,865 taps since Oct 22 (Tito, Nov 10: "I do not understand the purpose of that").
     · v258: Pedidos: a short notice closes when the screen changes. "Pedido vaciado · DESHACER" stayed up
       to 10 s on the next screens, the name list too (Tito, Nov 10: "that looks buggy").
     · v259: the Command Center's fuel PO window gets NOTES, the same as an order's window: a running log,
       office only, who and when on every note (Tito, Nov 10). Phones: nothing changes.
     · v260: the Command Center's Fuel room has no STATION STATEMENTS tab or tile (Tito, Nov 10: "It is
       irrelevant"). The station tickets still reconcile the fuel POs. Phones: nothing changes.
     · v261: Pedidos: no screen flashes between a name and its menu. The menu showed for a frame before the office
       PIN pad, and the store list showed for a moment before the menu (after the PIN) (Tito, Nov 10: "glitchy").
     · v262: fixes from the Nov 10 audit. Command Center: three reads that the database cut at 1,000 rows (ODOMETER
       vs GPS, the Haul truckers' live trails, the events list) read every page; Spanish that still showed is English;
       duplicate orders have a tag and are not counted twice. Phones: ACTIVITY sees the real screen after IR AL INICIO on
       an approval link (and updater.js can update that phone); the office PARA MÍ name line is 13 px.
   Publishing rule: EVERY push must change this file (bump the version below).
   The version line is what makes phones notice. */
const CACHE = "muniz-pedidos-v310";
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
const FOTOS = {"fotos_ace.json":"c5703c1898c2aa80","fotos_cmc.json":"05b6f8bfffea2264","fotos_rss.json":"3138d7731753f8ee","fotos_whitecap.json":"de6bfcbec2fd7483","fotos_hd_ace.json":"659b6a19950089c9","fotos_hd_cmc.json":"1106d7e476e8478f","fotos_hd_rss.json":"55795a1dc0795620","fotos_hd_whitecap.json":"6d2985d4406f1921"};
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
