/* =====================================================================
   MUÑIZ PEDIDOS · MENÚ DESPUÉS DEL NOMBRE  ·  v2.20
   v2.20: prueba de 5 usuarios nuevos (8 dic, v307). (1) ¿ERES TÚ? la primera vez que este teléfono usa un nombre o cuando
          cambia a otro (Tito, 8 dic: "Yes, first use or switch only"): SÍ, SOY YO sigue como siempre; NO, REGRESAR vuelve a
          los nombres. Con el mismo nombre de todos los días sigue siendo un toque. Los nombres de oficina ya tienen su clave.
          (2) Un toque en el primer instante de una pantalla (la lista de nombres, el menú, ¿ERES TÚ?, el patio, el camión) no
          cuenta: era el segundo toque de un doble toque o el dedo que ya venía. (3) El nombre escrito a mano sale como texto
          en la cabecera del menú (con código de página adentro, corría como código). (4) HAULING: ← mientras dice PIDIENDO
          PO… y otra vez el mismo patio y camión manda el MISMO pedido (mismo client_ref): sale el mismo PO, no otro. (5) La
          hora del PO como en combustible: 9:52 p.m. (6) El menú de un nombre de oficina dice OFICINA junto al nombre.
          (7) El botón ATRÁS del teléfono (o deslizar hacia atrás) hace lo mismo que la ← de la pantalla; antes sacaba del app.
          Segunda vuelta (9 dic): (8) HAULING sin la clave de oficina (el app se cerró y abrió directo en la tienda): la pide
          ahí mismo y sigue al patio. Antes fallaba con un aviso que decía "toca tu nombre", la revisión de pantalla lo
          tomaba por la lista de nombres y quitaba todo (un toque que no hacía nada). hasText() solo lee la pantalla del
          app (#root). (9) El pedido de PO en el aire se recuerda en localStorage: después de cerrar y abrir el app, el
          mismo patio y camión dentro de 10 min sigue dando el mismo PO. (10) "obra" en vez de "trabajo" (un lector literal
          leía "trabajo" como su chamba). (11) ¿ERES TÚ? dice VAS A USAR ESTE NOMBRE (no siempre se tocó) y abajo, que
          también se pregunta al cambiar de nombre.
          Tercera vuelta (9 dic): (12) Cerrar la app en ¿ERES TÚ? sin contestar ya no confirma ese nombre. Al abrir ¿ERES TÚ?
          queda la pregunta pendiente en el teléfono (muniz_yo_pend, el nombre); con ella puesta, el nombre guardado no se
          toma como confirmado (eso es solo para teléfonos de antes de v307) y al abrir otra vez la app pregunta otra vez.
          SÍ, SOY YO la quita; NO, REGRESAR la deja y quita el nombre recién agregado (window.__mzDropNewName de app.js, si
          está). (13) HAULING: el PO grande y "¿Ya lo anotaron en el ticket?" no cuentan el toque de su primer instante (un
          doble o triple toque en el camión saltaba el PO; uno en LISTO, la pregunta). Sigue siendo un solo PO. VOLVER AL PO
          ahora dice NO, VOLVER AL PO. (14) Clave de HAULING: un SEGUIR vacío hasta 1.5 s después de una clave mala deja
          "Clave incorrecta…" (antes la cambiaba por "Escribe tu clave…"); con REVISANDO… SEGUIR no hace nada.
          (15) MATERIALES de un nombre de oficina sin la clave en esta sesión (la app se cerró y se abrió) la pide primero,
          en la pantalla de HAULING con el título y el color de MATERIALES, y sigue a ¿PARA QUIÉN ES? como siempre. Antes
          PEDIR PARA registraba el pedido sin aprobación. HAULING y COMBUSTIBLE no cambian. (16) window.__mzShowMenu():
          pone el menú del nombre de ahora encima de la tienda aunque ya se haya visto (app.js: la ← de la tienda y VOLVER
          AL MENÚ en PEDIDO ENVIADO). Contesta false y no hace nada con un chofer, el nombre de práctica, la CLAVE de oficina,
          el combustible o CAMIÓN abiertos, sin nombre, en la lista de nombres, o cuando la ← del app la toca este archivo
          (appBack: la ← del menú va a los nombres). (17) Cuando una pantalla nuestra se quita y deja ver el app,
          window.__mzScrAt = la hora: app.js no cuenta los toques en #root por 450 ms (un doble toque en MATERIALES abría
          el catálogo de ACE). Las dos listas ¿PARA QUIÉN ES? tampoco cuentan su primer instante. Los avisos dicen "la app".
   v2.19: HAULING pregunta el camión después del patio (v306, patch253): ¿QUÉ CAMIÓN? con los 4 camiones grandes y
          CAMIÓN RENTADO. El PO lleva la unidad; el servidor saca el trabajo y el código de costo del GPS de ese camión
          (Marcelo's: la obra donde descarga después; Pilot Knob: la obra de donde venía). RENTADO: la oficina lo pone.
   v2.18: HAULING como combustible: después de TU PO ES, LISTO (o ←) pregunta "¿Ya lo anotaron en el ticket?":
          SÍ, YA QUEDÓ regresa al menú; VOLVER AL PO vuelve al número. v305.
   v2.17: HAULING (v304, patch252). En los nombres de config HAULING.PERFILES (hoy Tito) el menú trae una tarjeta más,
          HAULING: ¿A QUÉ PATIO? (MARCELO'S · PILOT KNOB) → un toque → TU PO ES H####. create_haul_po pide la clave de
          oficina. Sin la tarjeta para nadie más; MATERIALES y COMBUSTIBLE no cambian.
   v2.16: (1) el chofer de camión al que se le recarga la página (el teléfono la vuelve a traer, o llega una versión nueva
          mientras escoge la estación) regresa a COMBUSTIBLE, no a ¿A QUÉ TIENDA VAS? Antes show() lo marcaba "visto" al
          abrir el combustible y, como la marca vive en la sesión, después de recargar nada se abría. Un chofer no tiene
          menú: ya no se marca. (2) Si el combustible no abre (fuel.js no cargó) el chofer regresa a los nombres con el
          aviso; antes quedaba la pantalla en blanco. (3) Los tres avisos "No abrió…" de este archivo ahora sí se ven:
          llamaban a MZhint, que vive dentro de app.js y desde aquí no existe (aviso()). v284.
   v2.15: CAMIÓN (camion.js, v283). El chofer de camión ve su parada (con COMBUSTIBLE a un toque) cuando dsp_hello dice
          que el sistema está en vivo; el nombre de práctica ve su parada de mentira; quien puede pedir camión tiene una
          tercera tarjeta CAMIÓN. Con el modo apagado, sin respuesta o sin camion.js: igual que v2.14.
          El nombre de práctica (config CAMION.PRACTICA) lo pone en la lista de nombres este archivo, no config.js: con un
          pedidos_menu.js viejo no sale.
   v2.14: el renglón con tu nombre debajo de PARA MÍ (combustible de la oficina) en 13 px, no 12 (DESIGN.md: nada bajo 13 px). v262.
   v2.13: la tienda ya no se ve antes del menú, ni el menú antes de la CLAVE (Tito, Nov 10, video: "a different screen
          blinks quickly"). El menú salía en el toque del nombre y, si el app pedía la CLAVE (oficina), se quitaba un
          cuadro después; y después de la clave (o al abrir el app en la tienda guardada, al regresar del carrito
          guardado, al volver del combustible de la oficina) check() lo ponía 60 ms tarde, con la tienda ya pintada.
          Ahora now() corre desde el observador (y al cerrar el combustible),
          después de cada cambio del app y antes de que el teléfono pinte, y pone el menú en el mismo cuadro en que
          sale la tienda. Con la CLAVE: teclado → REVISANDO… → menú, sin nada en medio. Release v261.
   v2.12: en horizontal el menú y las listas PARA no quedan debajo de la muesca: index.html pide la pantalla completa
          (viewport-fit=cover, v253) y estas capas fijas guardan el área segura a los lados. En vertical, igual que antes.
   v2.11: COMBUSTIBLE de la oficina: PARA MÍ va arriba, grande, con tu nombre (antes era un renglón gris al
          final de la lista y Tito no lo encontraba). La gente de oficina sale en la lista (Claudia, Lupe…):
          la oficina también carga gasolina (Tito, Oct 20).
   v2.10: al escoger PARA QUIÉN, el app ya trae la franja PARA en el primer cuadro (antes llegaba 1-2 cuadros tarde).
   v2.9: PEDIR PARA vive dentro del app (app.js 7.8). Se quitaron la pastilla flotante y el reloj de 0.7 s que
         cambiaba el texto del botón, tocaba OFICINA y apretaba los botones del app por control remoto.
   v2.8: mientras el menú o el combustible están encima, el app de abajo (#root) se oculta: ya no se
         ve la lista de tiendas por un instante detrás de la pantalla que entra.
   ---------------------------------------------------------------------
   Toca tu nombre → ¿Qué vas a hacer?
     🧱 MATERIALES   → sigue igual (¿A qué tienda vas?)
     ⛽ COMBUSTIBLE  → el wizard de combustible se abre AQUÍ, en un panel encima del app,
                       con tu nombre ya puesto. ← regresa a este menú. Nunca cambia de sitio.
   v2.0: el combustible ya NO es un iframe ni otro sitio. fuel.js (window.MunizFuel)
   dibuja el wizard AQUÍ mismo, en este documento, con el mismo estilo que pedidos:
   una sola cabecera, una sola flecha ←. En el primer paso ← regresa a este menú.
   No toca app.js. Se carga en index.html después de pedidos_db.js y fuel.js.
   ===================================================================== */
