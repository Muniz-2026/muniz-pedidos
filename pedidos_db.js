/* =====================================================================
   MUÑIZ PEDIDOS · REGISTRO EN LA BASE DE DATOS (Fase 2)  ·  v2.7
   v2.7 (v307, prueba de 5 usuarios nuevos del 8 dic): (1) con CASI LISTO abierto, "la oficina ya tiene tu pedido" y "sin
         señal" salen DENTRO de esa tarjeta, un renglón arriba de SÍ, YA LO MANDÉ; ya no sale aviso encima de sus botones
         (en un teléfono chico tapaba NO — ABRIR MENSAJES OTRA VEZ). (2) En PEDIDO ENVIADO la pastilla MIS PEDIDOS sube a la
         orilla de arriba: tapaba la palomita grande. (3) Nadie aprueba su propio pedido: el APROBAR de un pedido que salió
         de este mismo teléfono no registra ni abre Mensajes (el teléfono de la oficina sí puede). (4) Clave equivocada:
         "Clave incorrecta", no "Nombre o PIN incorrecto" (nadie escribió un nombre). (5) Segunda vuelta (9 dic): "ya está
         registrado" y "ya va en camino" también esperan la tarjeta CASI LISTO (el toque de MANDAR llega antes de que se
         pinte) y salen como su renglón; si la tarjeta ya tiene renglón (con el S####) se queda ese. (6) RECHAZAR de un
         pedido que salió de este teléfono tampoco se registra (como APROBAR).
         Tercera vuelta (9 dic): (7) CASI LISTO aparta su renglón desde que se abre ("⏳ Registrando en la oficina…", en
         gris) y ese mismo renglón cambia en su lugar cuando contesta la oficina: los botones ya no se mueven. (8) PEDIDO
         ENVIADO dice en su renglón lo que contestó la oficina (con el S####), "Registrando…" o "Sin señal", y cambia solo
         cuando vuelve la señal: MUNIZ_DB.lastReg() y el evento mz-db-reg (app.js pinta el renglón). Con ese renglón en
         pantalla ya no sale el aviso flotante "Pedido registrado en la oficina" encima de sus botones. (9) PEDIR PARA sin
         la clave aceptada ya no dice "sal y vuelve a entrar con tu clave" (así salía un segundo pedido): dice que quedó SIN
         aprobación, que la oficina lo aprueba en el Command Center y que no lo pidas otra vez; si la pantalla del app ya
         lo dice, no sale aviso.
   v2.6 (v299): el aviso es una tarjeta chica abajo (encima de la barra de abajo), ya no una franja verde arriba que tapaba
         la cabecera y la búsqueda. Se va sola, se quita deslizándola o con la ✕. El "ya lo tiene · pasa a recoger" sale
         una vez por PO (6 s) y no sale en un teléfono de oficina que entra como mayordomo.
   v2.4 (v240): un pedido largo manda al supervisor un link CORTO (solo mayordomo, tienda y hora; los textos de más
         de ~1,000 letras no le llegaban completos a Miguel). El pedido completo viaja en el botón MANDAR
         (data-mzr) y de ahí se registra igual que siempre. shortOK(): el app manda links cortos solo cuando este
         teléfono ya vio contestar a order_for_link (parche192); se pregunta al abrir, una vez cada 12 h.
   v2.3: la clave de oficina vive en la base de datos (parche175). MODO OFICINA pregunta a office_unlock con el nombre
         tocado y la clave; la clave aceptada se queda en sessionStorage (nunca en localStorage) y viaja con cada PEDIR
         PARA y cada TICKET en el momento de mandarlos; si el servidor no la acepta, el aviso lo dice. config.js ya no
         trae claves.
   v2.2: PEDIR PARA ya no manda la obra de la lista fija de config.js (estaba en la semana del 7 sep): la pone el
         servidor igual que en los pedidos del mayordomo — la del correo de ubicaciones de ese día, si no la del
         rol de la semana.
   v2.1: MIS PEDIDOS (el numerito) y el aviso del PO buscan también por el nombre (parche172): salen los pedidos que
         la oficina hizo a tu nombre y los que mandaste antes de que el teléfono cambiara de número. El aviso
         "ya lo tiene · pasa a recoger" solo sale para un PO de las últimas 12 horas (no uno de hace días que ya pasó).
         La revisión de la cola sin señal (alreadyThere) sigue viendo solo los pedidos de este teléfono.
   v2.0: para medir, sin cambiar nada en la pantalla: cada "open" lleva cómo está abierto el app (ícono de la
         pantalla de inicio o Safari), si es iPhone o Android y si el teléfono podría recibir avisos del app
         (en iPhone solo desde el ícono). Con eso se sabe a cuántos mayordomos les llegaría un aviso.
   v1.9: PEDIR PARA: el PO sale en el renglón de PEDIDO REGISTRADO (sin aviso encima que se quedaba 9 s en la
         siguiente pantalla); en el teléfono de la oficina el aviso del PO ya no dice "pasa a recoger".
   v1.8: PEDIR PARA (oficina a nombre de alguien): registerPara() registra directo desde el botón del app y cada
         resultado sale como evento mz-db-order para que la pantalla del app lo muestre. MIS PEDIDOS se esconde
         cuando el app ya lo trae en su cabecera (ya no tapa la franja de la tienda).
   v1.7: la pastilla MIS PEDIDOS no sale en la pantalla de nombres (tapaba una tarjeta).
   ---------------------------------------------------------------------
   Qué hace: en el instante en que alguien toca MANDAR / APROBAR /
   RECHAZAR / TICKET en el app de pedidos, el pedido queda registrado en
   Supabase — ANTES de que se abra Mensajes. Si el mayordomo nunca manda
   el texto, la oficina lo ve de todos modos.

   Cómo lo hace: el app ya mete el pedido completo, codificado, dentro
   del link que abre Mensajes (#r= / #t= / #p=). Este archivo escucha
   ese toque, decodifica el pedido, le agrega descripción y precio de
   catálogo a cada línea y lo manda a la función register_material_order.
   No toca app.js. Si no hay señal, lo guarda y lo reintenta solo.

   Se carga en index.html después de config.js. Sin URL/ANON_KEY no hace nada.
   ===================================================================== */
