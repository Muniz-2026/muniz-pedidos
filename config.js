/* =====================================================================
   MUÑIZ PEDIDOS - CONFIGURACION
   No se edita directo en GitHub (nada de lapiz). Cada cambio aqui sale
   en una version, igual que el resto del app: rama nueva -> PR ->
   "Push it" -> sw.js sube de version. Sin ese ultimo paso los telefonos
   se quedan con la copia vieja.
   Formato de telefono: 1 + codigo de area + numero, SIN espacios ni
   guiones. Si se deja "" (vacio), el mensaje se abre sin destinatario
   y la persona escoge el contacto.
   ===================================================================== */
window.MUNIZ_CONFIG = {

  /* Telefono de Tito (recibe los pedidos APROBADOS) */
  TITO_PHONE: "15129651933",

  /* =====================================================================
     BASE DE DATOS (Supabase). Con esto el PO de combustible se registra
     EN EL INSTANTE en que se genera, sin textos. Es el corazon del sistema.
     Supabase -> Project Settings -> API:
        URL      = "Project URL"          (https://xxxxxxxx.supabase.co)
        ANON_KEY = "anon public" key       (empieza con eyJ...)
     La anon key es publica a proposito: solo puede INSERTAR registros y leer
     catalogos. Leer el registro completo requiere el login de oficina. */
  SUPABASE: {
    URL:      "https://kchnylxocdniacpfugyf.supabase.co",
    ANON_KEY: "sb_publishable_4z755311D1gF3oLmlQhksw_yn10-mpZ",
  },

  /* ===== USUARIOS DE OFICINA =====
     Solo estas personas ven MODO OFICINA. Su nombre aparece en la lista de
     nombres como cualquier otro, sin nada que llame la atencion; al tocarlo
     pide SU clave. Desde v214 la clave NO esta aqui: vive en la base de datos
     (people.pin, la pone Tito) y la revisa el servidor (office_unlock, parche175).
     Este archivo es publico en GitHub: aqui van solo los nombres. Para agregar
     o quitar gente, edita esta lista; la clave se la pone Tito en la base de datos. */
  OFICINA: {
    "TITO CUETO":     "",
    "CLAUDIA TAMAYO": "",
  },

  /* ===== HAULING (v304, v306) =====
     Quien ve la tarjeta HAULING en el menu: toca un patio, luego el camion, y
     sale un PO H####. El PO lo pide la clave de oficina (create_haul_po).
     PATIOS: id = lo que guarda la base de datos (MARCELOS o PILOTKNOB), t = el
     boton, sub = el nombre. CAMIONES (v306): id = la unidad como en la flota
     (el servidor saca la obra del GPS de ese camion), sub = el chofer.
     RENTADO = un camion de fuera, sin GPS nuestro: la oficina pone la obra.
     v307: "obra", no "trabajo" (un lector literal leia "trabajo" como su chamba). */
  HAULING: {
    PERFILES: ["TITO CUETO"],
    PATIOS: [
      { id: "MARCELOS",  t: "MARCELO'S",  sub: "Marcelo's Sand & Loam" },
      { id: "PILOTKNOB", t: "PILOT KNOB", sub: "Pilot Knob Materials" },
    ],
    CAMIONES: [
      { id: "V-FEC",   t: "V-FEC",          sub: "Francis Echevestre" },
      { id: "V-JCE",   t: "V-JCE",          sub: "Jose de la Cerda" },
      { id: "V-JLI",   t: "V-JLI",          sub: "Jose Antonio Licea" },
      { id: "V-RLO",   t: "V-RLO",          sub: "Rogelio Lopez" },
      { id: "RENTADO", t: "CAMIÓN RENTADO", sub: "No es de Muñiz: la oficina pone la obra" },
    ],
  },

  /* ===== UNA PERSONA, DOS NOMBRES =====
     Si alguien aparece con dos nombres distintos (en la flota, en el rol, en
     las facturas), aqui se dice cual es el mismo. Izquierda: el otro nombre.
     Derecha: el nombre bueno, el que sale en el app. */
  ALIAS: {
    "JOSE GUADALUPE JUAREZ": "LUPE JUAREZ",
  },

  /* ===== PERSONAL QUE NO ES MAYORDOMO =====
     Gente que pide material o combustible pero no es mayordomo: choferes,
     taller, yarda, ayudantes. Aparecen en la MISMA lista de nombres que los
     mayordomos, sin nada que los distinga. Para agregar a alguien, escribe su
     nombre aqui abajo entre comillas y una coma al final.
     NO importa si escribes Gonzales o Gonzalez, Nino o Nino, con o sin acento:
     el app reconoce a la persona igual. Tampoco importa si aqui esta escrito de
     una forma y en FLOTA de otra - se enlazan solos. */
  PERSONAL: [
    "ABRAHAM GONZALEZ",
    "ULISES LARA",
    "ENRIQUE CHAPA",          /* coordinador de operaciones */
    "JULIO MARTINEZ",         /* mayordomo · cubre a Ruben Cano */
    "CRISTIAN ALEXIS SANCHEZ", /* mayordomo · en lugar de Omar Alfredo Hernandez desde el 30 nov (V-OHE) */
    "JOSE DE LA CERDA",       /* choferes de camion (dump truck): ver CHOFERES_CAMION abajo */
    "ROGELIO LOPEZ",
    "FRANCIS ECHEVESTRE",
    "JOSE ANTONIO LICEA",
  ],

  /* ===== GERENTES DE PROYECTO =====
     Su pedido va DIRECTO a la oficina (no pasa por supervisor),
     igual que los supervisores. Aparecen en su propia seccion.
     COMBUSTIBLE: todos traen camioneta de gasolina, asi que el app no les
     pregunta que van a cargar - solo donde, placa y odometro. */
  GERENTES: {
    "HECTOR MANZANARES":  "",
    "SIMON MARTINEZ":     "",
    "MARIO MUNOZ":        "",
    "HUGO CARLINO":       "",
    "EDUARDO VALENZUELA": "",
    "LUIS PEREZ":         "",
  },

  /* =====================================================================
     COMBUSTIBLE  (fuel.html)  -  reglas de Rudy Muniz
     Cada PO de combustible exige: quien, que vehiculo/equipo (placa o
     numero), tipo de combustible (lo fija el registro, no la persona),
     odometro (vehiculo) u horas (maquinaria), OBRA (lugar, no contrato),
     y estacion. Se genera solo, sin supervisor, y queda en el registro.
     ===================================================================== */
  COMBUSTIBLE: {

    /* Estaciones: nombre, abreviatura y color. */
    /* ===== OBRA POR DEFECTO =====
       El app NO le pregunta la obra a nadie: manda la del rol de la semana.
       Si esa persona no trae rol, manda esta. Tiene que estar escrita IGUAL
       que en la lista de OBRAS de abajo, porque el servidor la revisa. */
    OBRA_POR_DEFECTO: "Yarda Muñiz · 7907 S FM 973",

    /* ===== CHOFERES DE CAMION (dump truck) =====
       Solo cargan DIESEL VERDE en su camion, en Tex-Con o Leo's. No piden
       material. Al tocar su nombre el app va DIRECTO a combustible:
       estacion -> placa y odometro -> PO. Sin menu, sin listas, sin escoger.
       El camion se identifica por la PLACA que escriben. Si esa placa esta en
       la tabla vehicles (columna plate de los D-####), el PO cae en esa fila;
       si no, la placa hace su propia unidad CAM-PLACA con su propio odometro.
       Para que caigan en los D-####: pon la placa de cada dump truck en la
       tabla vehicles. El app recuerda la ultima placa de cada chofer. */
    CHOFERES_CAMION: [
      "JOSE DE LA CERDA",
      "ROGELIO LOPEZ",
      "FRANCIS ECHEVESTRE",
      "JOSE ANTONIO LICEA",
    ],

    /* ===== SOLO GASOLINA =====
       Gente que unicamente carga gasolina en SU camioneta. El app no les
       pregunta que van a cargar: estacion -> placa y odometro -> PO.
       Los gerentes de proyecto ya entran aqui solos por su puesto; esta lista
       es para quien no es gerente. Escribe el nombre y una coma. */
    SOLO_GASOLINA: [
      "ENRIQUE CHAPA",
      "TITO CUETO",
      "CLAUDIA TAMAYO",
    ],

    ESTACIONES: {
      LEOS:   { nombre: "Leo's Service Station", corto: "LEO'S",   color: "#F5B800" },
      TEXCON: { nombre: "Tex-Con Oil",           corto: "TEX-CON", color: "#1D4ED8" },
    },

    /* OBRAS = LUGARES (del 6-Week Lookahead 10/16 y el SSPD 10/21, semanas del 19 oct al 23 nov). Nunca el
       numero de contrato. Solo de respaldo sin señal: con señal el app usa la lista de la base de datos. */
    OBRAS: [
      "St Johns Ave","Burnet Rd","Springdale Rd @ Lyons Rd","Mokan Trail","N Lamar Blvd","Balcones Dr",
      "Banister Area","Rutland Ped Islands","Rundberg Rd","Stonelake Area","RBJ Health Center","W Applegate Dr",
      "W 12th St","Navasota St","Rundberg Rd @ Mearns Meadows","North Cross Dr","Cameron Rd",
      "Niels Thompson Dr @ Longhorn Blvd","Mesa Dr","Reicher Hycreek Repair","Duval Rd","Switch Willow Area",
      "Metro Center Dr","Pleasant Valley Ph1","E 12th St @ Chestnut Ave","CAUDI","E-Bikes","Middle Fiskville SUP",
      "Howard Ln @ McCallen","Gonzales Ped Island","Mokan Springdale Crossing","Rutledge Spur SUP",
      "Roundabout Rutland/Parkfield","Violet Crown Trail","EM Franklin",
      "Yarda Muñiz \u00b7 7907 S FM 973"
    ],

    /* Donde esta cada cuadrilla ESTA SEMANA: semana del 19 oct (6-Week Lookahead 10/16 y correo de
       ubicaciones 10/21). Solo de respaldo sin señal: con señal el app usa el rol de la semana de la
       base de datos, que el Command Center carga del 6-Week Lookahead. Ya no hay que cambiarlo cada lunes. */
    OBRA_SEMANA: {
      "ENRIQUE ALVARADO": "St Johns Ave",           "DANIEL ORTEGA": "Burnet Rd",
      "JULIO MARTINEZ": "Springdale Rd @ Lyons Rd", /* cuadrilla 3, cubriendo a Ruben Cano */
      "SERGIO NINO": "Metro Center Dr",
      "ISIDRO SANCHEZ": "N Lamar Blvd",             "GERARDO SANCHEZ": "Balcones Dr",
      "DIEGO VAZQUEZ": "Banister Area",             "FRANCISCO AGUIRRE": "Rundberg Rd",
      "VICTOR SANCHEZ": "RBJ Health Center",        "JULIAN GONZALEZ": "W Applegate Dr",
      "GIOVANNI RODRIGUEZ": "W 12th St",            "CRISTIAN ALEXIS SANCHEZ": "North Cross Dr",
      "ISIDRO GARCIA": "Burnet Rd",                 "RICARDO SANCHEZ": "Burnet Rd",
      "ALVARO AGUIRRE": "Cameron Rd",               "CARLOS DIAZ": "Niels Thompson Dr @ Longhorn Blvd",
      "PEDRO LIMON": "Mesa Dr",                     "FRANCISCO BOCANEGRA": "Duval Rd",
      "JUAN PEREZ": "Pleasant Valley Ph1",          "DAVID MOLINA": "E 12th St @ Chestnut Ave",
      "JOSE ZAMARRIPA": "CAUDI",                    "HERVEY QUINTERO": "E-Bikes",
      "LUPE JUAREZ": "Mokan Trail",                 "IVAN MUNIZ": "Middle Fiskville SUP"
    },

    /* Gente que pide combustible y NO esta en la lista de mayordomos (del registro de POs). */
    USUARIOS_EXTRA: [
      "ABRAHAM GONZALEZ","ULISES LARA","JOSE ANTONIO LICEA","ISIDRO GARCIA","ENRIQUE CHAPA",
      "RAFAEL PEREZ","JOSE DE LA CERDA","JESUS G RODRIGUEZ","FRANCIS ECHEVESTRE","AVISAI JIMENEZ",
      "ROGELIO LOPEZ","ALEJANDRO ESQUIVEL","ANDY HERNANDEZ","MARTIN JUAREZ","JOSE GERARDO GARCIA",
      "MARCELA CASTANEDA","IVAN MUNIZ","FERNANDO ARELLANO","ALEXANDER ROSALES","URIEL SOTO",
      "BRYAN LOPEZ","JULIO MARTINEZ","PABLO REYNAGA"
    ],

    /* FLOTA. El tipo de combustible lo pone ESTE registro, no la persona.
       tipo: CAMIONETA (pide odometro) | MAQUINARIA (pide horas) | TAMBO (no pide lectura) | PIPA (camion de combustible)
       placa: dejarla "" hasta tenerla; mientras, la persona la dicta y queda MARCADO en el registro.
       Regla: mayordomos = camioneta DIESEL. supervisores = camioneta GASOLINA. gerentes = pipa. */
    FLOTA: [
      /* --- mayordomos: camioneta DIESEL --- */
      { id:"V-AAG", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"ALVARO AGUIRRE" },
      { id:"V-FAG", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"FRANCISCO AGUIRRE" },
      { id:"V-EAL", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"ENRIQUE ALVARADO" },
      { id:"V-FBO", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"FRANCISCO BOCANEGRA" },
      { id:"V-RCA", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"RUBEN CANO" },
      { id:"V-JMA", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"JULIO MARTINEZ" },   /* cubriendo a Ruben Cano */
      { id:"V-CDI", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"CARLOS DIAZ" },
      { id:"V-JGO", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"JULIAN GONZALEZ" },
      { id:"V-OHE", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"CRISTIAN ALEXIS SANCHEZ" },
      { id:"V-PLI", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"PEDRO LIMON" },
      { id:"V-DMO", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"DAVID MOLINA" },
      { id:"V-SNI", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"SERGIO NINO" },
      { id:"V-DOR", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"DANIEL ORTEGA" },
      { id:"V-JPE", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"JUAN PEREZ" },
      { id:"V-HQU", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"HERVEY QUINTERO" },
      { id:"V-GRO", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"GIOVANNI RODRIGUEZ" },
      { id:"V-GSA", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"GERARDO SANCHEZ" },
      { id:"V-ISA", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"ISIDRO SANCHEZ" },
      { id:"V-RSA", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"RICARDO SANCHEZ" },
      { id:"V-VSA", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"VICTOR SANCHEZ" },
      { id:"V-DVA", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"DIEGO VAZQUEZ" },
      { id:"V-JZA", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"JOSE ZAMARRIPA" },
      { id:"V-IGA", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"ISIDRO GARCIA" },
      { id:"V-IMU", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"IVAN MUNIZ" },
      /* --- supervisores: camioneta GASOLINA --- */
      { id:"V-MJU", placa:"", desc:"Camioneta gasolina", tipo:"CAMIONETA", comb:"GASOLINA", de:"MIGUEL JUAREZ" },
      { id:"V-THE", placa:"", desc:"Camioneta gasolina", tipo:"CAMIONETA", comb:"GASOLINA", de:"TACHO HERNANDEZ" },
      { id:"V-JLZ", placa:"", desc:"Camioneta gasolina", tipo:"CAMIONETA", comb:"GASOLINA", de:"JOSE LUIS ZAMARRIPA" },
      { id:"V-MGO", placa:"", desc:"Camioneta gasolina", tipo:"CAMIONETA", comb:"GASOLINA", de:"MARTIN GONZALEZ" },
      { id:"V-LJU", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL",   de:"LUPE JUAREZ" },   /* supervisor, pero su camioneta es diésel */
      /* --- gerentes de proyecto: TODOS traen camioneta de GASOLINA --- */
      { id:"P-HMA", placa:"", desc:"Camioneta gasolina", tipo:"CAMIONETA", comb:"GASOLINA", de:"HECTOR MANZANARES" },
      { id:"P-SMA", placa:"", desc:"Camioneta gasolina", tipo:"CAMIONETA", comb:"GASOLINA", de:"SIMON MARTINEZ" },
      { id:"P-MMU", placa:"", desc:"Camioneta gasolina", tipo:"CAMIONETA", comb:"GASOLINA", de:"MARIO MUNOZ" },
      { id:"P-HCA", placa:"", desc:"Camioneta gasolina", tipo:"CAMIONETA", comb:"GASOLINA", de:"HUGO CARLINO" },
      { id:"P-EVA", placa:"", desc:"Camioneta gasolina", tipo:"CAMIONETA", comb:"GASOLINA", de:"EDUARDO VALENZUELA" },
      { id:"P-LPE", placa:"", desc:"Camioneta gasolina", tipo:"CAMIONETA", comb:"GASOLINA", de:"LUIS PEREZ" },
      /* --- choferes y otros (revisar tipo de combustible) --- */
      { id:"V-HSE", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL", de:"HECTOR SEGURA" },
      { id:"V-AGO", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL", de:"ABRAHAM GONZALEZ" },
      { id:"V-ULA", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL", de:"ULISES LARA" },
      { id:"V-ECH", placa:"", desc:"Camioneta gasolina", tipo:"CAMIONETA", comb:"GASOLINA", de:"ENRIQUE CHAPA" },   /* coordinador de operaciones */
      { id:"V-TCU", placa:"", desc:"Camioneta gasolina", tipo:"CAMIONETA", comb:"GASOLINA", de:"TITO CUETO" },       /* oficina */
      { id:"V-CTA", placa:"", desc:"Camioneta gasolina", tipo:"CAMIONETA", comb:"GASOLINA", de:"CLAUDIA TAMAYO" },   /* oficina */
      { id:"V-RPE", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL", de:"RAFAEL PEREZ" },
      { id:"V-JRO", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL", de:"JESUS G RODRIGUEZ" },
      { id:"V-AJI", placa:"", desc:"Camioneta diésel", tipo:"CAMIONETA", comb:"DIESEL", de:"AVISAI JIMENEZ" },
      /* --- camiones (dump trucks): la tabla vehicles los tiene como D-####. Los choferes
             escriben la placa; si la tabla tiene esa placa en la fila D-####, el PO cae ahi. --- */
      /* --- equipo compartido: cualquiera puede escogerlo, pide numero de equipo --- */
      { id:"M-GEN", placa:"", desc:"Maquinaria (bobcat, rodillo, compactador, generador…)", tipo:"MAQUINARIA", comb:"DIESEL",   de:"" },
      { id:"T-DSL", placa:"", desc:"Tambo / tanque de DIÉSEL",   tipo:"TAMBO", comb:"DIESEL",   de:"" },
      { id:"T-GAS", placa:"", desc:"Tambo / tanque de GASOLINA", tipo:"TAMBO", comb:"GASOLINA", de:"" },
    ],

    /* Aviso en el momento: el mismo vehiculo cargo hace menos de estas horas. Las demas alertas las calcula la base de datos. */
    ALERTAS: { HORAS_MIN_ENTRE_CARGAS: 6 },
  },

  /* ===== CAMION (los camiones grandes, v283) =====
     PRACTICA: el nombre que ve la pantalla del chofer con un camion de mentira (nada es real). No va en PERSONAL:
     pedidos_menu.js (v2.15) lo pone en la lista de nombres, y con un pedidos_menu.js viejo no sale. */
  CAMION: { PRACTICA: ["SANTIAGO NUNEZ"] },

  /* (compatibilidad con la version anterior - ya no se usa; la clave vive en la base de datos desde v214) */
  MASTER_USER: "TITO CUETO",
  OFFICE_PIN:  "",

  /* Mayordomos que ven el catalogo BILINGUE (español + inglés) automaticamente.
     Cualquiera puede prenderlo con el boton "EN" en la franja de la tienda. */
  BILINGUES: ["PEDRO LIMON"],

  /* Telefonos de los 5 supervisores (reciben pedidos para APROBAR) */
  SUPERVISORES: {
    "MIGUEL JUAREZ":       "15128004698",
    "TACHO HERNANDEZ":     "15129687598",
    "JOSE LUIS ZAMARRIPA": "15125178361",
    "MARTIN GONZALEZ":     "15124366311",
    "LUPE JUAREZ":         "15124662909"
  },

  /* Quien aprueba a quien - del 6-Week Lookahead 10/16/2026 */
  ASIGNACIONES: {
    "ALVARO AGUIRRE":        "TACHO HERNANDEZ",
    "FRANCISCO AGUIRRE":     "TACHO HERNANDEZ",
    "ENRIQUE ALVARADO":      "MIGUEL JUAREZ",
    "FRANCISCO BOCANEGRA":   "MARTIN GONZALEZ",
    "RUBEN CANO":            "LUPE JUAREZ",
    "JULIO MARTINEZ":        "LUPE JUAREZ",       /* cubriendo a Ruben Cano */
    "CARLOS DIAZ":           "MIGUEL JUAREZ",
    "JULIAN GONZALEZ":       "JOSE LUIS ZAMARRIPA",
    "CRISTIAN ALEXIS SANCHEZ":"JOSE LUIS ZAMARRIPA",   /* en lugar de Omar Alfredo Hernandez desde el 30 nov */
    "PEDRO LIMON":           "MIGUEL JUAREZ",
    "DAVID MOLINA":          "JOSE LUIS ZAMARRIPA",
    "SERGIO NINO":           "MIGUEL JUAREZ",
    "DANIEL ORTEGA":         "TACHO HERNANDEZ",
    "JUAN PEREZ":            "MARTIN GONZALEZ",
    "HERVEY QUINTERO":       "MARTIN GONZALEZ",
    "GIOVANNI RODRIGUEZ":    "TACHO HERNANDEZ",
    "GERARDO SANCHEZ":       "MIGUEL JUAREZ",
    "ISIDRO SANCHEZ":        "JOSE LUIS ZAMARRIPA",
    "RICARDO SANCHEZ":       "TACHO HERNANDEZ",
    "VICTOR SANCHEZ":        "JOSE LUIS ZAMARRIPA",
    "DIEGO VAZQUEZ":         "MARTIN GONZALEZ",
    "JOSE ZAMARRIPA":        "MARTIN GONZALEZ",
    "IVAN MUNIZ":            "MARTIN GONZALEZ"
  },

  /* OPCIONAL: telefonos de mayordomos (para avisos de RECHAZO directos) */
  /* ===== CHOFERES (recogen material para un mayordomo) =====
     El pedido se sigue registrando al MAYORDOMO; el chofer solo lo recoge.
     Desde v211 el boton "SOY CHOFER" ya no esta en la pantalla de inicio (nadie lo uso);
     esta lista solo sale en la pantalla del PO de la oficina: "¿Quién lo recoge?". */
  CHOFERES: {
    /* Hector Segura se fue en dic 2026 (parche250) */
  },

  /* Telefonos de los mayordomos (para avisarles aprobado / no autorizado) */
  MAYORDOMOS: {}
};