(function () {
  "use strict";
  /* v2.15 · el nombre de práctica de CAMIÓN entra a la lista de nombres AQUÍ, lo primero, antes de que app.js la dibuje:
     sale solo con este archivo, que lo cuida (su toque abre la parada de práctica, nunca el menú). config.js no lo pone. */
  try {
    var C0 = window.MUNIZ_CONFIG, P0 = C0 && C0.CAMION && C0.CAMION.PRACTICA;
    if (C0 && Array.isArray(P0) && P0.length) {
      if (!Array.isArray(C0.PERSONAL)) C0.PERSONAL = [];
      var L0 = C0.PERSONAL.map(function (x) { return String(x || "").toUpperCase().trim(); });
      P0.forEach(function (x) { x = String(x || "").toUpperCase().trim(); if (x && L0.indexOf(x) < 0) { C0.PERSONAL.push(x); L0.push(x); } });
    }
  } catch (e) { }
  var K_PED = "muniz_pedido", K_FUEL_ME = "muniz_fuel_me", K_SEEN = "muniz_menu_seen";
  var TITLE = /¿A QUÉ TIENDA VAS\?/i;

  function ls(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function who() { var p = ls(K_PED); return p && p.name ? String(p.name).toUpperCase() : ""; }
  function seen(name) { try { return sessionStorage.getItem(K_SEEN) === name; } catch (e) { return false; } }
  function markSeen(name) { try { sessionStorage.setItem(K_SEEN, name); } catch (e) { } }
  function clearSeen() { try { sessionStorage.removeItem(K_SEEN); } catch (e) { } }

  /* ---------- el menú ---------- */
  var overlay = null;
  function hide() {
    if (!overlay) return;
    var el = overlay; overlay = null;
    if (el.parentNode) el.parentNode.removeChild(el); if (!panel && !cam) { showPills(); dlg(false); }
  }
  /* el último PO de combustible de esta persona en este teléfono (lo guarda fuel.js) */
  function lastFuelPO(name) {
    try {
      var h = JSON.parse(localStorage.getItem("muniz_fuel_hist") || "[]"), n = String(name || "").toUpperCase().trim(), best = null;
      for (var i = 0; i < h.length; i++) { var e = h[i]; if (e && e.po && String(e.who || "").toUpperCase().trim() === n && (!best || e.ts > best.ts)) best = e; }
      if (!best || Date.now() - best.ts > 12 * 3600e3) return null;
      var min = Math.round((Date.now() - best.ts) / 60000);
      best.ago = min < 1 ? "ahora mismo" : min < 60 ? "hace " + min + " min" : "hace " + Math.round(min / 60) + " h";
      return best;
    } catch (e) { return null; }
  }
  function fuelSubHTML(name) {
    var p = lastFuelPO(name);
    if (!p) return "PO de diésel o gasolina · Tex-Con · Leo's";
    return '<span style="display:inline-block;background:#FFF4E8;border:2px solid #FF5A00;border-radius:10px;padding:6px 10px;color:#1C1C1E">' +
      '<span style="font:800 13px/1 -apple-system,system-ui,sans-serif;letter-spacing:.06em;color:#C2410C">TU ÚLTIMO PO · ' + p.ago.toUpperCase() + '</span><br>' +
      '<span style="font:900 26px/1.1 ui-monospace,Menlo,Consolas,monospace">' + p.po + '</span>' +
      '<span style="font:700 13px/1.2 -apple-system,system-ui,sans-serif;color:#636366"> · ' + (p.est === "TEXCON" ? "TEX-CON" : p.est === "LEOS" ? "LEO\'S" : (p.est || "")) + (p.placa ? " · " + p.placa : "") + '</span></span>';
  }
  /* el último PO de material de esta persona (lo guarda pedidos_db.js cuando la oficina lo asigna) */
  function lastMatPO(name) {
    try {
      var p = JSON.parse(localStorage.getItem("muniz_db_lastpo") || "null"); if (!p || !p.po) return null;
      if (String(p.name || "").toUpperCase().trim() !== String(name || "").toUpperCase().trim()) return null;
      var at = new Date(p.at).getTime() || Date.now(); if (Date.now() - at > 3 * 86400e3) return null;   // tres días
      var min = Math.round((Date.now() - at) / 60000);
      p.ago = min < 1 ? "ahora mismo" : min < 60 ? "hace " + min + " min" : min < 1440 ? "hace " + Math.round(min / 60) + " h" : "hace " + Math.round(min / 1440) + " d";
      return p;
    } catch (e) { return null; }
  }
  function matSubHTML(name) {
    var p = lastMatPO(name);
    if (!p) return "Pedir a ACE · CMC · RSS · White Cap";
    return '<span style="display:inline-block;background:#E6F5EA;border:2px solid #248A3D;border-radius:10px;padding:6px 10px;color:#1C1C1E">' +
      '<span style="font:800 13px/1 -apple-system,system-ui,sans-serif;letter-spacing:.06em;color:#1E7B34">TU ÚLTIMO PO · ' + p.ago.toUpperCase() + '</span><br>' +
      '<span style="font:900 26px/1.1 ui-monospace,Menlo,Consolas,monospace">' + p.po + '</span>' +
      '<span style="font:700 13px/1.2 -apple-system,system-ui,sans-serif;color:#636366"> · ' + (p.prov || "ACE") + ' ya lo tiene · pasa a recoger</span></span>';
  }
  window.__mzRefreshMenuCards = function () { try { if (!overlay) return; var n = who() || tapped; var a = overlay.querySelector("#mz-mat-sub"); if (a) a.innerHTML = matSubHTML(n); var b = overlay.querySelector("#mz-fuel-sub"); if (b) b.innerHTML = fuelSubHTML(n); } catch (e) { } };
  function card(id, color, icon, title, sub, btn) {
    return '<button id="' + id + '" style="text-align:left;background:#fff;border:3px solid ' + color + ';border-radius:22px;padding:22px 20px;cursor:pointer;display:block;width:100%">' +
      '<div style="font-size:40px;line-height:1">' + icon + '</div>' +
      '<div style="font:800 34px/1.05 -apple-system,system-ui,sans-serif;color:' + color + ';margin-top:10px;letter-spacing:-.02em;overflow-wrap:anywhere">' + title + '</div>' +
      '<div id="' + id + '-sub" style="font:600 15px/1.3 -apple-system,system-ui,sans-serif;color:#3A3A3C;margin-top:8px">' + sub + '</div>' +
      '<div style="display:inline-block;margin-top:14px;background:' + color + ';color:#fff;font:800 17px/1.15 -apple-system,system-ui,sans-serif;padding:14px 18px;border-radius:12px;letter-spacing:.02em">' + btn + '</div>' +
    '</button>';
  }

  /* ---------- la oficina pide a nombre de un mayordomo ----------
     Tito y Claudia nunca piden para sí mismos: piden para alguien. Antes de
     entrar a MATERIALES escogen para quién. Siguen con acceso de oficina
     (lo bloqueado se puede pedir), pero el pedido sale a nombre de ese
     mayordomo, con su obra, y lo registra/aprueba la oficina de un toque. */
  var K_PARA = "muniz_of_para";
  function upk(s) { return String(s || "").toUpperCase().trim(); }
  function isOfficeName(n) {
    try { var o = (window.MUNIZ_CONFIG || {}).OFICINA || {}, t = upk(n); for (var k in o) if (upk(k) === t) return true; } catch (e) { }
    return false;
  }
  function getPara() { try { return sessionStorage.getItem(K_PARA) || ""; } catch (e) { return ""; } }
  function setPara(p) { try { if (p) sessionStorage.setItem(K_PARA, p); else sessionStorage.removeItem(K_PARA); } catch (e) { } window.__ofPara = p || "";
    // llamada directa, no evento: así el app se redibuja ANTES de que se quite esta pantalla, en el mismo cuadro
    // (con un evento el app esperaba al siguiente cuadro y se veía 1-2 cuadros sin la franja PARA)
    try { if (window.__mzParaRefresh) window.__mzParaRefresh(); else window.dispatchEvent(new Event("mz-para")); } catch (e) { } }
  function peopleForPicker() {
    var c = window.MUNIZ_CONFIG || {}, F = c.COMBUSTIBLE || {}, seen = {}, groups = { may: [], sup: [], pm: [] };
    var office = {}; Object.keys(c.OFICINA || {}).forEach(function (k) { office[upk(k)] = 1; });
    var drivers = {}; (F.CHOFERES_CAMION || []).concat((c.CAMION || {}).PRACTICA || []).forEach(function (k) { drivers[upk(k)] = 1; });   // v2.15: + práctica
    var sups = {}; Object.keys(c.SUPERVISORES || {}).forEach(function (k) { sups[upk(k)] = 1; });
    var pms = {}; (Array.isArray(c.GERENTES) ? c.GERENTES : Object.keys(c.GERENTES || {})).forEach(function (k) { pms[upk(k)] = 1; });
    function add(n, g) { n = upk(n); if (!n || seen[n] || office[n] || drivers[n]) return; seen[n] = 1; groups[g].push(n); }
    Object.keys(sups).forEach(function (n) { add(n, "sup"); });
    Object.keys(pms).forEach(function (n) { add(n, "pm"); });
    Object.keys(c.ASIGNACIONES || {}).forEach(function (n) { add(n, "may"); });
    (c.PERSONAL || []).forEach(function (n) { add(n, "may"); });
    ["may", "sup", "pm"].forEach(function (g) { groups[g].sort(); });
    return groups;
  }
  function showPara(name, fromApp) {
    if (!overlay) return;
    var g = peopleForPicker();
    function grid(title, color, list) {
      if (!list.length) return "";
      return '<div style="font:800 13px/1 -apple-system,system-ui,sans-serif;letter-spacing:.06em;color:' + color + ';margin:24px 2px 8px">' + title + '</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
        list.map(function (n) { return '<button data-para="' + fEsc(n) + '" style="min-height:56px;border-radius:12px;border:0;box-shadow:0 1px 2px rgba(0,0,0,.06),0 4px 12px -6px rgba(0,0,0,.18);background:#fff;font:800 15px/1.15 -apple-system,system-ui,sans-serif;color:#1C1C1E;padding:6px">' + fEsc(n) + '</button>'; }).join("") + '</div>';
    }
    overlay.innerHTML =
      '<div style="position:fixed;inset:0;background:#F2F2F7;z-index:9997;overflow:auto;-webkit-overflow-scrolling:touch;padding:calc(env(safe-area-inset-top,0px) + 16px) max(14px,env(safe-area-inset-right,0px)) calc(env(safe-area-inset-bottom,0px) + 24px) max(14px,env(safe-area-inset-left,0px))">' +
        '<div style="display:flex;align-items:center;gap:10px">' +
          '<button id="mz-para-back" aria-label="Regresar" style="width:52px;height:52px;border-radius:14px;background:#1C1C1E;color:#fff;border:0;font:900 26px/1 system-ui">\u2190</button>' +
          '<div><h1 tabindex="-1" style="margin:0;font:800 22px/1.1 -apple-system,system-ui,sans-serif;color:#1C1C1E;outline:none">\u00bfPARA QUI\u00c9N ES?</h1>' +
          '<div style="font:600 13px/1.3 -apple-system,system-ui,sans-serif;color:#636366;margin-top:3px">Pides con acceso de oficina. El pedido sale a su nombre y t\u00fa lo apruebas.</div></div>' +
        '</div>' +
        grid("MAYORDOMOS", "#1C1C1E", g.may) + grid("SUPERVISORES", "#0071E3", g.sup) + grid("GERENTES DE PROYECTO", "#7A4E1D", g.pm) +
        '<button id="mz-para-me" style="margin-top:22px;width:100%;min-height:48px;border-radius:12px;border:2px dashed #C7C7CC;background:transparent;font:800 13px/1 system-ui,sans-serif;color:#6E6E73">PARA LA OFICINA (a mi nombre)</button>' +
      '</div>';
    overlay.mzT0 = Date.now();                    // v2.20 (17): el segundo toque de MATERIALES no escoge a nadie (guard)
    overlay.querySelector("#mz-para-back").onclick = function () { hide(); if (!fromApp) show(name); };   // desde la franja PARA del app: ← regresa al pedido
    overlay.querySelector("#mz-para-me").onclick = function () { setPara(""); markSeen(name); hide(); };
    Array.prototype.forEach.call(overlay.querySelectorAll("[data-para]"), function (b) {
      b.onclick = function () { setPara(b.getAttribute("data-para")); markSeen(name); hide(); };
    });
  }
  /* v2.9 · el renglón, el botón PEDIR PARA, la pantalla PEDIDO REGISTRADO, TERMINAR y OTRO PEDIDO viven en el app.
     Aquí sólo queda la lista ¿PARA QUIÉN ES?; la franja azul PARA: … de la cabecera del app la abre con esto. */
  window.__mzOpenPara = function () {
    var n = who() || tapped; if (!n) return;
    if (!overlay) { dlg(true); overlay = document.createElement("div"); document.body.appendChild(overlay); guard(overlay); }   // v2.20 (17)
    showPara(n, true);
  };

  /* choferes de camión (config COMBUSTIBLE.CHOFERES_CAMION): solo combustible.
     Sin menú, sin MATERIALES: el nombre abre la estación directo. */
  function isDriver(name) {
    try { var l = ((window.MUNIZ_CONFIG || {}).COMBUSTIBLE || {}).CHOFERES_CAMION || [], n = String(name || "").toUpperCase().trim();
      for (var i = 0; i < l.length; i++) if (String(l[i]).toUpperCase().trim() === n) return true; } catch (e) { }
    return false;
  }
  var directFuel = false;
  function show(name) {
    if (overlay || panel || cam) return;
    pend = "";                                    // v2.13: el nombre tocado ya tiene su pantalla
    dlg(true);
    if (needYo(name)) { showYo(name); return; }   // v2.20: ¿ERES TÚ? (primera vez de este nombre en este teléfono, o cambio)
    var cw = camTruck(name);                      // v2.15: chofer con el sistema en vivo, o el nombre de práctica → su parada
    if (cw && openCam(name, cw)) return;
    if (camPractice(name)) return;                // v2.15: el nombre de práctica nunca ve el menú (nada real: ni pedido ni PO)
    if (camEarly(name)) return;                  // v2.15: camion.js todavía no carga (el app abrió en la tienda): espera el fin de la carga
    if (isDriver(name)) {
      directFuel = true;
      try { localStorage.setItem(K_FUEL_ME, JSON.stringify(name)); } catch (e) { }
      openFuel(name);
      /* v2.16 · "visto" ya no se marca con el combustible abierto: una recarga de la página lo vuelve a abrir (antes dejaba al
         chofer en la tienda). Si el combustible NO abrió (fuel.js no cargó): de regreso a los nombres, con el aviso de openFuel
         encima; antes quedaba la pantalla en blanco. La marca solo evita otro intento mientras la tienda sigue abajo: la
         lista de nombres la quita (check). */
      if (!panel) { directFuel = false; markSeen(name); appBack(); dlg(false); }
      return;
    }
    overlay = document.createElement("div");
    overlay.setAttribute("role", "dialog"); overlay.setAttribute("aria-modal", "true"); overlay.setAttribute("aria-label", "\u00bfQu\u00e9 vas a hacer?");
    overlay.style.cssText = "position:fixed;inset:0;z-index:9990;background:#F2F2F7;display:flex;flex-direction:column;overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:-apple-system,system-ui,'Segoe UI',sans-serif;color:#1C1C1E;padding-left:env(safe-area-inset-left,0px);padding-right:env(safe-area-inset-right,0px);";
    /* misma cabecera que el resto del app: franja, flecha negra de 48px, título Archivo Black 15px, nombre en gris */
    overlay.innerHTML =
      '<div style="height:8px;background:repeating-linear-gradient(45deg,#1C1C1E 0 14px,#FFB800 14px 28px)"></div>' +
      '<div style="background:#fff;border-bottom:1px solid #E3E3E8;padding:6px 8px;display:flex;align-items:center;gap:8px">' +
        '<button id="mz-back" aria-label="Regresar" style="width:48px;height:48px;flex:none;border:0;border-radius:12px;background:#1C1C1E;color:#fff;font-size:24px;font-weight:900;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center">←</button>' +
        '<div style="flex:1;min-width:0"><h1 tabindex="-1" style="margin:0;font:800 17px/1.2 -apple-system,system-ui,sans-serif;letter-spacing:-.02em;color:#1C1C1E;outline:none">¿QUÉ VAS A HACER?</h1>' +
        '<div style="font:600 13px/1.25 -apple-system,system-ui,sans-serif;color:#636366;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + fEsc(name) +
          (isOfficeName(name) ? '<span style="display:inline-block;margin-left:6px;padding:1px 6px;border-radius:6px;background:#1C1C1E;color:#fff;font-weight:800;letter-spacing:.04em">OFICINA</span>' : '') + '</div></div>' +
      '</div>' +
      '<div style="padding:18px 16px;display:flex;flex-direction:column;gap:16px;flex:1 0 auto">' +
        card("mz-mat", "#C2410C", "🧱", "MATERIALES", matSubHTML(name), "ENTRAR A PEDIDOS →") +
        card("mz-fuel", "#1E3A8A", "⛽", "COMBUSTIBLE", fuelSubHTML(name), lastFuelPO(name) ? "OTRO PO →" : "PO PARA COMBUSTIBLE →") +
        (isHauler(name) ? card("mz-haul-card", "#7A4E1D", "🚚", "HAULING", haulSubHTML(name), lastHaulPO(name) ? "OTRO PO →" : "PO PARA HAULING →") : "") +   // v2.17
      '</div>';
    document.body.appendChild(overlay);
    hidePills();
    guard(overlay);                               // v2.20
    overlay.querySelector("#mz-mat").onclick = function () {
      if (isOfficeName(name)) { if (!haulPin()) { showOfPin(name, "", "mat"); return; } showPara(name); return; }   // v2.20 (15): sin clave, primero la clave
      markSeen(name); hide();
    };
    overlay.querySelector("#mz-fuel").onclick = function () {
      if (isOfficeName(name)) { showFuelPara(name); return; }     // oficina: ¿para quién es el combustible?
      try { localStorage.setItem(K_FUEL_ME, JSON.stringify(name)); } catch (e) { }   // el wizard arranca en el paso 2 con el nombre puesto
      openFuel(name);
    };
    var hb = overlay.querySelector("#mz-haul-card"); if (hb) hb.onclick = function () { showHaul(name); };   // v2.17 · HAULING
    overlay.querySelector("#mz-back").onclick = function () { hide(); clearSeen(); appBack(); };
    camCard(name);                                // v2.15: la tarjeta CAMIÓN, solo si dsp_hello lo dice
  }
  /* v2.20 (16) · app.js pide el menú del nombre de ahora, encima de la tienda (su ← y VOLVER AL MENÚ en PEDIDO ENVIADO), aunque
     ya se haya visto en esta sesión. true = el menú está en pantalla (o antes ¿ERES TÚ?, si ese nombre no se ha confirmado);
     false = no hizo nada y el app sigue con lo suyo: sin nombre, un chofer o el nombre de práctica (no tienen menú), con la
     CLAVE de oficina, el combustible o CAMIÓN abiertos, en la lista de nombres, o cuando la ← del app la tocó appBack() (la
     ← del menú, NO de ¿ERES TÚ?…: van a los nombres). El app tiene que estar en la tienda (o pasar a ella en el mismo toque):
     en otra pantalla check() quita el menú. */
  window.__mzShowMenu = function () {
    try {
      var n = who();
      if (!n || Date.now() - backAt < 600 || panel || cam || pinOpen() || isDriver(n) || isPracticeName(n) || camTruck(n)) return false;
      if (hasText(/Toca tu nombre/i, "h1,h2,h3,div,p")) return false;
      if (overlay) return !!overlay.querySelector("#mz-mat, #mz-yo-si");    // ya está encima (no se llega: tapa el app)
      show(n);
      return !!overlay;
    } catch (e) { return false; }
  };

  /* ---------- v2.20 · ¿ERES TÚ? (prueba del 8 dic: 4 de 5 usuarios nuevos quedaron con el nombre de otro) ----------
     La primera vez que este teléfono usa un nombre, o cuando cambia a otro, antes del menú: el nombre grande, SÍ, SOY YO y
     NO, REGRESAR. El nombre confirmado se guarda (muniz_yo); con ese mismo nombre nunca se vuelve a preguntar. Un teléfono
     que ya tenía nombre antes de v307 lo toma como confirmado (nadie que ya usa el app ve esta pantalla por la versión).
     Sin pregunta: los nombres de oficina (su clave ya dice quién es) y el nombre de práctica (nada es real). */
  var K_YO = "muniz_yo", K_YO_PEND = "muniz_yo_pend";
  function yoName() { try { return upk(JSON.parse(localStorage.getItem(K_YO) || "null") || ""); } catch (e) { return ""; } }
  function yoSave(n) { try { localStorage.setItem(K_YO, JSON.stringify(upk(n))); localStorage.removeItem(K_YO_PEND); } catch (e) { } }
  /* tercera vuelta (12): con la pregunta pendiente (¿ERES TÚ? se abrió y nadie dijo SÍ) el nombre guardado NO se confirma
     solo: cerrar la app en ¿ERES TÚ? confirmaba el nombre equivocado y nunca volvía a preguntar */
  try { if (localStorage.getItem(K_YO) === null && localStorage.getItem(K_YO_PEND) === null && who()) yoSave(who()); } catch (e) { }
  function needYo(n) { n = upk(n); return !!n && n !== yoName() && !isOfficeName(n) && !isPracticeName(n); }
  /* un toque en el primer instante de una pantalla nuestra no cuenta (doble toque, o el dedo que ya venía): el.mzT0 = cuándo
     se pintó la pantalla que está ahora (show, ¿ERES TÚ?, el patio y el camión de HAULING lo ponen al pintar) */
  function guard(el) {
    el.mzT0 = Date.now();
    el.addEventListener("click", function (e) { if (Date.now() - (el.mzT0 || 0) < 450) { e.preventDefault(); e.stopPropagation(); } }, true);
  }
  function showYo(name) {
    overlay = document.createElement("div");
    overlay.id = "mz-yo";
    overlay.setAttribute("role", "dialog"); overlay.setAttribute("aria-modal", "true"); overlay.setAttribute("aria-label", "\u00bfEres t\u00fa?");
    overlay.style.cssText = "position:fixed;inset:0;z-index:9990;background:#F2F2F7;display:flex;flex-direction:column;overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:-apple-system,system-ui,'Segoe UI',sans-serif;color:#1C1C1E;padding-left:env(safe-area-inset-left,0px);padding-right:env(safe-area-inset-right,0px);";
    overlay.innerHTML =
      '<div style="height:8px;background:repeating-linear-gradient(45deg,#1C1C1E 0 14px,#FFB800 14px 28px)"></div>' +
      '<div style="background:#fff;border-bottom:1px solid #E3E3E8;padding:6px 8px;display:flex;align-items:center;gap:8px">' +
        '<button id="mz-yo-back" aria-label="Regresar" style="width:48px;height:48px;flex:none;border:0;border-radius:12px;background:#1C1C1E;color:#fff;font-size:24px;font-weight:900;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center">\u2190</button>' +
        '<div style="flex:1;min-width:0"><h1 tabindex="-1" style="margin:0;font:800 17px/1.2 -apple-system,system-ui,sans-serif;letter-spacing:-.02em;color:#1C1C1E;outline:none">\u00bfERES T\u00da?</h1></div>' +
      '</div>' +
      '<div style="padding:22px 16px;display:flex;flex-direction:column;gap:14px;flex:1 0 auto">' +
        '<div style="background:#fff;border:3px solid #1C1C1E;border-radius:22px;padding:22px 20px;text-align:center">' +
          '<div style="font:800 13px/1 -apple-system,system-ui,sans-serif;letter-spacing:.08em;color:#636366">VAS A USAR ESTE NOMBRE</div>' +
          '<div id="mz-yo-name" style="font:900 32px/1.1 -apple-system,system-ui,sans-serif;letter-spacing:-.02em;color:#1C1C1E;margin-top:10px;overflow-wrap:anywhere">' + fEsc(upk(name)) + '</div>' +
          '<div style="font:600 15px/1.35 -apple-system,system-ui,sans-serif;color:#3A3A3C;margin-top:10px">Tus pedidos y tus PO salen con este nombre.</div>' +
        '</div>' +
        '<button id="mz-yo-si" style="width:100%;min-height:64px;border-radius:14px;border:0;background:#248A3D;color:#fff;font:900 20px/1 -apple-system,system-ui,sans-serif;cursor:pointer">S\u00cd, SOY YO</button>' +
        '<button id="mz-yo-no" style="width:100%;min-height:52px;border-radius:14px;border:2px solid #C7C7CC;background:#fff;color:#1C1C1E;font:800 16px/1 -apple-system,system-ui,sans-serif;cursor:pointer">NO, REGRESAR</button>' +
        '<div style="font:600 13px/1.35 -apple-system,system-ui,sans-serif;color:#636366;text-align:center">Solo se pregunta la primera vez que usas un nombre en este tel\u00e9fono, o si cambias de nombre.</div>' +
      '</div>';
    document.body.appendChild(overlay);
    hidePills();
    guard(overlay);
    try { localStorage.setItem(K_YO_PEND, JSON.stringify(upk(name))); } catch (e) { }   // (12) pendiente hasta SÍ, SOY YO
    var no = function () {                       // (12) la pregunta sigue pendiente: al abrir otra vez la app, pregunta otra vez
      hide(); clearSeen(); appBack();
      try { if (typeof window.__mzDropNewName === "function") window.__mzDropNewName(upk(name)); } catch (e) { }   // app.js: el nombre recién agregado se va
    };
    overlay.querySelector("#mz-yo-back").onclick = no;
    overlay.querySelector("#mz-yo-no").onclick = no;
    overlay.querySelector("#mz-yo-si").onclick = function () { yoSave(name); hide(); show(name); };
    try { overlay.querySelector("h1").focus(); } catch (e) { }
  }

  /* ---------- v2.15 · CAMIÓN (camion.js: los cuatro camiones grandes) ----------
     Todo depende de window.MunizCamion y de la respuesta de dsp_hello que camion.js guarda en el teléfono (se pregunta
     otra vez a los 10 minutos; "chofer en vivo" abre su parada hasta 18 horas, con COMBUSTIBLE desde el primer cuadro):
     sin ella, con el modo "off", con un error o si camion.js no cargó, todo sigue como hoy (el chofer va directo a
     combustible, el menú trae MATERIALES y COMBUSTIBLE). Nada de aquí espera a la red.
     · chofer (dsp_hello: trucker, modo live) o el nombre de práctica (CAMION.PRACTICA, cualquier modo menos off) → su
       parada (camion/parada), con COMBUSTIBLE a un toque;
     · requester → la tarjeta CAMIÓN debajo de las dos de hoy → pedir un camión (camion/pedir); la oficina escoge
       ¿PARA QUIÉN ES? dentro de esa pantalla. */
  var camOff = {};                                   // nombre → hasta cuándo no se abre la parada (falló, o el modo cambió)
  function camApi() { try { var C = window.MunizCamion; return C && typeof C.mountTrucker === "function" && typeof C.truckerWorld === "function" ? C : null; } catch (e) { return null; } }
  function camTruck(name) {
    try { var C = camApi(), n = upk(name); if (!C || (camOff[n] && Date.now() < camOff[n])) return ""; return C.truckerWorld(n) || ""; } catch (e) { return ""; }
  }
  /* el app puede pintar la tienda antes de que camion.js (cargado al final de la página) corra: si en ese momento la
     respuesta guardada en el teléfono dice que este nombre ve su parada (chofer en vivo: hasta 18 h; práctica: 10 min), se
     espera al fin de la carga (milisegundos) y se decide entonces; si camion.js no llegó, show() sigue con lo de hoy. Sin
     respuesta guardada: lo de hoy al instante. */
  /* el nombre de práctica (config CAMION.PRACTICA) es solo del sistema de camiones: no está en People. Siempre su parada de
     mentira (camion.js dice si el sistema está apagado); si camion.js no está, regresa a los nombres. Nunca el menú: nada de
     lo que hace ahí (pedido de material, PO de combustible) es de práctica. */
  function isPracticeName(n) { try { var l = ((window.MUNIZ_CONFIG || {}).CAMION || {}).PRACTICA || []; for (var i = 0; i < l.length; i++) if (upk(l[i]) === upk(n)) return true; } catch (e) { } return false; }
  function camPractice(name) {
    if (!isPracticeName(name)) return false;
    if (camApi() && openCam(name, "practice")) return true;
    if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", function () { if (!overlay && !panel && !cam) show(name); }); return true; }
    dlg(false); clearSeen(); appBack();
    aviso("La práctica de camión no abrió. Cierra la app y ábrela otra vez.");
    return true;
  }
  var camWait = {};
  function camEarly(name) {
    try {
      var n = upk(name);
      if (camWait[n] && document.readyState === "loading") return true;            // ya está esperando
      if (camApi() || document.readyState !== "loading" || (camOff[n] && Date.now() < camOff[n])) return false;
      var c = JSON.parse(localStorage.getItem("muniz_cam_hello") || "{}") || {}, e = c[n], h = e && e.h, age = e && e.at ? Date.now() - e.at : -1;
      if (!h || !e.at || age < -60000 || h.ok !== true) return false;
      // chofer en vivo: la respuesta guardada vale 18 h (el primer toque del día abre su parada); práctica: 10 min
      if (!((h.role === "trucker" && h.mode === "live" && age <= 18 * 3600e3) || (h.role === "practice" && h.mode !== "off" && age <= 10 * 60e3))) return false;
      camWait[n] = 1;
      document.addEventListener("DOMContentLoaded", function () { camWait[n] = 0; if (!overlay && !panel && !cam) show(n); });
      return true;
    } catch (e) { return false; }
  }
  function camPanel(scr) {
    var el = document.createElement("div");
    el.id = "mz-cam"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Camión"); el.setAttribute("data-scr", scr);
    el.style.cssText = "position:fixed;inset:0;z-index:9993;background:#F2F2F7;overflow-y:auto;-webkit-overflow-scrolling:touch;";
    document.body.appendChild(el); return el;
  }
  function openCam(name, world) {                    // la parada del chofer; false = no se pudo y sigue lo de hoy
    var C = camApi(); if (!C || cam) return false;
    var n = upk(name);
    cam = camPanel("camion/parada"); dlg(true); hidePills();
    try {
      camHandle = C.mountTrucker(cam, { who: n, world: world,
        onFuel: function () { try { localStorage.setItem(K_FUEL_ME, JSON.stringify(n)); } catch (e) { } openFuel(n); },
        onClose: function () { closeCam(); clearSeen(); appBack(); },
        onFallback: function () {                        // el servidor dice off / shadow, o no contestó y no hay nada guardado
          camOff[n] = Date.now() + 10 * 60e3; closeCam();
          if (panel) { directFuel = true; return; }   // ya está en combustible: al cerrarlo, a los nombres, como hoy (v2.16: sin marcar "visto")
          show(n);
        } });
      return true;
    } catch (e) { camOff[n] = Date.now() + 10 * 60e3; closeCam(); dlg(true); return false; }
  }
  function openReq(name) {                           // pedir un camión, encima del menú
    var C = camApi(); if (!C || cam || panel || typeof C.mountRequest !== "function") return;
    cam = camPanel("camion/pedir"); dlg(true); hidePills();
    try { camHandle = C.mountRequest(cam, { who: upk(name), office: isOfficeName(name), onClose: function () { closeCam(); } }); }
    catch (e) { closeCam(); aviso("No abrió CAMIÓN. Cierra la app y ábrela otra vez."); }
  }
  function closeCam() {
    var C = camApi();
    try { if (C && camHandle) C.unmount(); } catch (e) { }
    camHandle = null;
    if (cam && cam.parentNode) cam.parentNode.removeChild(cam);
    cam = null; if (!panel) window.__mzBusy = false;
    if (!overlay && !panel) { dlg(false); showPills(); }
    if (window.__mzFlushReload) window.__mzFlushReload();
  }
  /* la tarjeta CAMIÓN: al dibujar el menú si la respuesta ya está guardada; si no, cuando llegue (debajo de las dos de hoy) */
  function camCard(name) {
    try {
      var C = camApi(), ov = overlay, n = upk(name); if (!C || !ov || typeof C.wantsCard !== "function") return;
      var add = function () {
        try {
          if (!ov || overlay !== ov || panel || cam || ov.querySelector("#mz-cam-card")) return;
          if (!C.wantsCard(n)) return;
          var f = ov.querySelector("#mz-fuel"); if (!f || !f.parentNode) return;
          var w = document.createElement("div");
          w.innerHTML = card("mz-cam-card", "#1C1C1E", "🚛", "CAMIÓN", "Material · recoger concreto o tierra", "PEDIR CAMIÓN →");
          var b = w.firstChild; f.parentNode.appendChild(b);
          b.onclick = function () { openReq(n); };
        } catch (e) { }
      };
      add();
      if (!ov.querySelector("#mz-cam-card") && typeof C.ask === "function") C.ask(n).then(add, function () { });
    } catch (e) { }
  }

  /* el app no crea historial al tocar un nombre: para regresar, tocamos SU flecha ← (la de la pantalla de la tienda) */
  var backAt = 0;                                      // (16) cuándo appBack() tocó la ← del app: esa ← va a los nombres, no al menú
  /* (17) un toque que este archivo hace en el app (su ←, CERRAR) no es el segundo toque de un doble toque: app.js no lo
     descarta por __mzScrAt (la ← del menú quita el menú, y en ese mismo instante toca la ← del app) */
  function rootClick(b, fresh) {
    var s = window.__mzScrAt || 0; window.__mzScrAt = 0;
    try { b.click(); } finally { window.__mzScrAt = fresh ? Date.now() : Math.max(s, window.__mzScrAt || 0); }
  }
  function appBack() {
    var btns = document.querySelectorAll("button, a");
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i]; if (overlay && overlay.contains(b)) continue; if (panel && panel.contains(b)) continue; if (cam && cam.contains(b)) continue;
      var txt = (b.textContent || "").trim(), lab = (b.getAttribute("aria-label") || "").toLowerCase();
      if (txt === "←" || txt === "‹" || /atr[aá]s|regresar|volver|back/.test(lab)) { backAt = Date.now(); rootClick(b, true); return true; }
    }
    try { if (!bkArmed()) history.back(); } catch (e) { }   // v2.20: con la entrada de ATRÁS puesta, se queda en los nombres
    return false;
  }

  /* v2.20 · el botón ATRÁS del teléfono hace lo mismo que la ← que se ve arriba (prueba del 8 dic: sacaba del app a la mitad
     de un pedido). El app no hace historial: con un toque (el teléfono solo respeta lo que se agrega después de un toque)
     se pone UNA entrada; ATRÁS la gasta, toca la ← de la pantalla de arriba (en la foto de un material, CERRAR) y la pone
     otra vez. Sin ← a la vista (CASI LISTO, la clave, PEDIDO ENVIADO) se queda donde está; en la lista de nombres sale del
     app, como antes. Los links (sms:, tel:) no ponen nada. */
  var BK = "mzAtras";
  function bkArmed() { try { return !!(history.state && history.state[BK]); } catch (e) { return false; } }
  function bkArm() { try { if (!bkArmed()) { var st = {}; st[BK] = 1; history.pushState(st, "", location.href); } } catch (e) { } }
  function bkSeen(el) {                                  // ¿se ve y nada lo tapa?
    try {
      var r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      if (!r.width || !r.height || x < 0 || y < 0 || x > window.innerWidth || y > window.innerHeight) return false;
      var h = document.elementFromPoint(x, y); return !!h && (h === el || el.contains(h));
    } catch (e) { return false; }
  }
  function bkCenter() { try { return document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2); } catch (e) { return null; } }
  function bkFind() {
    var bs = document.querySelectorAll("button");
    for (var i = 0; i < bs.length; i++) { var b = bs[i], t = (b.textContent || "").trim(); if ((t === "←" || t === "‹" || t === "CERRAR") && !b.disabled && bkSeen(b)) return b; }
    if (overlay) {                                       // nuestra ← se va con la página si bajaron: vale si su pantalla es la de arriba
      var ob = overlay.querySelector("button[aria-label='Regresar']"), c = bkCenter();
      if (ob && c && overlay.contains(c)) return ob;
    }
    return null;
  }
  function bkRoot() {                                    // la lista de nombres, sin nada encima
    if (overlay || panel || cam) return false;
    var h = document.querySelector("#root h1"), c = bkCenter();
    if (!h || !/^MU[ÑN]IZ\.?$/.test((h.textContent || "").trim()) || !c) return false;
    for (var e = c; e && e !== document.body; e = e.parentElement) { if (e.getAttribute && e.getAttribute("role") === "dialog") return false; try { if (getComputedStyle(e).position === "fixed") return false; } catch (x) { } }
    return true;
  }
  window.addEventListener("popstate", function () {
    if (bkArmed()) return;                               // ADELANTE (casi nunca): nada
    var b = bkFind();
    if (b) { bkArm(); try { rootClick(b, false); } catch (e) { } return; }      // primero la entrada: appBack() ya no se sale con history.back()
    if (bkRoot()) { try { history.back(); } catch (e) { } return; }
    bkArm();                                             // nada que regresar en esta pantalla: se queda
  });
  document.addEventListener("click", function (e) {
    try { if (!e.isTrusted) return; var a = e.target && e.target.closest ? e.target.closest("a[href]") : null; if (a && !/^#/.test(a.getAttribute("href") || "")) return; } catch (x) { }
    bkArm();
  }, true);

  /* ---------- COMBUSTIBLE dentro del app: mismo documento, mismo estilo, una sola cabecera ---------- */
  var panel = null, fuelHandle = null, hiddenPills = [], cam = null, camHandle = null;   // cam: la pantalla CAMIÓN (v2.15)
  /* ---------- combustible: ¿PARA QUIÉN ES? (solo oficina) ----------
     Cuando un chofer llama a la oficina por combustible, la oficina pide el PO A NOMBRE DE ÉL:
     sale con su nombre y su unidad (placa, diésel/gasolina, millaje), y el servidor anota quién
     lo pidió (requested_by → "Pedido por oficina: …"). Así nadie vuelve a pedir "como si fuera suyo".
     La lista son TODAS las personas activas (tengan clave o no). Sin señal: la lista del config. */
  var fuelPeople = null;
  function fEsc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fFold(v) { var t = String(v || "").toUpperCase(); try { t = t.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (e) { } return t; }
  function fuelPeopleFallback() {
    var c = window.MUNIZ_CONFIG || {}, F = c.COMBUSTIBLE || {}, out = [];
    function add(n, r) { n = upk(n); if (n) out.push({ name: n, role: r }); }
    (F.CHOFERES_CAMION || []).forEach(function (n) { add(n, "CHOFER"); });
    Object.keys(c.CHOFERES || {}).forEach(function (n) { add(n, "CHOFER"); });
    Object.keys(c.ASIGNACIONES || {}).forEach(function (n) { add(n, "MAYORDOMO"); });
    Object.keys(c.SUPERVISORES || {}).forEach(function (n) { add(n, "SUPERVISOR"); });
    (Array.isArray(c.GERENTES) ? c.GERENTES : Object.keys(c.GERENTES || {})).forEach(function (n) { add(n, "GERENTE"); });
    (F.USUARIOS_EXTRA || []).forEach(function (n) { add(n, "PERSONAL"); });
    (c.PERSONAL || []).forEach(function (n) { if (!isPracticeName(n)) add(n, "PERSONAL"); });   // v2.15: sin el nombre de práctica
    Object.keys(c.OFICINA || {}).forEach(function (n) { add(n, "OFICINA"); });
    return out;
  }
  function loadFuelPeople(cb) {
    if (fuelPeople) { cb(fuelPeople); return; }
    var sb = (window.MUNIZ_CONFIG || {}).SUPABASE || {}, done = false;
    function finish(list) { if (done) return; done = true; if (list && list.length) fuelPeople = list; cb(list && list.length ? list : fuelPeopleFallback()); }
    if (!sb.URL || !sb.ANON_KEY) { finish(null); return; }
    setTimeout(function () { finish(null); }, 6000);
    fetch(sb.URL + "/rest/v1/people?select=name,role,active&order=name", { headers: { apikey: sb.ANON_KEY, Authorization: "Bearer " + sb.ANON_KEY } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (rows) {
        finish((rows || []).filter(function (x) { return x && x.name && x.active !== false; })
          .map(function (x) { return { name: upk(x.name), role: upk(x.role) }; }));
      })
      .catch(function () { finish(null); });
  }
  function fuelGroups(list, me) {
    var c = window.MUNIZ_CONFIG || {}, F = c.COMBUSTIBLE || {}, trucks = {}, seenN = {}, g = { cam: [], all: [] };
    (F.CHOFERES_CAMION || []).forEach(function (k) { trucks[upk(k)] = 1; });
    list.forEach(function (x) {
      var n = upk(x.name); if (!n || seenN[n] || n === upk(me)) return; seenN[n] = 1;   // quien pide va arriba, en PARA MÍ
      (trucks[n] || x.role === "CHOFER" ? g.cam : g.all).push({ name: n, role: x.role || "" });
    });
    function byName(a, b) { return a.name < b.name ? -1 : a.name > b.name ? 1 : 0; }
    g.cam.sort(byName); g.all.sort(byName);
    return g;
  }
  var ROLE_ES = { CHOFER: "chofer", MAYORDOMO: "mayordomo", SUPERVISOR: "supervisor", GERENTE: "gerente de proyecto", PERSONAL: "personal", OFICINA: "oficina" };
  function showFuelPara(name) {
    if (!overlay) return;
    overlay.innerHTML =
      '<div style="position:fixed;inset:0;background:#F2F2F7;z-index:9997;overflow:auto;-webkit-overflow-scrolling:touch;padding:calc(env(safe-area-inset-top,0px) + 16px) max(14px,env(safe-area-inset-right,0px)) calc(env(safe-area-inset-bottom,0px) + 24px) max(14px,env(safe-area-inset-left,0px))">' +
        '<div style="display:flex;align-items:center;gap:10px">' +
          '<button id="mz-fpara-back" aria-label="Regresar" style="width:52px;height:52px;flex:none;border-radius:14px;background:#1C1C1E;color:#fff;border:0;font:900 26px/1 system-ui">\u2190</button>' +
          '<div><h1 tabindex="-1" style="margin:0;font:800 22px/1.1 -apple-system,system-ui,sans-serif;color:#1C1C1E;outline:none">\u00bfPARA QUI\u00c9N ES EL COMBUSTIBLE?</h1>' +
          '<div style="font:600 13px/1.3 -apple-system,system-ui,sans-serif;color:#636366;margin-top:3px">El PO sale a nombre de quien va a cargar, con su unidad. Queda anotado que lo pediste t\u00fa.</div></div>' +
        '</div>' +
        '<button id="mz-fpara-me" style="margin-top:16px;width:100%;min-height:68px;border-radius:16px;border:0;background:#1E3A8A;color:#fff;padding:12px 16px;text-align:left;display:flex;align-items:center;gap:12px;cursor:pointer">' +
          '<span style="font-size:30px;line-height:1;flex:none">\u26FD</span>' +
          '<span style="flex:1;min-width:0"><span style="display:block;font:900 20px/1.05 \'Archivo Black\',system-ui,sans-serif;letter-spacing:-.01em">PARA M\u00cd</span>' +
          '<span style="display:block;font:700 13px/1.25 system-ui,sans-serif;opacity:.85;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + fEsc(name) + ' \u00b7 a mi nombre</span></span>' +
          '<span style="font:900 22px/1 system-ui;flex:none">\u2192</span>' +
        '</button>' +
        '<div style="font:800 13px/1 -apple-system,system-ui,sans-serif;letter-spacing:.06em;color:#636366;margin:24px 2px 0">O A NOMBRE DE OTRA PERSONA</div>' +
        '<input id="mz-fpara-q" type="search" placeholder="Buscar nombre\u2026" autocomplete="off" autocapitalize="characters" style="margin-top:8px;width:100%;box-sizing:border-box;min-height:50px;border-radius:12px;border:2px solid #C7C7CC;background:#fff;padding:0 14px;font:800 16px/1 system-ui,sans-serif;color:#1C1C1E">' +
        '<div id="mz-fpara-list"><div style="padding:28px 0;text-align:center;font:700 13px/1.3 system-ui,sans-serif;color:#6E6E73">Cargando nombres\u2026</div></div>' +
      '</div>';
    var listEl = overlay.querySelector("#mz-fpara-list"), q = overlay.querySelector("#mz-fpara-q");
    overlay.mzT0 = Date.now();                    // v2.20 (17): el segundo toque de COMBUSTIBLE no escoge a nadie (guard)
    overlay.querySelector("#mz-fpara-back").onclick = function () { hide(); show(name); };
    overlay.querySelector("#mz-fpara-me").onclick = function () {
      try { localStorage.setItem(K_FUEL_ME, JSON.stringify(name)); } catch (e) { }
      hide(); openFuel(name);
    };
    function btn(x) {
      return '<button data-fpara="' + fEsc(x.name) + '" data-fold="' + fEsc(fFold(x.name)) + '" style="min-height:56px;border-radius:12px;border:0;box-shadow:0 1px 2px rgba(0,0,0,.06),0 4px 12px -6px rgba(0,0,0,.18);background:#fff;font:800 15px/1.15 -apple-system,system-ui,sans-serif;color:#1C1C1E;padding:6px;text-align:center">' +
        fEsc(x.name) + (x.role ? '<span style="display:block;font:600 13px/1.2 -apple-system,system-ui,sans-serif;color:#636366;margin-top:3px">' + fEsc(ROLE_ES[x.role] || x.role.toLowerCase()) + '</span>' : '') + '</button>';
    }
    function section(title, color, arr) {
      if (!arr.length) return "";
      return '<div data-fsec><div style="font:800 13px/1 -apple-system,system-ui,sans-serif;letter-spacing:.06em;color:' + color + ';margin:24px 2px 8px">' + title + '</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' + arr.map(btn).join("") + '</div></div>';
    }
    function filter() {
      var t = fFold(q.value).trim();
      Array.prototype.forEach.call(listEl.querySelectorAll("[data-fpara]"), function (b) { b.style.display = !t || b.getAttribute("data-fold").indexOf(t) >= 0 ? "" : "none"; });
      Array.prototype.forEach.call(listEl.querySelectorAll("[data-fsec]"), function (sec) {
        var any = Array.prototype.some.call(sec.querySelectorAll("[data-fpara]"), function (b) { return b.style.display !== "none"; });
        sec.style.display = any ? "" : "none";
      });
    }
    q.oninput = filter;
    loadFuelPeople(function (list) {
      if (!overlay || !overlay.contains(listEl)) return;            // ya se salió de esta pantalla
      var g = fuelGroups(list, name);
      listEl.innerHTML = (section("CHOFERES DE CAMI\u00d3N", "#1E3A8A", g.cam) + section("TODOS", "#1C1C1E", g.all)) ||
        '<div style="padding:28px 0;text-align:center;font:700 13px/1.3 system-ui,sans-serif;color:#6E6E73">No cargaron los nombres. Revisa la se\u00f1al.</div>';
      Array.prototype.forEach.call(listEl.querySelectorAll("[data-fpara]"), function (b) {
        b.onclick = function () { var para = b.getAttribute("data-fpara"); hide(); openFuel(para, name); };
      });
      filter();
    });
  }
  
  /* ---------- v2.17 · HAULING (v304, patch252): un PO H#### para un viaje a Marcelo's o a Pilot Knob ----------
     Solo para los nombres de config HAULING.PERFILES (hoy Tito). Toca HAULING → ¿A QUÉ PATIO? → toca uno → el PO.
     El servidor (create_haul_po) pide la clave de oficina (la misma de MODO OFICINA, en sessionStorage) y numera
     H1001, H1002… Mismo client_ref en cada reintento: un segundo toque o una señal que se cae no hacen otro PO.
     Mientras el PO se pide o está en pantalla, __mzBusy: una versión nueva no recarga el app encima del número. */
  var K_HAUL = "muniz_haul_hist";
  var HAUL_PATIOS = [
    { id: "MARCELOS", t: "MARCELO'S", sub: "Marcelo's Sand & Loam" },
    { id: "PILOTKNOB", t: "PILOT KNOB", sub: "Pilot Knob Materials" }
  ];
  function haulCfg() { var c = window.MUNIZ_CONFIG || {}; return c.HAULING || { PERFILES: ["TITO CUETO"] }; }
  function isHauler(name) {
    try { var l = haulCfg().PERFILES || [], n = upk(name); for (var i = 0; i < l.length; i++) if (upk(l[i]) === n) return true; } catch (e) { }
    return false;
  }
  function haulPatios() { var p = haulCfg().PATIOS; return Array.isArray(p) && p.length ? p : HAUL_PATIOS; }
  function haulYard(id) { var p = haulPatios(); for (var i = 0; i < p.length; i++) if (p[i].id === id) return p[i]; return { id: id, t: id, sub: "" }; }
  /* v2.19 · los camiones de HAULING (config HAULING.CAMIONES; un config.js viejo sin la lista usa esta). id = la unidad
     que guarda la base de datos (como en la flota); RENTADO = un camión de fuera, sin GPS nuestro. */
  var HAUL_CAMIONES = [
    { id: "V-FEC", t: "V-FEC", sub: "Francis Echevestre" },
    { id: "V-JCE", t: "V-JCE", sub: "Jose de la Cerda" },
    { id: "V-JLI", t: "V-JLI", sub: "Jose Antonio Licea" },
    { id: "V-RLO", t: "V-RLO", sub: "Rogelio Lopez" },
    { id: "RENTADO", t: "CAMIÓN RENTADO", sub: "No es de Muñiz: la oficina pone la obra" }
  ];
  function haulCamiones() { var p = haulCfg().CAMIONES; return Array.isArray(p) && p.length ? p : HAUL_CAMIONES; }
  function haulTruck(id) { if (!id) return null; var p = haulCamiones(); for (var i = 0; i < p.length; i++) if (p[i].id === id) return p[i]; return { id: id, t: id, sub: "" }; }
  function lastHaulPO(name) {
    try {
      var h = JSON.parse(localStorage.getItem(K_HAUL) || "[]"), n = upk(name), best = null;
      for (var i = 0; i < h.length; i++) { var e = h[i]; if (e && e.po && upk(e.who) === n && (!best || e.ts > best.ts)) best = e; }
      if (!best || Date.now() - best.ts > 12 * 3600e3) return null;
      var min = Math.round((Date.now() - best.ts) / 60000);
      best.ago = min < 1 ? "ahora mismo" : min < 60 ? "hace " + min + " min" : "hace " + Math.round(min / 60) + " h";
      return best;
    } catch (e) { return null; }
  }
  function haulSubHTML(name) {
    var p = lastHaulPO(name);
    if (!p) return "PO para Marcelo's · Pilot Knob";
    return '<span style="display:inline-block;background:#F6EFE7;border:2px solid #7A4E1D;border-radius:10px;padding:6px 10px;color:#1C1C1E">' +
      '<span style="font:800 13px/1 -apple-system,system-ui,sans-serif;letter-spacing:.06em;color:#7A4E1D">TU ÚLTIMO PO · ' + p.ago.toUpperCase() + '</span><br>' +
      '<span style="font:900 26px/1.1 ui-monospace,Menlo,Consolas,monospace">' + fEsc(p.po) + '</span>' +
      '<span style="font:700 13px/1.2 -apple-system,system-ui,sans-serif;color:#636366"> · ' + fEsc(haulYard(p.yard).t) + (p.truck ? ' · ' + fEsc(haulTruck(p.truck).t) : '') + '</span></span>';
  }
  function haulSave(name, r) {
    try {
      var h = JSON.parse(localStorage.getItem(K_HAUL) || "[]"); if (!Array.isArray(h)) h = [];
      for (var i = 0; i < h.length; i++) if (h[i] && h[i].po === r.po) return;
      h.push({ po: r.po, yard: r.yard, truck: r.truck || "", who: upk(name), ts: Date.now() }); localStorage.setItem(K_HAUL, JSON.stringify(h.slice(-20)));
    } catch (e) { }
  }
  function haulHead(name, title, sub, id) {       // id: v2.20 (15), la clave de MATERIALES usa la misma cabecera
    return '<div style="display:flex;align-items:center;gap:10px">' +
        '<button id="' + (id || "mz-haul") + '-back" aria-label="Regresar" style="width:52px;height:52px;flex:none;border-radius:14px;background:#1C1C1E;color:#fff;border:0;font:900 26px/1 system-ui;cursor:pointer">←</button>' +
        '<div style="min-width:0"><h1 tabindex="-1" style="margin:0;font:800 22px/1.1 -apple-system,system-ui,sans-serif;color:#1C1C1E;outline:none">' + title + '</h1>' +
        '<div style="font:600 13px/1.3 -apple-system,system-ui,sans-serif;color:#636366;margin-top:3px">' + sub + '</div></div>' +
      '</div>';
  }
  function haulWrap(scr, inner, id) {
    return '<div id="' + (id || "mz-haul") + '" data-scr="' + scr + '" style="position:fixed;inset:0;background:#F2F2F7;z-index:9997;overflow:auto;-webkit-overflow-scrolling:touch;padding:calc(env(safe-area-inset-top,0px) + 16px) max(14px,env(safe-area-inset-right,0px)) calc(env(safe-area-inset-bottom,0px) + 24px) max(14px,env(safe-area-inset-left,0px));font-family:-apple-system,system-ui,\'Segoe UI\',sans-serif">' + inner + '</div>';
  }
  function haulDone() { window.__mzBusy = false; if (window.__mzFlushReload) window.__mzFlushReload(); }
  /* v2.20 · el pedido de PO que sigue en el aire (o cuya respuesta no se vio): el mismo nombre, patio y camión dentro de 10
     minutos manda el MISMO client_ref y create_haul_po da el mismo PO (prueba del 8 dic: ← durante PIDIENDO PO… y otra vez
     el patio sacaba un segundo H). Se olvida al enseñar el PO. localStorage (segunda vuelta, 9 dic): también aguanta que
     se cierre el app; con sessionStorage, cerrar y abrir daba un segundo H. */
  var K_HAUL_PEND = "muniz_haul_pend";
  function haulRef(name, yard, truck) {
    var k = upk(name) + "|" + yard + "|" + (truck || ""), p = null;
    try { p = JSON.parse(localStorage.getItem(K_HAUL_PEND) || "null"); } catch (e) { }
    if (p && p.k === k && p.ref && Date.now() - p.at < 600000) return p.ref;
    p = { k: k, ref: "H|" + upk(name) + "|" + Date.now() + "|" + Math.random().toString(36).slice(2, 8), at: Date.now() };
    try { localStorage.setItem(K_HAUL_PEND, JSON.stringify(p)); } catch (e) { }
    return p.ref;
  }
  function haulForget(ref) { try { var p = JSON.parse(localStorage.getItem(K_HAUL_PEND) || "null"); if (p && p.ref === ref) localStorage.removeItem(K_HAUL_PEND); } catch (e) { } }
  /* v2.20 (8) · la clave de oficina vive en la sesión (nunca en localStorage). Sin ella, HAULING la pide aquí (haul/pin:
     para el registro de pantallas es haul/po, nada se recarga ahí) y sigue al patio. office_unlock la revisa (pedidos_db).
     Tercera vuelta (15): la misma pantalla para MATERIALES de un nombre de oficina ("mat": #mz-ofpin, su título y su color),
     que después sigue a ¿PARA QUIÉN ES? como siempre. Con la clave aceptada el app queda como después de su teclado de la
     CLAVE (window.__OFOV: lo bloqueado se puede pedir). (14) Un SEGUIR vacío hasta 1.5 s después de una clave mala (el
     segundo toque de un doble toque) no cambia "Clave incorrecta…"; con REVISANDO… SEGUIR no hace nada (busy). */
  function haulPin() { try { return sessionStorage.getItem("muniz_of_pin") || ""; } catch (e) { return ""; } }
  var OFPIN = { haul: { id: "mz-haul", scr: "haul/pin", t: "HAULING", c: "#7A4E1D" }, mat: { id: "mz-ofpin", scr: "mat/pin", t: "MATERIALES", c: "#C2410C" } };
  function showHaulPin(name, msg) { showOfPin(name, msg, "haul"); }
  function showOfPin(name, msg, k) {
    if (!overlay) return;
    var o = OFPIN[k] || OFPIN.haul, id = o.id;
    haulDone();
    overlay.innerHTML = haulWrap(o.scr,
      haulHead(name, o.t, "Pon tu clave de oficina. Se pide una vez cada que abres la app.", id) +
      '<form id="' + id + '-pinf" autocomplete="off" style="margin-top:24px;display:flex;flex-direction:column;gap:12px">' +
        '<input id="' + id + '-pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="off" aria-label="Clave de oficina" style="width:100%;box-sizing:border-box;height:64px;border-radius:14px;border:3px solid ' + o.c + ';background:#fff;color:#1C1C1E;text-align:center;font:900 30px/1 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.3em">' +
        '<div id="' + id + '-pinmsg" role="alert" style="min-height:20px;font:700 15px/1.35 -apple-system,system-ui,sans-serif;color:#D70015">' + fEsc(msg || "") + '</div>' +
        '<button id="' + id + '-pinok" type="submit" style="width:100%;min-height:56px;border-radius:14px;border:0;background:' + o.c + ';color:#fff;font:800 17px/1 -apple-system,system-ui,sans-serif;cursor:pointer">SEGUIR</button>' +
      '</form>', id);
    overlay.querySelector("#" + id + "-back").onclick = function () { hide(); show(name); };
    overlay.mzT0 = Date.now();
    var mine = overlay.querySelector("#" + id), inp = mine.querySelector("#" + id + "-pin"), out = mine.querySelector("#" + id + "-pinmsg"), ok = mine.querySelector("#" + id + "-pinok"), busy = false;
    var failAt = msg ? Date.now() : 0;                 // (14) cuándo se dijo "clave incorrecta"
    mine.querySelector("#" + id + "-pinf").onsubmit = function (e) {
      try { e.preventDefault(); } catch (x) { }
      if (busy) return;                                // REVISANDO…: nada
      var v = String(inp.value || "").replace(/\D/g, "");
      if (!v && Date.now() - failAt < 1500) { try { inp.focus(); } catch (x) { } return; }   // (14) el segundo toque de un doble toque
      if (!v) { out.textContent = "Escribe tu clave de oficina."; try { inp.focus(); } catch (x) { } return; }
      busy = true; ok.disabled = true; ok.textContent = "REVISANDO\u2026"; out.textContent = "";
      var go = function (who) {
        if (!overlay || overlay.querySelector("#" + id) !== mine) return;
        busy = false; ok.disabled = false; ok.textContent = "SEGUIR";
        if (who && haulPin()) {
          if (window.__mzOfPin && isOfficeName(name)) window.__OFOV = true;   // (15) como el teclado de la CLAVE del app
          if (k === "mat") showPara(name); else showHaul(name);
          return;
        }
        failAt = Date.now();
        inp.value = ""; out.textContent = window.__mzOfPinMsg || "Clave incorrecta. Intenta otra vez."; try { inp.focus(); } catch (x) { }
      };
      if (window.__mzOfPin) window.__mzOfPin(upk(name), v).then(go, function () { go(""); });
      else { try { sessionStorage.setItem("muniz_of_pin", v); } catch (x) { } go("ok"); }   // pedidos_db.js viejo: el servidor la revisa al pedir el PO
    };
    try { inp.focus(); } catch (e) { }
  }
  function showHaul(name) {
    if (!overlay) return;
    if (!haulPin()) { showHaulPin(name); return; }     // v2.20 (8)
    haulDone();
    overlay.innerHTML = haulWrap("haul/yard",
      haulHead(name, "HAULING", "¿A qué patio va? Toca uno y después el camión.") +
      '<div style="display:flex;flex-direction:column;gap:14px;margin-top:20px">' +
      haulPatios().map(function (p) {
        return '<button data-haul="' + fEsc(p.id) + '" style="width:100%;min-height:96px;border-radius:18px;border:3px solid #7A4E1D;background:#fff;color:#1C1C1E;padding:16px 18px;text-align:left;display:flex;align-items:center;gap:12px;cursor:pointer">' +
          '<span style="flex:1;min-width:0"><span style="display:block;font:800 30px/1.05 -apple-system,system-ui,sans-serif;letter-spacing:-.02em;color:#7A4E1D;overflow-wrap:anywhere">' + fEsc(p.t) + '</span>' +
          (p.sub ? '<span style="display:block;font:600 15px/1.3 -apple-system,system-ui,sans-serif;color:#3A3A3C;margin-top:6px">' + fEsc(p.sub) + '</span>' : '') + '</span>' +
          '<span style="flex:none;background:#7A4E1D;color:#fff;font:800 17px/1 -apple-system,system-ui,sans-serif;padding:14px 16px;border-radius:12px">PO →</span>' +
        '</button>';
      }).join("") +
      '</div>');
    overlay.querySelector("#mz-haul-back").onclick = function () { hide(); show(name); };
    overlay.mzT0 = Date.now();                       // v2.20: el primer instante no cuenta (guard)
    Array.prototype.forEach.call(overlay.querySelectorAll("[data-haul]"), function (b) {
      b.onclick = function () { showTruck(name, b.getAttribute("data-haul")); };
    });
    try { overlay.querySelector("h1").focus(); } catch (e) { }
  }
  /* v2.19 · ¿QUÉ CAMIÓN? (haul/truck, un momento seguro para actualizar: todavía no se pide nada). Un toque pide el PO. */
  function showTruck(name, yard) {
    if (!overlay) return;
    haulDone();
    var y = haulYard(yard);
    overlay.innerHTML = haulWrap("haul/truck",
      haulHead(name, "HAULING · " + fEsc(y.t), "¿Qué camión va? El PO toma la obra del GPS del camión.") +
      '<div style="display:flex;flex-direction:column;gap:12px;margin-top:20px">' +
      haulCamiones().map(function (c) {
        var fuera = c.id === "RENTADO", col = fuera ? "#3A3A3C" : "#7A4E1D";
        return '<button data-truck="' + fEsc(c.id) + '" style="width:100%;min-height:76px;border-radius:16px;border:3px ' + (fuera ? "dashed #8E8E93" : "solid #7A4E1D") + ';background:#fff;color:#1C1C1E;padding:12px 16px;text-align:left;display:flex;align-items:center;gap:12px;cursor:pointer">' +
          '<span style="flex:1;min-width:0"><span style="display:block;font:800 26px/1.05 ' + (fuera ? "-apple-system,system-ui,sans-serif" : "ui-monospace,Menlo,Consolas,monospace") + ';color:' + col + ';overflow-wrap:anywhere">' + fEsc(c.t) + '</span>' +
          (c.sub ? '<span style="display:block;font:600 15px/1.3 -apple-system,system-ui,sans-serif;color:#3A3A3C;margin-top:4px">' + fEsc(c.sub) + '</span>' : '') + '</span>' +
          '<span style="flex:none;background:' + col + ';color:#fff;font:800 17px/1 -apple-system,system-ui,sans-serif;padding:14px 16px;border-radius:12px">PO →</span>' +
        '</button>';
      }).join("") +
      '</div>');
    overlay.querySelector("#mz-haul-back").onclick = function () { showHaul(name); };
    overlay.mzT0 = Date.now();                       // v2.20: el primer instante no cuenta (guard)
    Array.prototype.forEach.call(overlay.querySelectorAll("[data-truck]"), function (b) {
      b.onclick = function () { var tk = b.getAttribute("data-truck"); haulAsk(name, yard, tk, haulRef(name, yard, tk)); };
    });
    try { overlay.querySelector("h1").focus(); } catch (e) { }
  }
  function haulAsk(name, yard, truck, ref) {
    if (!overlay) return;
    if (!haulPin()) { showHaulPin(name); return; }     // v2.20 (8)
    var y = haulYard(yard), tk = haulTruck(truck);
    window.__mzBusy = true;                                // no recargar el app mientras se pide el PO
    overlay.innerHTML = haulWrap("haul/po",
      haulHead(name, "HAULING · " + fEsc(y.t), fEsc(name) + (tk ? " · " + fEsc(tk.t) : "")) +
      '<div role="status" style="margin-top:40px;text-align:center;font:800 20px/1.3 -apple-system,system-ui,sans-serif;color:#636366">PIDIENDO PO…</div>');
    var back = function () { hide(); show(name); };
    overlay.querySelector("#mz-haul-back").onclick = function () { haulDone(); showTruck(name, yard); };
    var sb = (window.MUNIZ_CONFIG || {}).SUPABASE || {}, url = String(sb.URL || "").trim().replace(/\/+$/, ""), key = String(sb.ANON_KEY || "").trim();
    var pin = ""; try { pin = sessionStorage.getItem("muniz_of_pin") || ""; } catch (e) { }
    var dev = ""; try { dev = localStorage.getItem("muniz_device_id") || ""; } catch (e) { }
    var ac = null; try { ac = new AbortController(); setTimeout(function () { try { ac.abort(); } catch (e) { } }, 15000); } catch (e) { }
    var mine = overlay.querySelector("#mz-haul");
    function still() { return overlay && overlay.querySelector("#mz-haul") === mine; }
    function fail(msg) {
      if (!still()) return;
      window.__mzBusy = false;
      mine.setAttribute("data-scr", "haul/truck");
      mine.querySelector('[role="status"]').outerHTML =
        '<div role="alert" style="margin-top:28px;background:#FFF1F0;border:2px solid #D70015;border-radius:14px;padding:14px 16px;font:700 16px/1.35 -apple-system,system-ui,sans-serif;color:#1C1C1E">' + fEsc(msg) + '</div>' +
        '<button id="mz-haul-again" style="margin-top:16px;width:100%;min-height:56px;border-radius:14px;border:0;background:#7A4E1D;color:#fff;font:800 17px/1 -apple-system,system-ui,sans-serif;cursor:pointer">INTENTA OTRA VEZ</button>';
      mine.querySelector("#mz-haul-again").onclick = function () { haulAsk(name, yard, truck, ref); };
      if (window.__mzFlushReload) window.__mzFlushReload();
    }
    if (!url || !key) { fail("No hay conexión con la base de datos. Cierra la app y ábrela otra vez."); return; }
    var badPin = function (m) {                         // v2.20 (8): el servidor no aceptó la clave: se pide otra vez
      if (!still() || !/clave|\bpin\b/i.test(String(m || ""))) return false;
      try { sessionStorage.removeItem("muniz_of_pin"); } catch (e) { }
      showHaulPin(name, "Clave incorrecta. Pon tu clave de oficina otra vez."); return true;
    };
    fetch(url + "/rest/v1/rpc/create_haul_po", {
      method: "POST", signal: ac ? ac.signal : undefined,
      headers: { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json" },
      body: JSON.stringify({ payload: { name: upk(name), pin: pin, yard: yard, truck: truck || "", client_ref: ref, device_id: dev } })
    })
      .then(function (r) { return r.text().then(function (t) { var j = null; try { j = JSON.parse(t); } catch (e) { } if (!r.ok) throw new Error((j && (j.message || j.hint)) || "La base de datos no lo aceptó"); return j; }); })
      .then(function (j) {
        if (!j || !j.ok || !j.po) { if (!badPin(j && j.error)) fail((j && j.error) || "La base de datos no lo aceptó"); return; }
        if (!j.truck && truck) j.truck = truck;            // patch252 (sin camión todavía): el teléfono lo recuerda igual
        var tj = haulTruck(j.truck);
        haulSave(name, j);
        if (!still()) { window.__mzBusy = false; return; }
        haulForget(ref);                               // v2.20: el PO ya se ve; el siguiente pedido es otro
        var at = new Date(j.at || Date.now()), hh = at.getHours(), mm = at.getMinutes();
        var hora = ((hh % 12) || 12) + ":" + (mm < 10 ? "0" : "") + mm + (hh < 12 ? " a.m." : " p.m.");
        /* v2.18 · como en combustible: LISTO (o ←) no se va directo; pregunta "¿Ya lo anotaron en el ticket?" con
           SÍ, YA QUEDÓ (al menú) y VOLVER AL PO. El PO sigue en pantalla, y __mzBusy arriba, hasta SÍ, YA QUEDÓ. */
        var poHTML = function () { return '<div role="status" style="margin-top:24px;background:#fff;border:3px solid #7A4E1D;border-radius:22px;padding:22px 20px;text-align:center">' +
            '<div style="font:800 15px/1 -apple-system,system-ui,sans-serif;letter-spacing:.08em;color:#7A4E1D">TU PO ES</div>' +
            '<div id="mz-haul-po" style="font:900 64px/1.05 ui-monospace,Menlo,Consolas,monospace;color:#1C1C1E;margin-top:10px;letter-spacing:.02em">' + fEsc(j.po) + '</div>' +
            '<div style="font:800 20px/1.2 -apple-system,system-ui,sans-serif;color:#1C1C1E;margin-top:12px">' + fEsc(j.yard_name || y.sub || y.t) + '</div>' +
            (tj ? '<div id="mz-haul-truck" style="font:800 17px/1.25 -apple-system,system-ui,sans-serif;color:#7A4E1D;margin-top:6px">' + fEsc(tj.t) + (tj.sub && tj.id !== "RENTADO" ? ' · ' + fEsc(tj.sub) : '') + '</div>' : '') +
            '<div style="font:600 15px/1.3 -apple-system,system-ui,sans-serif;color:#636366;margin-top:6px">' + fEsc(upk(name)) + ' · ' + hora + '</div>' +
          '</div>' +
          '<div style="font:600 15px/1.35 -apple-system,system-ui,sans-serif;color:#3A3A3C;margin-top:14px;text-align:center">Dáselo al patio para que lo escriban en el ticket.</div>' +
          '<button id="mz-haul-ok" style="margin-top:18px;width:100%;min-height:56px;border-radius:14px;border:0;background:#1C1C1E;color:#fff;font:800 17px/1 -apple-system,system-ui,sans-serif;cursor:pointer">LISTO</button>'; };
        var okHTML = function () {
          return '<div role="status" style="margin-top:24px;background:#fff;border:3px solid #7A4E1D;border-radius:22px;padding:18px 20px;text-align:center">' +
              '<div style="font:800 15px/1 -apple-system,system-ui,sans-serif;letter-spacing:.08em;color:#7A4E1D">TU PO ES</div>' +
              '<div style="font:900 40px/1.1 ui-monospace,Menlo,Consolas,monospace;color:#1C1C1E;margin-top:8px">' + fEsc(j.po) + '</div>' +
              '<div style="font:700 15px/1.3 -apple-system,system-ui,sans-serif;color:#636366;margin-top:4px">' + fEsc(y.t) + (tj ? ' \u00b7 ' + fEsc(tj.t) : '') + ' \u00b7 ' + hora + '</div>' +
            '</div>' +
            '<h2 id="mz-haul-q" style="margin:26px 0 0;font:800 26px/1.15 -apple-system,system-ui,sans-serif;color:#1C1C1E;text-align:center">\u00bfYa lo anotaron en el ticket?</h2>' +
            '<div style="font:600 15px/1.35 -apple-system,system-ui,sans-serif;color:#3A3A3C;margin-top:10px;text-align:center">No hace falta sacar otro. Si lo necesitas otra vez, est\u00e1 en HAULING \u2192 TU \u00daLTIMO PO.</div>' +
            '<button id="mz-haul-yes" style="margin-top:22px;width:100%;min-height:64px;border-radius:14px;border:0;background:#248A3D;color:#fff;font:900 20px/1 -apple-system,system-ui,sans-serif;cursor:pointer">S\u00cd, YA QUED\u00d3</button>' +
            '<button id="mz-haul-again-po" style="margin-top:10px;width:100%;min-height:52px;border-radius:14px;border:2px solid #C7C7CC;background:#fff;color:#1C1C1E;font:800 16px/1 -apple-system,system-ui,sans-serif;cursor:pointer">NO, VOLVER AL PO</button>';
        };
        var body = document.createElement("div"); body.id = "mz-haul-body";
        var st = mine.querySelector('[role="status"]'); st.parentNode.replaceChild(body, st);
        /* tercera vuelta (13): el PO y la pregunta no cuentan el toque de su primer instante (guard): un doble o triple toque
           en el camión saltaba el PO grande hasta el menú, y un doble toque en LISTO saltaba la pregunta */
        var showPO = function () {
          body.innerHTML = poHTML();
          if (overlay) overlay.mzT0 = Date.now();
          body.querySelector("#mz-haul-ok").onclick = showOK;
          overlay.querySelector("#mz-haul-back").onclick = showOK;
        };
        var showOK = function () {
          if (!still()) return;
          body.innerHTML = okHTML();
          overlay.mzT0 = Date.now();
          body.querySelector("#mz-haul-yes").onclick = function () { haulDone(); back(); };
          body.querySelector("#mz-haul-again-po").onclick = showPO;
          overlay.querySelector("#mz-haul-back").onclick = showPO;
          try { body.querySelector("#mz-haul-q").focus(); } catch (e) { }
        };
        showPO();
      })
      .catch(function (e) {
        var m = (e && e.message) || "";
        if (badPin(m)) return;
        fail(/fetch|network|load|abort|failed/i.test(m) || !m ? "Sin señal. Intenta otra vez: sale el mismo PO, no uno nuevo." : m);
      });
  }

  /* v2.16 · el aviso corto del app (MZhint) vive DENTRO de app.js: desde este archivo window.MZhint no existe, y los tres
     avisos de aquí ("No abrió…") nunca se vieron. Este es el mismo aviso: el mismo elemento (#mz-hint), el mismo estilo
     (.mz-hint, pedidos-ui.css), arriba de la barra de abajo si la hay. Sin pantalla dueña (_scr vacío): el cambio de
     pantalla del app no lo cierra (el chofer regresa a los nombres con el aviso puesto); dura 6 s. */
  function aviso(m) {
    try {
      var e = document.getElementById("mz-hint");
      if (!e) { e = document.createElement("div"); e.id = "mz-hint"; document.body.appendChild(e); }
      e._scr = ""; e.setAttribute("role", "alert");
      var pl = function () {
        var bb = document.documentElement.classList.contains("mz-dialog") ? null : document.querySelector("#root .fixed.bottom-0");
        e.style.bottom = bb ? Math.max(24, window.innerHeight - bb.getBoundingClientRect().top + 12) + "px" : "";
      };
      pl(); setTimeout(pl, 90);
      e.className = "mz-hint on mz-hint-stop"; e.textContent = "";
      var s = document.createElement("span"); s.textContent = m; e.appendChild(s);
      clearTimeout(e._t); e._t = setTimeout(function () { e.className = "mz-hint"; }, 6000);
    } catch (x) { }
  }
function openFuel(name, por) {
    if (panel) return;
    if (!(window.MunizFuel && window.MunizFuel.mount)) { aviso("No abri\u00f3 combustible. Cierra la app y \u00e1brela otra vez."); return; }
    dlg(true);
    panel = document.createElement("div");
    panel.setAttribute("role", "dialog"); panel.setAttribute("aria-modal", "true"); panel.setAttribute("aria-label", "Combustible");
    panel.className = "mzf-scroll";
    panel.style.cssText = "position:fixed;inset:0;z-index:9995;background:#F2F2F7;overflow:hidden;";
    document.body.appendChild(panel);
    document.body.style.overflow = "hidden";
    window.__mzBusy = true;                              // no recargar el app a la mitad de un PO
    hidePills();
    window.__mzFuelPor = por ? upk(por) : "";            // oficina pidiendo a nombre de otra persona
    fuelHandle = window.MunizFuel.mount(panel, { who: name, requestedBy: por || "", onClose: closeFuel });
  }
  function closeFuel() {
    window.__mzFuelPor = "";
    if (fuelHandle) { try { fuelHandle.unmount(); } catch (e) { } fuelHandle = null; }
    if (panel && panel.parentNode) panel.parentNode.removeChild(panel);
    panel = null; document.body.style.overflow = ""; window.__mzBusy = false; if (!overlay && !cam) dlg(false);
    if (overlay) { hidePills(); try { var sub = overlay.querySelector("#mz-fuel-sub"); if (sub) sub.innerHTML = fuelSubHTML(who() || tapped); var cta = overlay.querySelector("#mz-fuel > div:last-child"); if (cta && lastFuelPO(who() || tapped)) cta.textContent = "OTRO PO →"; } catch (e) { } }
    else if (cam) hidePills(); else showPills();
    if (window.__mzFlushReload) window.__mzFlushReload();   // si llegó una versión nueva mientras cargaba, ahora sí
    if (directFuel) { directFuel = false; clearSeen(); appBack(); return; }   // chofer: de regreso a la lista de nombres
    clearSeen(); onStores = false; now(); check();   // de vuelta al menú ¿QUÉ VAS A HACER?, en este mismo cuadro (v2.13)
  }
  /* mientras hay una pantalla nuestra encima (menú, PARA, combustible), el app de abajo no se ve:
     la pantalla que entra se dibuja sobre el fondo liso, no sobre la lista de tiendas */
  function dlg(on) {
    try {
      var H = document.documentElement;
      if (on) {
        if (!document.getElementById("mz-dialog-css")) { var c = document.createElement("style"); c.id = "mz-dialog-css"; c.textContent = "html.mz-dialog #root{visibility:hidden}"; document.head.appendChild(c); }
        H.classList.add("mz-dialog");
      } else if (H.classList.contains("mz-dialog")) {
        H.classList.remove("mz-dialog");
        window.__mzScrAt = Date.now();         // v2.20 (17): el app se ve otra vez; app.js no cuenta sus toques por 450 ms (doble toque)
      }
    } catch (e) { }
  }
  /* la pastilla flotante "MIS PEDIDOS" (pedidos_db.js) no debe verse encima del combustible */
  function hidePills() {
    var direct = document.querySelectorAll('a[href$="bandeja.html#mis"]');
    for (var d = 0; d < direct.length; d++) { if (hiddenPills.indexOf(direct[d]) < 0) { direct[d].setAttribute("data-mz-hidden", direct[d].style.visibility || ""); direct[d].style.visibility = "hidden"; hiddenPills.push(direct[d]); } }
  }
  function showPills() {
    hiddenPills.forEach(function (el) { el.style.visibility = el.getAttribute("data-mz-hidden") || ""; el.removeAttribute("data-mz-hidden"); });
    hiddenPills = [];
  }


  /* ---------- el toque en el nombre: el menú aparece en el mismo cuadro en que el app pasa a la tienda (v2.13, now()) ----------
     Antes salía en el toque mismo, antes que el app: con la CLAVE (oficina) se veía un cuadro y se quitaba. */
  var tapped = "", tappedAt = 0, pend = "";    // pend: el nombre tocado, hasta que tiene su menú (v2.13)
  /* ¿está la pantalla de la CLAVE (oficina) encima? */
  function pinOpen() {
    var els = document.querySelectorAll("div");
    for (var i = 0; i < els.length; i++) { if (els[i].children.length === 0 && /^CLAVE$/.test((els[i].textContent || "").trim())) return true; }
    return false;
  }
  /* un nombre son dos o más palabras de puras letras: "RUBEN CANO". Un dígito del
     teclado, BORRAR, SALIR o MODO PRÁCTICA no son nombres y no abren el menú. */
  var NAME_RE = /^[A-ZÁÉÍÓÚÜÑ]+(?: [A-ZÁÉÍÓÚÜÑ]+)+$/;
  var NOT_NAME = /MIS PEDIDOS|CAMBIAR|PRÁCTICA|PRACTICA|CHOFER|CANCELAR|AGREGAR|QUITAR|BORRAR|SALIR|^EN$|^ES$|^←/;
  document.addEventListener("click", function (ev) {
    if (panel || overlay || cam) return;
    if (!hasText(/Toca tu nombre/i, "h1,h2,h3,div,p")) return;
    if (pinOpen()) return;                                                       // tecleando la clave: no es un nombre
    var b = ev.target && ev.target.closest ? ev.target.closest("button") : null; if (!b) return;
    var txt = (b.textContent || "").replace(/\s+/g, " ").trim().toUpperCase();
    if (!txt || NOT_NAME.test(txt) || txt.length > 40 || !NAME_RE.test(txt)) return;
    if (Date.now() - namesAt < 450) { ev.preventDefault(); ev.stopPropagation(); return; }   // v2.20: la lista apenas salió
    tapped = txt; tappedAt = Date.now();
    pend = txt;     // v2.13: el menú sale cuando el app pone la tienda, en ese mismo cuadro (now()); con la CLAVE, después de ella
  }, true);

  /* ---------- ¿en qué pantalla está el app? ---------- */
  function hasText(re, sel) {                         // v2.20 (8): solo la pantalla del app (#root), nunca lo nuestro encima
    var els = (document.getElementById("root") || document).querySelectorAll(sel);
    for (var i = 0; i < els.length; i++) { if (els[i].children.length === 0 && re.test(els[i].textContent || "")) return true; }
    return false;
  }
  var t;
  function check() {
    clearTimeout(t);
    t = setTimeout(function () {
      if (panel || cam) { hidePills(); return; }                                           // combustible abierto encima: no tocar
      if (hasText(/Toca tu nombre/i, "h1,h2,h3,div,p")) { if (!pinOpen()) pend = ""; clearSeen(); hide(); if (getPara()) setPara(""); return; }   // lista de nombres: se olvida para quién era
      if (pinOpen()) { hide(); return; }                                             // pantalla de la clave: nada encima
      if (hasText(TITLE, "h1,h2,h3,div,span")) { var n = who() || (Date.now() - tappedAt < 2000 ? tapped : ""); if (n && !seen(n)) show(n); }
      else hide();
    }, 60);
  }
  /* v2.13 · la tienda nunca se ve antes del menú. El observador corre después de cada cambio del app y ANTES de que el
     teléfono pinte: cuando la tienda acaba de salir (su h1 dice ¿A QUÉ TIENDA VAS? y en el cambio anterior no lo decía:
     una sola búsqueda, barata en cada cambio) y a esa persona no se le ha enseñado el menú en esta sesión, el menú la
     tapa en ese mismo cuadro: después de tocar el nombre, después de la CLAVE, al abrir el app en la tienda guardada, al
     regresar del carrito guardado. Es la regla de check() (que se queda igual, de red) sin sus 60 ms. Sólo la tienda que
     acaba de salir: la ← del menú quita el menú y toca la ← del app, y por un instante la tienda de abajo sigue ahí; el
     menú no vuelve. El nombre: el tocado (pend) y si no, el guardado; justo después de la CLAVE el guardado todavía es
     el de antes (el app lo guarda después de pintar). */
  var onStores = false, onNames = false, namesAt = 0;
  function now() {
    var h = document.querySelector("#root h1"), st = !!h && TITLE.test(h.textContent || "");
    var nm = !!h && /^MU[ÑN]IZ\.?$/.test((h.textContent || "").trim()); if (nm && !onNames) namesAt = Date.now(); onNames = nm;   // v2.20
    var came = st && !onStores; onStores = st;
    if (!came || overlay || panel || cam) return;                                       // sólo la tienda que acaba de salir
    var n = pend || who();
    if (!n || seen(n) || pinOpen() || hasText(/Toca tu nombre/i, "h1,h2,h3,div,p")) return;
    show(n);
  }
  /* v2.16 · al cargar la página, la marca "visto" de un chofer no vale: la pudo dejar la versión anterior con el combustible
     abierto, o un combustible que no abrió. Se quita aquí, antes de que el app pinte, y now() le abre el combustible en ese cuadro. */
  try { var w0 = who(); if (w0 && isDriver(w0) && seen(w0)) clearSeen(); } catch (e) { }
  new MutationObserver(function () { now(); check(); }).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", check);
  window.addEventListener("hashchange", check);
  check();
})();