(function () {
  "use strict";
  var CFG = window.MUNIZ_CONFIG || {};
  var SB = CFG.SUPABASE || {};
  var URL_ = String(SB.URL || "").trim().replace(/\/+$/, "").replace(/\/rest\/v1$/, "").replace(/\/auth\/v1$/, "");
  var KEY = String(SB.ANON_KEY || "").trim();
  if (!URL_ || !KEY) return;                      // sin base de datos: el app sigue igual que antes

  var VERSION = "2.4";
  var K_DEV = "muniz_device_id", K_OUT = "muniz_db_outbox", K_LAST = "muniz_db_last", K_PED = "muniz_pedido";
  var PROVS = { ACE: 1, CMC: 1, RSS: 1, WHITECAP: 1 };
  var STAGE = { r: "SOLICITADO", t: "APROBADO", p: "TICKET" };

  /* ---------- utilidades ---------- */
  function ls(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  function deviceId() {
    try {
      var d = localStorage.getItem(K_DEV);
      if (!d) { d = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(36).slice(2); localStorage.setItem(K_DEV, d); }
      return d;
    } catch (e) { return "nodev"; }
  }
  function b64urlJson(t) {
    try {
      t = t.replace(/-/g, "+").replace(/_/g, "/"); while (t.length % 4) t += "=";
      var a = atob(t), r = new Uint8Array(a.length); for (var i = 0; i < a.length; i++) r[i] = a.charCodeAt(i);
      return JSON.parse(new TextDecoder().decode(r));
    } catch (e) { return null; }
  }
  function whoAmI() { var p = ls(K_PED, null); return p && p.name ? String(p.name).toUpperCase() : ""; }

  /* ---------- la oficina pide a nombre de un mayordomo ---------- */
  function isOfficeName(n) {
    try { var o = (window.MUNIZ_CONFIG || {}).OFICINA || {}, t = String(n || "").toUpperCase().trim();
      for (var k in o) if (String(k).toUpperCase().trim() === t) return true; } catch (e) { }
    return false;
  }
  // v299: este teléfono ya entró en MODO OFICINA alguna vez (app.js guarda muniz_oficina = "1"; un mayordomo nunca lo tiene)
  function officePhone() { try { return localStorage.getItem("muniz_oficina") === "1"; } catch (e) { return false; } }
  function paraQuien() {                                   // sólo cuenta si quien está en el teléfono ES de oficina
    var me = whoAmI(); if (!isOfficeName(me)) return "";
    var p = ""; try { p = sessionStorage.getItem("muniz_of_para") || ""; } catch (e) { }
    p = String(p || window.__ofPara || "").toUpperCase().trim();
    return p && p !== me ? p : "";
  }

  /* ---------- v2.3 · la clave de oficina vive en la base de datos (parche175) ---------- */
  function ofPin() { try { return sessionStorage.getItem("muniz_of_pin") || ""; } catch (e) { return ""; } }
  // MODO OFICINA (app.js): manda el nombre tocado y la clave; contesta el nombre aceptado o "" (el motivo queda en __mzOfPinMsg)
  window.__mzOfPinMsg = "";
  window.__mzOfPin = function (name, pin) {
    window.__mzOfPinMsg = "";
    var ac = null; try { ac = new AbortController(); setTimeout(function () { try { ac.abort(); } catch (e) { } }, 10000); } catch (e) { }
    return fetch(URL_ + "/rest/v1/rpc/office_unlock", { method: "POST", signal: ac ? ac.signal : undefined, headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" }, body: JSON.stringify({ p_name: String(name || ""), p_pin: String(pin || "") }) })
      .then(function (r) { return r.text().then(function (t) { var j = null; try { j = JSON.parse(t); } catch (e) { } if (!r.ok) throw new Error(errText(t)); return j; }); })
      .then(function (j) {
        if (j && j.ok && j.name) { try { sessionStorage.setItem("muniz_of_pin", String(pin || "")); sessionStorage.setItem("muniz_of_name", String(j.name)); } catch (e) { } ofPrices(String(j.name), String(pin || "")); return String(j.name); }
        window.__mzOfPinMsg = pinMsg(j && j.error);
        return "";
      })
      .catch(function (e) { var m = (e && e.message) || ""; window.__mzOfPinMsg = /fetch|network|load|abort/i.test(m) || !m ? "Sin se\u00f1al. Intenta otra vez." : /timeout|statement|function|schema|permission|jwt|pgrst|syntax|column|relation|undefined/i.test(m) ? "La oficina no contest\u00f3. Intenta otra vez." : m; return ""; });
  };
  /* v310 · precios del catálogo sólo para la oficina (Tito, 9 dic: "the foreman should never see the catalog prices").
     Después de la clave de oficina se pide la lista de precios (office_catalog_prices, patch264, revisa nombre y clave);
     se guarda sólo en esta sesión (sessionStorage) para el NTE del correo al proveedor. Sin clave no hay precios. */
  function ofPrices(name, pin) {
    if (!name || !pin) return;
    try {
      fetch(URL_ + "/rest/v1/rpc/office_catalog_prices", { method: "POST", headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" }, body: JSON.stringify({ p_name: name, p_pin: pin }), cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j || typeof j !== "object" || Array.isArray(j) || j.error) return;
          window.__MZOFP = j;
          try { sessionStorage.setItem("muniz_of_prices", JSON.stringify(j)); } catch (e) { }
          try { window.dispatchEvent(new Event("mz-cat")); } catch (e) { }
        }).catch(function () { });
    } catch (e) { }
  }
  (function () {   // al abrir: con clave de oficina en esta sesión se refresca la lista; sin clave se borra
    try {
      var pin = ofPin(), name = sessionStorage.getItem("muniz_of_name") || "";
      if (pin && name && officePhone()) ofPrices(name, pin);
      else { sessionStorage.removeItem("muniz_of_prices"); window.__MZOFP = null; }
    } catch (e) { }
  })();
  // v2.7: la pantalla de la clave no pide nombre: "Nombre o PIN incorrecto" (office_unlock) se dice "Clave incorrecta"
  function pinMsg(e) { e = String(e || ""); return !e || /nombre o pin incorrecto/i.test(e) ? "Clave incorrecta. Intenta otra vez." : e; }
  // la clave se agrega al mandar (sessionStorage), nunca se guarda con la cola en localStorage
  function withPin(item) {
    var p = item.payload || {};
    if (!(p.pb && isOfficeName(p.pb)) && item.stage !== "TICKET") return p;
    var pin = ofPin(); if (!pin) return p;
    var out = {}; for (var k in p) if (Object.prototype.hasOwnProperty.call(p, k)) out[k] = p[k];
    out.pin = pin; return out;
  }

  /* ---------- v1.8 · PEDIR PARA: el app registra directo y muestra el resultado en su pantalla ----------
     registerPara(href) toma el mismo link que antes abría Mensajes (mismo pedido, mismo código), lo pone a nombre
     de la persona y lo registra sin abrir Mensajes. Devuelve el id del pedido. Cada resultado sale como evento
     "mz-db-order" ({id, state: ok | dup | queued | offline | retry | error}). Si la pantalla del app lo muestra,
     no sale aviso arriba; si ya nadie lo muestra (la persona ya salió de esa pantalla), sale el aviso de siempre. */
  function note(d) { try { window.dispatchEvent(new CustomEvent("mz-db-order", { detail: d })); return !!d.handled; } catch (e) { return false; } }
  function errText(t) { var m = String(t || ""); try { var j = JSON.parse(m); m = j.message || j.hint || j.details || m; } catch (e) { } return String(m).replace(/\s+/g, " ").trim().slice(0, 110) || "La base de datos no lo acept\u00f3"; }
  function registerPara(href, fromLink) {
    var sms = parseSms(href); if (!sms || !sms.tok) return null;
    var para = paraQuien(); if (!para) return null;
    var tok = sms.tok; tok.to = sms.to;
    tok.pb = whoAmI();                                    // quién lo pidió de verdad
    tok.f = para;                                         // de quién es el pedido
    tok.j = null;                                         // su obra la pone el servidor: correo de ubicaciones del día, si no el rol
    var id = "SOLICITADO|" + para + "|" + (tok.ts || "") + "|" + (PROVS[tok.p] ? tok.p : "ACE");
    if (fromLink) toast("\u23f3 Registrando el pedido de " + para + "\u2026", "gray", 3000);
    enrich(tok).then(function (payload) { enqueue("SOLICITADO", payload, true, true); });
    logEvent("sent", { meta: { prov: tok.p, lines: (tok.o || []).length, para: para } });
    return id;
  }

  /* ---------- catálogos: código -> {es, p}. Mismo archivo que usa el app (ya está en caché) ---------- */
  var CAT = {}, CAT_P = {};
  function loadCat(prov) {
    var live = window.__MZLIVEMAP && window.__MZLIVEMAP[prov];   // v1.6: the live catalog (app.js · catalog_items) wins
    if (live) return Promise.resolve(live);
    if (CAT[prov]) return Promise.resolve(CAT[prov]);
    if (CAT_P[prov]) return CAT_P[prov];
    CAT_P[prov] = fetch("./catalog_" + prov.toLowerCase() + ".json").then(function (r) { return r.json(); }).then(function (j) {
      var m = {}; ((j && j.items) || []).forEach(function (it) { if (it && it.c) m[String(it.c).trim()] = { es: String(it.es || it.en || "").slice(0, 110), en: String(it.en || it.es || "").slice(0, 140) }; });
      CAT[prov] = m; return m;
    }).catch(function () { CAT_P[prov] = null; return {}; });
    return CAT_P[prov];
  }
  function enrich(tok) {
    var prov = PROVS[tok.p] ? tok.p : "ACE";
    // si el catálogo tarda (primera vez sin caché), no detenemos el registro. v310: nunca se manda precio (patch264 lo pone)
    var withTimeout = Promise.race([loadCat(prov), new Promise(function (res) { setTimeout(function () { res({}); }, 800); })]);
    return withTimeout.then(function (m) {
      var look = function (c) { return m[String(c || "").trim()] || null; };
      var o = (tok.o || []).map(function (l) {
        var code = String(l[0] || ""), qty = Number(l[1]) || 0;
        if (code.charAt(0) === "*") return [code, qty, String(l[2] || ""), null];           // fuera de catálogo
        var it = look(code); return [code, qty, it ? it.es : String(l[2] || ""), null, it ? it.en : ""];   // [código, cant, español, precio (v310: ya no; el servidor lo pone), inglés para el correo a ACE]
      });
      var x = (tok.x || []).map(function (l) {                                                  // quitadas / no autorizadas
        var code = String(l[0] || ""), qty = Number(l[1]) || 0; var it = look(code);
        if (it) return [code, qty, it.es];
        return ["*", qty, String(l[2] || code)];                   // el app manda la descripción cuando es fuera de catálogo
      });
      var out = {}; for (var k in tok) if (Object.prototype.hasOwnProperty.call(tok, k)) out[k] = tok[k];
      out.o = o; out.x = x; out.p = prov; return out;
    });
  }

  /* ---------- decodificar el link que abre Mensajes ---------- */
  function parseSms(href) {
    var m = /[?&]body=([^&]*)/.exec(href); if (!m) return null;
    var body = ""; try { body = decodeURIComponent(m[1]); } catch (e) { body = m[1]; }
    var to = (/^sms:\+?(\d+)/.exec(href) || [])[1] || "";
    var t = /#([rtp])=([A-Za-z0-9_-]+)/.exec(body);
    var tok = t ? b64urlJson(t[2]) : null;
    return { body: body, to: to, kind: t ? t[1] : "", tok: tok && Array.isArray(tok.o) ? tok : null };
  }
  function hashToken() { var h = location.hash || ""; var t = /^#([rtp])=([A-Za-z0-9_-]+)$/.exec(h); return t ? { kind: t[1], tok: b64urlJson(t[2]) } : null; }

  /* ---------- cola de salida: nunca se pierde un pedido ---------- */
  /* lo que ya se mandó desde este teléfono, GUARDADO: sobrevive recargas y que se cierre el app.
     Un pedido = mayordomo + tienda + su ts (que el app ya mantiene fijo por pedido). */
  var K_SENT = "muniz_db_sent";
  function sentMap() { return ls(K_SENT, {}) || {}; }
  function markSent(id) { try { var m = sentMap(); m[id] = Date.now(); var ks = Object.keys(m); if (ks.length > 200) { ks.sort(function (a, b) { return m[a] - m[b]; }).slice(0, ks.length - 200).forEach(function (k) { delete m[k]; }); } lsSet(K_SENT, m); } catch (e) { } }
  function wasSent(id) { return !!sentMap()[id]; }
  function enqueue(stage, payload, showToast, notify) {
    var out = ls(K_OUT, []);
    var id = stage + "|" + (payload.f || "") + "|" + (payload.ts || payload.po || "") + "|" + (payload.p || "");
    if (stage !== "TICKET") {
      if (wasSent(id)) { if (stage === "SOLICITADO" || stage === "APROBADO") regSet(id, stage, payload, "ok", true); if (!(notify && note({ id: id, state: "dup" })) && showToast) casiKeep(stage === "APROBADO" ? "\u2713 La oficina ya tiene tu aprobaci\u00f3n. Falta que mandes el mensaje." : YA_LO_TIENE + ". Falta que mandes el mensaje.", "green", function () { toast(stage === "SOLICITADO" ? "\u2713 Este pedido ya est\u00e1 registrado \u2014 no se manda dos veces" : "\u2713 Ya estaba registrado", "gray", 4000); }); return; }
      if (out.some(function (i) { return i.id === id; })) { if (stage === "SOLICITADO" || stage === "APROBADO") regSet(id, stage, payload, navigator.onLine === false ? "offline" : "wait", true); if (!(notify && note({ id: id, state: "queued" })) && showToast) casiKeep("\u23f3 Tu pedido ya va en camino a la oficina.", "amber", function () { toast("\u23f3 Ese pedido ya va en camino", "gray", 3000); }); return; }   // en la cola, esperando se\u00f1al
    }
    payload.client_ref = id;                                          // para que el servidor tambi\u00e9n pueda deduplicar
    out.push({ id: id, stage: stage, payload: payload, dev: deviceId(), t: Date.now(), toast: !!showToast, ev: !!notify, tries: 0 });
    lsSet(K_OUT, out.slice(-60));
    if (stage === "SOLICITADO" || stage === "APROBADO") { lsSet(K_LAST, { stage: stage, f: payload.f, ts: payload.ts, p: payload.p, t: Date.now() }); regSet(id, stage, payload, "wait"); }
    flush();
  }
  var flushing = false;
  function flush() {
    if (flushing) return; var out = ls(K_OUT, []); if (!out.length) return;
    if (navigator.onLine === false) { var hd = {}; out.forEach(function (i) { lastMark(i.id, "offline"); if (i.ev && note({ id: i.id, state: "offline" })) hd[i.id] = 1; }); if (out.some(function (i) { return i.toast && !hd[i.id]; })) casiTo(SIN_SENAL, "amber", function () { toast("⏳ Sin señal — el pedido se registra solo al tener señal", "amber", 4500); }, regIn(out)); return; }
    flushing = true;
    var item = out[0];
    /* si este pedido ya sali\u00f3 una vez y no supimos si lleg\u00f3 (se fue la se\u00f1al a medias), primero
       preguntamos si ya est\u00e1 en la oficina; si est\u00e1, se da por registrado y no se repite */
    var check = (item.stage === "SOLICITADO" && item.tries > 0) ? alreadyThere(item) : Promise.resolve(false);
    check.then(function (there) {
      if (there) {
        var cur0 = ls(K_OUT, []).filter(function (i) { return i.id !== item.id; }); lsSet(K_OUT, cur0); markSent(item.id); lastMark(item.id, "ok");
        if (!(item.ev && note({ id: item.id, state: "ok", req: "" })) && item.toast) casiTo(YA_LO_TIENE, "green", function () { toast("\u2713 Pedido registrado en la oficina", "green", 4000); }, item.id);
        flushing = false; if (cur0.length) setTimeout(flush, 50); return;
      }
      sendItem(item);
    });
  }
  function alreadyThere(item) {
    var p = item.payload || {};
    return fetch(URL_ + "/rest/v1/rpc/my_orders", { method: "POST", headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" }, body: JSON.stringify({ p_device: item.dev, p_name: p.f || null }) })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (rows) {
        var n = (p.o || []).length, ts = Number(p.ts) || item.t;
        return (rows || []).some(function (o) {
          var same = String(o.prov || o.p || "").toUpperCase() === String(p.p || "").toUpperCase();
          var at = o.created_at ? new Date(o.created_at).getTime() : 0;
          var near = at && Math.abs(at - ts) < 10 * 60e3;                          /* creado a menos de 10 min del pedido */
          var lines = o.n_lines != null ? Number(o.n_lines) === n : (Array.isArray(o.lines) ? o.lines.length === n : true);
          return same && near && lines;
        });
      }).catch(function () { return false; });
  }
  function sendItem(item) {
    var cur1 = ls(K_OUT, []).map(function (i) { if (i.id === item.id) i.tries = (i.tries || 0) + 1; return i; }); lsSet(K_OUT, cur1);
    fetch(URL_ + "/rest/v1/rpc/register_material_order", {
      method: "POST", keepalive: true,
      headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ p_stage: item.stage, payload: withPin(item), p_device: item.dev })
    }).then(function (r) {
      return r.text().then(function (txt) { return { ok: r.ok, status: r.status, txt: txt }; });
    }).then(function (res) {
      var cur = ls(K_OUT, []);
      if (res.ok) {
        var row = null; try { var j = JSON.parse(res.txt); row = Array.isArray(j) ? j[0] : j; } catch (e) { }
        cur = cur.filter(function (i) { return i.id !== item.id; }); lsSet(K_OUT, cur); markSent(item.id);
        setTimeout(refreshMine, 1500); if (item.ev) { setTimeout(refreshMine, 4000); setTimeout(refreshMine, 9000); }   // PEDIR PARA: el PO sale en segundos y la pantalla del app lo muestra
        // v2.3: la oficina pidió a nombre de alguien pero el servidor no aceptó su clave: quedó como un pedido normal
        var noOffice = !!(item.payload.pb && isOfficeName(item.payload.pb) && row && row.status && row.status !== "APROBADO" && row.status !== "PO_ASIGNADO");
        lastMark(item.id, "ok", { req: row && row.req_no ? String(row.req_no) : "", note: row && row.note ? String(row.note) : "", lane: row && row.lane ? String(row.lane) : "", status: row && row.status ? String(row.status) : "" });
        var hOk = item.ev && note({ id: item.id, state: "ok", req: row && row.req_no ? String(row.req_no) : "", dm: !!item.payload.dm, status: row && row.status ? String(row.status) : "" });
        // tercera vuelta (9): "sal y vuelve a entrar con tu clave" hacía un segundo pedido; si la pantalla del app ya lo dice, no sale aviso
        if (noOffice) { if (!hOk) toast("⚠ Pedido de " + item.payload.f + (row && row.req_no ? " · " + row.req_no : "") + " registrado SIN aprobación de oficina: la oficina lo aprueba en el Command Center. No lo pidas otra vez.", "amber", 9000); }
        else if (item.toast && !hOk) {
          var no = row && row.req_no ? " · " + row.req_no : "";
          if (item.payload.dm) casiTo("🎓 Práctica registrada (no cuenta)" + no, "gray", function () { toast("🎓 Práctica registrada (no cuenta)" + no, "gray", 3500); }, item.id);
          else if (item.payload.pb) toast("✓ Pedido de " + item.payload.f + no + " · aprobado por la oficina · el PO sale en segundos", "green", 7000);
          else if (item.stage === "SOLICITADO" && row && row.note) {
            // el motor de reglas ya decidió: verde (aprobado solo), rojo (rechazado / detenido) o amarillo (lo ve el supervisor)
            var lane = row.lane || "", tone = lane === "VERDE" ? "green" : lane === "ROJO" ? "red" : "amber";
            casiTo(row.note + no, tone, function () { toast(row.note + no, tone, 8000, lane !== "VERDE" ? "./bandeja.html#mis" : null); }, item.id);
          }
          else if (item.stage === "SOLICITADO") casiTo(YA_LO_TIENE + no + ". Falta que mandes el mensaje.", "green", function () { toast("✓ Pedido registrado en la oficina" + no, "green", 5000); }, item.id);
          else if (item.stage === "APROBADO") casiTo("✓ La oficina ya tiene tu aprobación" + no + ". Falta que mandes el mensaje.", "green", function () { toast("✓ Aprobación registrada" + no, "green", 5000); }, item.id);
          else if (item.stage === "TICKET") toast("✓ PO " + (row && row.po ? row.po : "") + " ligado al pedido" + no, "green", 5000);
          else if (item.stage === "RECHAZADO") toast("✓ Rechazo registrado" + no, "gray", 3500);
        }
      } else if (res.status >= 400 && res.status < 500) {
        // la base de datos lo rechazó (proveedor raro, sin nombre, etc.): no reintentar para siempre
        cur = cur.filter(function (i) { return i.id !== item.id; }); lsSet(K_OUT, cur); lastMark(item.id, "error");
        logEvent("error", { who: item.payload.f, meta: { stage: item.stage, status: res.status, err: String(res.txt).slice(0, 300) } });
        if (!(item.ev && note({ id: item.id, state: "error", err: errText(res.txt) })) && item.toast) casiTo(REG_ERR, "red", function () { toast("⚠ No se pudo registrar el pedido — avisa a Tito", "red", 6000); }, item.id);
      } else if (item.ev) note({ id: item.id, state: "retry" });
      // 5xx o sin cuerpo: se queda en la cola y se reintenta
    }).catch(function () {
      lastMark(item.id, "offline");
      if (!(item.ev && note({ id: item.id, state: "offline" })) && item.toast) casiTo(SIN_SENAL, "amber", function () { toast("⏳ Sin señal — el pedido se registra solo al tener señal", "amber", 4500); }, item.id);
    }).finally(function () {
      flushing = false;
      var left = ls(K_OUT, []);
      if (left.length && left[0].id !== item.id) setTimeout(flush, 50);   // siguiente en la cola
    });
  }

  /* ---------- telemetría ligera: quién está en el app (para "EN EL APP AHORA") ---------- */
  // v2.0 · cómo está abierto el app en este teléfono (solo para medir)
  function envMeta() {
    var m = {};
    try {
      m.sa = !!(navigator.standalone === true || (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches));
      var ua = navigator.userAgent || "";
      m.os = /iPhone|iPad|iPod/.test(ua) ? "ios" : /Android/.test(ua) ? "android" : "other";
      m.push = ("Notification" in window && "PushManager" in window) ? String(Notification.permission) : "none";
    } catch (e) { }
    return m;
  }
  function logEvent(event, extra) {
    try {
      var body = { device_id: deviceId(), app: "pedidos", event: event, who: whoAmI() || null };
      if (extra) for (var k in extra) body[k] = extra[k];
      if (event === "open" && !body.meta) body.meta = envMeta();
      fetch(URL_ + "/rest/v1/events", { method: "POST", keepalive: true, headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(function () { });
    } catch (e) { }
  }

  /* ---------- aviso en pantalla (v299: compacto, abajo, se quita con el dedo) ----------
     Una tarjeta chica abajo, encima de la barra fija de abajo si la hay (no tapa la cabecera, la búsqueda ni MIS PEDIDOS).
     Se va sola; se quita deslizándola para cualquier lado o tocando la ✕. Si trae link, tocarla abre MIS PEDIDOS.
     El color solo marca el estado (una raya chica a la izquierda). */
  var toastEl = null, toastTimer = null;
  function toastCss() {
    if (document.getElementById("mz-aviso-css")) return;
    var st = document.createElement("style"); st.id = "mz-aviso-css";
    st.textContent =
      "#mz-aviso{position:fixed;left:12px;right:12px;z-index:9999;max-width:520px;margin:0 auto;box-sizing:border-box;display:flex;align-items:center;gap:10px;" +
      "min-height:52px;padding:6px 4px 6px 14px;border-radius:14px;background:var(--pz-ink,#1C1C1E);color:#fff;box-shadow:var(--pz-shadow-lg,0 10px 30px rgba(0,0,0,.3));" +
      "font:600 15px/1.3 -apple-system,system-ui,sans-serif;touch-action:none;-webkit-user-select:none;user-select:none;opacity:0;transform:translateY(16px);" +
      "transition:transform .22s ease,opacity .22s ease;pointer-events:none}" +
      "#mz-aviso.on{opacity:1;transform:none;pointer-events:auto}" +
      "#mz-aviso::before{content:'';flex:0 0 4px;align-self:stretch;margin:4px 0;border-radius:2px;background:var(--mz-tone,var(--pz-faint,#8E8E93))}" +
      "#mz-aviso[data-tone=green]{--mz-tone:var(--pz-green,#248A3D)}#mz-aviso[data-tone=amber]{--mz-tone:#F5A524}#mz-aviso[data-tone=red]{--mz-tone:#FF453A}" +
      "#mz-aviso .t{flex:1;min-width:0}#mz-aviso .s{display:block;font-size:13px;font-weight:600;color:var(--pz-faint,#8E8E93);margin-top:1px}" +
      "#mz-aviso .x{flex:0 0 44px;width:44px;height:44px;border:0;border-radius:999px;background:transparent;color:var(--pz-faint,#8E8E93);font:700 18px/1 -apple-system,system-ui,sans-serif;padding:0}" +
      "@media (prefers-reduced-motion:reduce){#mz-aviso{transition:opacity .15s}}";
    (document.head || document.documentElement).appendChild(st);
  }
  // abajo, encima de cualquier barra fija de abajo del app (carrito, MANDAR…)
  function toastBottom() {
    var lift = 0;
    try {
      var vh = window.innerHeight, els = document.querySelectorAll("#root .fixed, #root [style*='position: fixed'], #root [style*='position:fixed']");
      for (var i = 0; i < els.length; i++) {
        var r = els[i].getBoundingClientRect();
        if (r.height > 0 && r.height < vh * 0.5 && r.bottom >= vh - 2 && r.width > window.innerWidth * 0.5) lift = Math.max(lift, vh - r.top);
      }
    } catch (e) { }
    return lift ? (lift + 8) + "px" : "calc(env(safe-area-inset-bottom,0px) + 12px)";
  }
  function toastHide(dx, dy) {
    clearTimeout(toastTimer);
    if (!toastEl) return;
    if (dx || dy) toastEl.style.transform = "translate(" + (dx || 0) * 4 + "px," + (dy || 0) * 4 + "px)";
    toastEl.classList.remove("on");
    setTimeout(function () { if (toastEl && !toastEl.classList.contains("on")) toastEl.style.transform = ""; }, 260);
  }
  function toast(msg, tone, ms, link, sub) {
    toastCss();
    if (!toastEl) {
      toastEl = document.createElement("div"); toastEl.id = "mz-aviso";
      toastEl.setAttribute("role", "status"); toastEl.setAttribute("aria-live", "polite");
      toastEl.innerHTML = '<span class="t"><span class="m"></span><span class="s"></span></span><button type="button" class="x" aria-label="Cerrar">✕</button>';
      document.body.appendChild(toastEl);
      // deslizar para cualquier lado = quitar; tocar la ✕ = quitar; tocar el resto = abrir el link (si hay)
      var x0 = 0, y0 = 0, dx = 0, dy = 0, down = false, onX = false;
      toastEl.addEventListener("pointerdown", function (e) { down = true; onX = !!(e.target && e.target.closest && e.target.closest(".x")); x0 = e.clientX; y0 = e.clientY; dx = dy = 0; clearTimeout(toastTimer); toastEl.style.transition = "none"; try { toastEl.setPointerCapture(e.pointerId); } catch (er) { } });
      toastEl.addEventListener("pointermove", function (e) { if (!down) return; dx = e.clientX - x0; dy = e.clientY - y0; toastEl.style.transform = "translate(" + dx + "px," + dy + "px)"; });
      var up = function (e) {
        if (!down) return; down = false; toastEl.style.transition = "";
        var far = Math.abs(dx) > 40 || Math.abs(dy) > 30;
        if (far) { toastHide(dx, dy); return; }
        toastEl.style.transform = "";
        if (e.type === "pointercancel") { toastTimer = setTimeout(toastHide, 3000); return; }
        if (onX) { toastHide(); return; }
        var l = toastEl.getAttribute("data-link");
        if (l) { toastHide(); location.href = l; } else toastTimer = setTimeout(toastHide, 3000);
      };
      toastEl.addEventListener("pointerup", up); toastEl.addEventListener("pointercancel", up);
    }
    toastEl.querySelector(".m").textContent = msg;
    var s = sub || (link ? "Ver en MIS PEDIDOS ›" : "");
    var sEl = toastEl.querySelector(".s"); sEl.textContent = s; sEl.style.display = s ? "" : "none";
    toastEl.setAttribute("data-tone", tone || "gray");
    if (link) toastEl.setAttribute("data-link", link); else toastEl.removeAttribute("data-link");
    toastEl.style.bottom = toastBottom();
    requestAnimationFrame(function () { toastEl.classList.add("on"); });
    clearTimeout(toastTimer); toastTimer = setTimeout(toastHide, ms || 4000);
  }

  /* ---------- v2.7 (v307) · CASI LISTO: lo que pasó con el registro va DENTRO de la tarjeta ----------
     Prueba del 8 dic (los 5 usuarios nuevos): la tarjeta decía que el texto no se ha mandado y, al mismo tiempo, un aviso
     verde decía "Pedido registrado en la oficina" encima de NO — ABRIR MENSAJES OTRA VEZ. Ahora, con la tarjeta abierta, un
     solo renglón arriba de SÍ, YA LO MANDÉ dice que la oficina ya lo tiene (con su número S####) y que falta el mensaje; sin
     señal dice que la oficina lo recibe cuando vuelva. Sin la tarjeta (otra pantalla) sale el aviso de siempre. */
  var YA_LO_TIENE = "\u2713 La oficina ya tiene tu pedido", SIN_SENAL = "\u23f3 Sin se\u00f1al: la oficina lo recibe cuando vuelva la se\u00f1al.";
  function casiOpen() { try { return document.querySelector("#root [role=dialog][aria-label='Casi listo']"); } catch (e) { return null; } }
  function casiLine(msg, tone, keepSeq) {
    var d = casiOpen(); if (!d) return false;
    try {
      if (!document.getElementById("mz-casi-css")) {
        var st = document.createElement("style"); st.id = "mz-casi-css";
        st.textContent = "#mz-casi-ok{margin-top:18px;width:100%;max-width:20rem;box-sizing:border-box;padding:10px 12px;border-radius:12px;border:2px solid var(--mz-tone);" +
          "background:rgba(255,255,255,.06);color:#fff;font:700 15px/1.35 -apple-system,system-ui,sans-serif;text-align:left;--mz-tone:var(--pz-green,#30D158);" +
          "min-height:calc(2.7em + 24px);display:flex;align-items:center}" +   // tercera vuelta (7): dos renglones apartados desde que abre
          "#mz-casi-ok[data-tone=amber]{--mz-tone:#FFB800}#mz-casi-ok[data-tone=red]{--mz-tone:#FF453A}" +
          "#mz-casi-ok[data-tone=wait],#mz-casi-ok[data-tone=gray]{--mz-tone:#8E8E93;color:#E9E9EE}";
        (document.head || document.documentElement).appendChild(st);
      }
      var el = d.querySelector("#mz-casi-ok");
      if (!el) { el = document.createElement("div"); el.id = "mz-casi-ok"; el.setAttribute("role", "status"); var b = d.querySelector(":scope > button"); d.insertBefore(el, b || null); }
      el.setAttribute("data-tone", tone || "green"); el.textContent = msg; if (!keepSeq) casiSeq++;
      return true;
    } catch (e) { return false; }
  }
  /* sin señal, el registro se intenta en el mismo instante del toque, antes de que se pinte CASI LISTO: se espera la tarjeta
     hasta 1.2 s y solo si no aparece sale el aviso de siempre. Un renglón más nuevo (casiSeq) gana: el viejo ya no se pone. */
  var casiSeq = 0;
  /* v2.7 (5): un pedido repetido o en la cola: si la tarjeta ya tiene su renglón (con el S####), ese se queda */
  function casiKeep(msg, tone, fb) { var d = casiOpen(), el = d && d.querySelector("#mz-casi-ok"); if (el && el.getAttribute("data-tone") !== "wait") return; casiOr(msg, tone, fb); }
  function casiOr(msg, tone, fb) {
    var my = ++casiSeq, n = 0; if (casiLine(msg, tone)) return;
    var iv = setInterval(function () {
      if (my !== casiSeq) { clearInterval(iv); return; }
      if (casiLine(msg, tone)) { clearInterval(iv); return; }
      if (++n >= 12) { clearInterval(iv); fb(); }
    }, 100);
  }
  /* ---------- tercera vuelta (9 dic) · el renglón de la oficina ----------
     (7) CASI LISTO aparta su renglón desde que se abre: "⏳ Registrando en la oficina…" (gris) mientras el pedido va en
     camino, y ese mismo renglón cambia en su lugar (ya lo tiene · S####, sin señal, error): los botones no se mueven.
     (8) El último pedido (o aprobación) de este teléfono y lo que contestó la oficina se guardan en muniz_db_reg
     (st: wait | offline | ok | error). MUNIZ_DB.lastReg() lo da y el evento mz-db-reg avisa cada cambio: PEDIDO ENVIADO
     de app.js lo pinta en su renglón ([data-mz-reg] = el id) y, con ese renglón en pantalla, no sale aviso flotante. */
  var K_REG = "muniz_db_reg", REG_WAIT = "⏳ Registrando en la oficina…", REG_ERR = "⚠ No se pudo registrar el pedido: avisa a Tito.";
  var casiPend = 0;                                   // hora del toque de MANDAR que abre CASI LISTO
  function regFire() { try { window.dispatchEvent(new Event("mz-db-reg")); } catch (e) { } }
  function regSet(id, stage, payload, st, keep) {
    try {
      var r = ls(K_REG, null);
      if (keep && r && r.id === id && r.st === "ok") return;    // ya contestó: se queda con su S####
      lsSet(K_REG, { id: id, stage: stage, f: payload.f, ts: payload.ts, p: payload.p, dm: payload.dm ? 1 : 0, t: Date.now(), st: st });
      regFire();
    } catch (e) { }
  }
  function lastMark(id, st, x) {
    try {
      var r = ls(K_REG, null); if (!r || r.id !== id || (r.st === "ok" && st !== "ok")) return;
      r.st = st; if (x) for (var k in x) r[k] = x[k];
      lsSet(K_REG, r); regFire();
    } catch (e) { }
  }
  function regGet() {
    var r = ls(K_REG, null); if (!r || !r.id) return null;
    if ((r.st === "wait" || r.st === "offline") && wasSent(r.id)) r.st = "ok";
    else if (r.st === "wait" && navigator.onLine === false) r.st = "offline";
    return r;
  }
  function regIn(out) { var r = ls(K_REG, null); return r && (out || []).some(function (i) { return i && i.id === r.id; }) ? r.id : ""; }
  function regShown(id) { try { var el = id && document.querySelector("#root [data-mz-reg]"); return !!el && el.getAttribute("data-mz-reg") === id; } catch (e) { return false; } }
  // como casiOr, pero el aviso de respaldo no sale si PEDIDO ENVIADO ya lo dice en su renglón
  function casiTo(msg, tone, fb, id) {
    var fb2 = function () { if (!regShown(id)) fb(); };
    if (Date.now() - casiPend < 1500) casiOr(msg, tone, fb2);
    else if (!casiLine(msg, tone)) fb2();
  }
  function casiReserve() {
    try {
      var d = casiOpen(); if (!d || d.querySelector("#mz-casi-ok")) return;
      var r = regGet(), m = REG_WAIT, tone = "wait";
      if (r && Date.now() - r.t < 30 * 60e3 && !(casiPend && r.t < casiPend - 50)) {
        var no = r.req ? " · " + r.req : "";
        if (r.st === "ok") {
          if (r.dm) { m = "🎓 Práctica registrada (no cuenta)" + no; tone = "gray"; }
          else if (r.note) { m = r.note + no; tone = r.lane === "VERDE" ? "green" : r.lane === "ROJO" ? "red" : "amber"; }
          else { m = (r.stage === "APROBADO" ? "✓ La oficina ya tiene tu aprobación" : YA_LO_TIENE) + no + ". Falta que mandes el mensaje."; tone = "green"; }
        }
        else if (r.st === "offline") { m = SIN_SENAL; tone = "amber"; }
        else if (r.st === "error") { m = REG_ERR; tone = "red"; }
      } else if (!(Date.now() - casiPend < 3000)) return;   // nada en camino para esta tarjeta: sin renglón, como antes
      casiLine(m, tone, true);
    } catch (e) { }
  }
  /* v2.7 · nadie aprueba su propio pedido (prueba del 8 dic: el link de aprobar de su propio texto le abría la revisión del
     supervisor en su teléfono y la aprobaba sin clave). Si ESTE teléfono mandó el pedido (o lo tiene en la cola), su
     APROBAR no se registra ni abre Mensajes. El teléfono de la oficina (muniz_oficina) sí puede: pide y aprueba por otros. */
  function selfOrder(tok) {
    try {
      if (officePhone() || !tok || !tok.f) return false;
      var id = "SOLICITADO|" + tok.f + "|" + (tok.ts || "") + "|" + (PROVS[tok.p] ? tok.p : "ACE");
      return wasSent(id) || ls(K_OUT, []).some(function (i) { return i && i.id === id; });
    } catch (e) { return false; }
  }
  var SELF_MSG = "\u26d4 Este pedido sali\u00f3 de este tel\u00e9fono. Lo aprueba o lo rechaza tu supervisor desde su tel\u00e9fono.";
  function selfCheck() { try { var h = hashToken(); if (h && h.kind === "r" && selfOrder(h.tok)) toast(SELF_MSG, "red", 9000); } catch (e) { } }
  window.addEventListener("hashchange", selfCheck);
  setTimeout(selfCheck, 1200);

  /* ---------- el toque que importa ---------- */
  document.addEventListener("click", function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest("a[href^='sms:'], button") : null;
    if (!a) return;
    var txt = String(a.textContent || "").replace(/\s+/g, " ").trim().toUpperCase();

    // "SÍ, YA LO MANDÉ": confirma el último pedido/aprobación mandado desde este teléfono
    if (a.tagName === "BUTTON") {
      if (/S[IÍ], YA LO MAND/.test(txt)) {
        var last = ls(K_LAST, null);
        if (last && Date.now() - last.t < 30 * 60e3) enqueue("CONFIRMADO", { f: last.f, ts: last.ts, p: last.p }, false);
      }
      if (!a.getAttribute("data-mzsms")) return;          // v2.5: COPIAR TEXTO carries the same text as MANDAR
    }

    var href = a.getAttribute("data-mzsms") || a.getAttribute("href") || "";
    var sms = parseSms(href); if (!sms) return;
    // v2.4: un pedido largo manda un link corto (v240); el pedido completo viaja en el botón (data-mzr)
    if (!sms.tok && sms.kind === "r") { var full = b64urlJson(a.getAttribute("data-mzr") || ""); if (full && Array.isArray(full.o)) sms.tok = full; }

    // RECHAZAR: el link va al mayordomo sin código; el pedido es el que está abierto en la pantalla (#r=)
    if (!sms.tok && /RECHAZ/.test(txt + " " + sms.body)) {
      var h = hashToken();
      if (h && h.kind === "r" && selfOrder(h.tok)) { ev.preventDefault(); ev.stopPropagation(); toast(SELF_MSG, "red", 9000); return; }   // v2.7 (6)
      if (h && h.kind === "r" && h.tok && h.tok.f) enqueue("RECHAZADO", { f: h.tok.f, ts: h.tok.ts, p: h.tok.p, j: h.tok.j, s: whoAmI() || null }, true);
      return;
    }
    if (!sms.tok) return;                                     // ayuda al catálogo, etc.: no es un pedido

    var stage = STAGE[sms.kind]; if (!stage) return;
    var tok = sms.tok; tok.to = sms.to;
    if (stage === "APROBADO" && selfOrder(tok)) { ev.preventDefault(); ev.stopPropagation(); toast(SELF_MSG, "red", 9000); return; }   // v2.7

    // la oficina pide a nombre de alguien: desde v1.8 el app usa su propio botón (registerPara) y aquí ya no llega
    // un link de Mensajes en ese modo. Si llegara, se registra igual y no se abre Mensajes.
    if (stage === "SOLICITADO" && paraQuien()) {
      ev.preventDefault();
      if (!registerPara(href, true)) toast("\u26a0 No se pudo leer el pedido", "red", 5000);
      return;
    }
    if (stage === "APROBADO" && !tok.s) tok.s = whoAmI() || null;   // quien aprueba desde este teléfono
    if (stage === "TICKET") tok.pb = whoAmI() || null;             // v2.3: el ticket lo liga la oficina; el servidor pide su clave (parche175)
    if (stage === "SOLICITADO" || stage === "APROBADO") casiPend = Date.now();   // tercera vuelta (7): CASI LISTO aparta su renglón
    enrich(tok).then(function (payload) { enqueue(stage, payload, true); });
    logEvent(stage === "SOLICITADO" ? "sent" : stage.toLowerCase(), { meta: { prov: tok.p, lines: (tok.o || []).length } });
  }, true);

  /* ---------- puerta permanente a MIS PEDIDOS (el app no tiene esta pantalla) ---------- */
  var misBtn = null, misKey = "", misTop = 70;
  function misPedidosButton() {
    if (document.hidden) return;   // nadie lo ve; al volver a la pantalla refreshMine lo vuelve a pintar
    try {
      var pend = ls(K_OUT, []).filter(function (i) { return i && i.stage !== "CONFIRMADO"; }).length;
      var badge = 0;
      try { var lst = ls("muniz_db_mine_cache", null); if (lst && lst.t > Date.now() - 6e5) badge = lst.n; } catch (e) { }
      if (!misBtn) {
        misBtn = document.createElement("a");
        misBtn.href = "./bandeja.html#mis";
        misBtn.setAttribute("aria-label", "Mis pedidos");
        misBtn.style.cssText = "position:fixed;right:10px;top:calc(env(safe-area-inset-top,0px) + 70px);z-index:9998;background:#1C1C1E;color:#fff;font:800 13px/1 -apple-system,system-ui,sans-serif;padding:0 12px;min-height:44px;box-sizing:border-box;border-radius:999px;box-shadow:0 4px 12px rgba(0,0,0,.35);text-decoration:none;letter-spacing:.04em;display:flex;align-items:center;gap:6px;opacity:.92";
        document.body.appendChild(misBtn);
      }
      var mk = badge + "|" + pend;
      if (mk !== misKey) {   // solo cuando cambia: reescribir el HTML cada 3 s despertaba a los observadores del DOM de toda la página
        misKey = mk;
        misBtn.innerHTML = "📋 MIS PEDIDOS" + (badge ? '<span style="background:#FFB800;color:#1C1C1E;border-radius:999px;padding:2px 6px;font-size:13px">' + badge + "</span>" : "") + (pend ? '<span style="background:#B45309;border-radius:999px;padding:2px 6px;font-size:13px">⏳' + pend + "</span>" : "");
        try { window.dispatchEvent(new Event("mz-mis")); } catch (e) { }   // el MIS PEDIDOS de la cabecera del app se actualiza
      }
      misVis();
    } catch (e) { }
  }
  // dónde NO se ve: con un modal del app abierto (no tapar sus botones) y en la pantalla de nombres
  // (ahí tapaba una tarjeta de nombre y todavía no hay "mis pedidos" de nadie)
  function misVis() {
    try {
      if (!misBtn) return;
      var hash = location.hash || "", names = false;
      try { var h = document.querySelector("#root .px-3.pt-3.pb-2"); names = !!(h && /Toca tu nombre/i.test(h.textContent || "")); } catch (e) { }
      var inApp = !!document.querySelector("#root [data-mz-mis]");   // el app ya lo trae en su cabecera
      var want = (/^#[rtp]=/.test(hash) || names || inApp || document.getElementById("boot")) ? "none" : "flex";
      if (misBtn.style.display !== want) misBtn.style.display = want;
      // v2.7: en PEDIDO ENVIADO tapaba la palomita grande: ahí va a la orilla de arriba, encima de ella
      var top = document.querySelector("#root .px-4.pt-10.text-center > .w-24.h-24.rounded-full") ? 8 : 70;
      if (misTop !== top) { misTop = top; misBtn.style.top = "calc(env(safe-area-inset-top,0px) + " + top + "px)"; }
    } catch (e) { }
  }
  // cuántos pedidos míos siguen esperando (para el numerito). Solo lectura, por teléfono.
  function refreshMine() {
    try {
      fetch(URL_ + "/rest/v1/rpc/my_orders", { method: "POST", headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" }, body: JSON.stringify({ p_device: deviceId(), p_name: whoAmI() || null, p_by_name: true }) })
        .then(function (r) { return r.ok ? r.json() : []; })
        .then(function (rows) {
          rows = rows || [];
          var n = rows.filter(function (o) { return o.status === "SOLICITADO" || o.needs_justification; }).length; lsSet("muniz_db_mine_cache", { n: n, t: Date.now() }); misPedidosButton();
          /* ---- el PO ya salió: el mayordomo se entera aquí, sin que nadie le mande texto ---- */
          try {
            var withPo = rows.filter(function (o) { return o.po && String(o.status || "").toUpperCase() === "PO_ASIGNADO"; })
              .sort(function (a, b) { return new Date(b.po_at || b.updated_at || b.created_at || 0) - new Date(a.po_at || a.updated_at || a.created_at || 0); });
            if (withPo.length) {
              var top = withPo[0], key = String(top.req_no || top.id || top.po);
              var seenPo = ls("muniz_db_po_seen", {});
              lsSet("muniz_db_lastpo", { po: String(top.po), req: top.req_no || "", prov: String(top.prov || top.provider || "").toUpperCase(), at: top.po_at || top.updated_at || top.created_at || new Date().toISOString(), name: whoAmI() || (top.foreman || "") });
              if (!seenPo[key]) { seenPo[key] = Date.now(); lsSet("muniz_db_po_seen", seenPo);
                var pv = String(top.prov || top.provider || "ACE").toUpperCase(), me = whoAmI(), de = String(top.foreman || "").toUpperCase().trim();
                // un teléfono que perdió su memoria ve otra vez sus pedidos por el nombre: un PO de hace días no se avisa como nuevo
                var fresh = !top.po_at || Date.now() - new Date(top.po_at).getTime() < 12 * 3600e3;
                // la pantalla PEDIDO REGISTRADO del app lo pone en su renglón: entonces no sale aviso encima
                if (fresh && !note({ state: "po", req: String(top.req_no || ""), po: String(top.po), prov: pv })) {
                  if (isOfficeName(me) && de && de !== me) toast("\u2713 PO " + top.po + " \u00b7 " + pv + " \u00b7 pedido de " + de, "green", 5000, "./bandeja.html#mis");   // la oficina pidió por él: no es "pasa a recoger"
                  // v299: un teléfono de oficina viendo como mayordomo no recibe el "pasa a recoger" (es para el mayordomo, no para la oficina)
                  else if (!officePhone()) toast("\u2713 PO " + top.po + " \u00b7 " + pv + " ya lo tiene", "green", 6000, "./bandeja.html#mis", "Pasa a recoger \u00b7 ver en MIS PEDIDOS \u203a");
                } }
              try { if (window.__mzRefreshMenuCards) window.__mzRefreshMenuCards(); } catch (e) { }
            }
          } catch (e) { }
        })
        .catch(function () { });
    } catch (e) { }
  }
  document.addEventListener("DOMContentLoaded", misPedidosButton);
  window.addEventListener("hashchange", misPedidosButton);
  setInterval(misPedidosButton, 3000);
  // la pantalla cambia sin cambiar el hash: al cambiar el DOM se revisa dónde estamos (una vez por cuadro)
  try {
    var misRaf = 0;
    new MutationObserver(function () { if (misRaf) return; misRaf = requestAnimationFrame(function () { misRaf = 0; misVis(); casiReserve(); }); })
      .observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) { }

  /* ---------- v2.4 · ¿el servidor ya abre links cortos? (parche192 · order_for_link) ----------
     Hasta que este teléfono lo vea contestar, el app manda el link largo de siempre (v240 y parche192 pueden salir en
     cualquier orden). Se pregunta al abrir y al volver al app, como mucho una vez cada 12 h. */
  var K_SHORT = "muniz_short_ok";
  function shortOK() { var t = Number(ls(K_SHORT, 0)) || 0; return t > 0 && Date.now() - t < 7 * 24 * 3600e3; }
  function probeShort() {
    var t = Number(ls(K_SHORT, 0)) || 0;
    if (t > 0 && Date.now() - t < 12 * 3600e3) return;
    try {
      fetch(URL_ + "/rest/v1/rpc/order_for_link", { method: "POST", headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" }, body: JSON.stringify({ p_f: "", p_ts: 0, p_p: "" }) })
        .then(function (r) { if (r.ok) lsSet(K_SHORT, Date.now()); else if (r.status === 404) lsSet(K_SHORT, 0); })
        .catch(function () { });
    } catch (e) { }
  }

  /* ---------- reintentos y presencia ---------- */
  window.addEventListener("online", flush);
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") { flush(); logEvent("open"); refreshMine(); probeShort(); } });
  setInterval(flush, 60e3);
  setInterval(function () { if (document.visibilityState === "visible" && navigator.onLine !== false) refreshMine(); }, 120e3);   // el PO llega solo, sin texto
  setTimeout(function () { flush(); logEvent("open"); refreshMine(); probeShort(); ["ACE", "CMC", "RSS", "WHITECAP"].forEach(loadCat); }, 2500);

  window.MUNIZ_DB = { version: VERSION, flush: flush, pending: function () { return ls(K_OUT, []).filter(function (i) { return i && i.stage !== "CONFIRMADO"; }).length; }, wasSent: wasSent, registerPara: registerPara, shortOK: shortOK, lastReg: regGet };
})();
