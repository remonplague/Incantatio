/* =====================================================================
   INCANTATIO · motore della skin (v5, "Inchiostro")
   Gran Bretagna magica, 1986. Bianco e nero: Nox (inchiostro su nero)
   e Lumos (inchiostro su carta). Tutto il forum come una gazzetta
   magica: fotografie che si muovono, testate gotiche, filetti tipografici.
   ===================================================================== */
(function () {
  "use strict";
  var d = document, H = d.documentElement;
  if (window.INC && window.INC.ready) return;
  var I = (window.INC = window.INC || {});
  /* il compendio (inc-data.js) arriva solo quando serve */
  var DATA_SRC = (function () { var s = d.currentScript && d.currentScript.src; return s ? s.replace(/inc(\.min)?\.js(\?.*)?$/, "inc-data$1.js") : ""; })();
  var DATA_P = null;
  function needData() {
    if (window.INC_DATA && window.INC_DATA.incantesimi) return Promise.resolve(window.INC_DATA);
    if (DATA_P) return DATA_P;
    DATA_P = new Promise(function (res) {
      if (!DATA_SRC) return res(window.INC_DATA || {});
      var s = d.createElement("script");
      s.src = DATA_SRC;
      s.onload = function () { res(window.INC_DATA || {}); };
      s.onerror = function () { DATA_P = null; res(window.INC_DATA || {}); };
      d.head.appendChild(s);
    });
    return DATA_P;
  }
  function idle(fn, wait) {
    setTimeout(function () { (window.requestIdleCallback || function (f) { return setTimeout(f, 1); })(fn, { timeout: 4000 }); }, wait || 0);
  }

  /* ---------- configurazione ---------- */
  var S = {
    bacheca: "65116940", manuale: "65123332", schedario: "65123333", approvate: "65123334",
    cimitero: "65123335", png: "65123336", cercasi: "65123337", platonici: "65116941",
    romantici: "65123515", famiglia: "65123516", nemici: "65123517", alleanze: "65116942",
    chiacchiere: "65123355", giochi: "65123356", concluse: "65123357"
  };
  var PH = function (id, w) {
    return "https://images.unsplash.com/photo-" + id + "?w=" + (w || 1400) + "&q=60&auto=format&fit=crop";
  };
  /* luoghi di gioco: id -> [area, foto, riga] */
  var PLACES = {
    "65123338": ["hogwarts", "1660991001601-6d89b1ec3bf2", "Sette piani, centoquarantadue scalinate e ritratti che non tacciono mai."],
    "65123518": ["hogwarts", "1648234056158-6f3304f2115a", "Il soffitto incantato, le quattro tavolate, la colazione con i gufi."],
    "65123519": ["hogwarts", "1680552606273-d427f312a32e", "Lezioni, punizioni e passaggi segreti dietro gli arazzi."],
    "65123520": ["hogwarts", "1759732419233-5b84c4cb5a9c", "Madama Pince sorveglia. Il Reparto Proibito aspetta."],
    "65123521": ["hogwarts", "1653139463407-fb2dc2bf45b3", "La Torre di Astronomia, la Guferia, le segrete e le cucine."],
    "65123522": ["hogwarts", "1758654859923-339c0f2f925e", "L’infermeria, gli uffici dei professori e lo studio del Preside."],
    "65123339": ["hogwarts", "1603039531759-1a1bbe4f9f94", "Parole d’ordine, camini accesi e baldacchini."],
    "65123523": ["hogwarts", "1521022969448-49639904ed7b", "Dietro la Signora Grassa: poltrone sfondate e un fuoco che non si spegne."],
    "65123524": ["hogwarts", "1604957193324-4779143b847e", "Vicino alle cucine, tra botti di legno e piante rampicanti."],
    "65123525": ["hogwarts", "1531988042231-d39a9cc12a9a", "Un indovinello al posto della parola d’ordine."],
    "65123526": ["hogwarts", "1640085461451-e3dc47415dd1", "Sotto il Lago Nero: luce d’acqua e silenzio."],
    "65123340": ["hogwarts", "1612252385118-94cb48e879dd", "Dal pontile si vedono le luci del castello riflesse nell’acqua nera."],
    "65123527": ["hogwarts", "1728767590561-34a7545e1d1a", "Tribune di legno, anelli alti cinquanta piedi, allenamenti all’alba."],
    "65123528": ["hogwarts", "1672327459225-a86947be9ba5", "Mandragole, Tentacula Velenosa e terra sotto le unghie."],
    "65123529": ["hogwarts", "1790163088045-44719e14dcac", "Tè forte, biscotti duri e qualche uovo che non dovrebbe esserci."],
    "65123341": ["hogwarts", "1641667838410-b257ca266e38", "Proibita per un motivo, e quel motivo ti sta guardando."],
    "65123342": ["hogwarts", "1734942416345-ed84ae363c5e", "L’unico villaggio interamente magico della Gran Bretagna."],
    "65123530": ["hogwarts", "1558210598-89ba75b1724e", "Burrobirra calda, vetri appannati e Madama Rosmerta al bancone."],
    "65123531": ["hogwarts", "1774645270634-8b45b3aa3ca8", "Un locale buio dove nessuno fa domande."],
    "65123532": ["hogwarts", "1548465557-b33c4e98cbe9", "Mielandia, Zonko, Scrivenshaft e l’ufficio postale."],
    "65123533": ["hogwarts", "1603460156637-2e50048441d1", "La casa più infestata di Gran Bretagna, dicono."],
    "65123343": ["londra", "1588099631365-aacc6480737b", "Il pub che i Babbani non vedono, anche quando ci passano davanti."],
    "65123344": ["londra", "1590929034342-fd0eb9c97fdd", "Tre mattoni in su, due di lato: e la strada si apre."],
    "65123534": ["londra", "1582139329536-e7284fece509", "Folletti, carrelli e camere blindate sotto Londra."],
    "65123535": ["londra", "1719193939347-c99a10f07502", "Olivander, Madama McClan, il Ghirigoro, il Serraglio Stregato."],
    "65123345": ["londra", "1710078379105-c1383855c61e", "Qui le domande costano care, e le risposte di più."],
    "65123346": ["londra", "1563219125-1db796e20ff2", "Dieci livelli sotto Whitehall. Si prega di dichiarare la bacchetta."],
    "65123536": ["londra", "1714686513923-15494ae02180", "La Fontana dei Magici Fratelli e i camini dei funzionari."],
    "65123537": ["londra", "1573575536645-051d14056400", "Auror, Wizengamot e Ufficio per l’Uso Improprio della Magia."],
    "65123538": ["londra", "1511406361295-0a1ff814c0ce", "Gli Indicibili non parlano del loro lavoro. Nemmeno a cena."],
    "65123347": ["londra", "1759731748641-d19f9528d126", "Si entra da una vetrina chiusa per restauro. Si esce, di solito, guariti."],
    "65123539": ["britannia", "1720551551834-aeef0718bc75", "King’s Cross, il muro tra il nove e il dieci, l’Espresso per Hogwarts."],
    "65123348": ["britannia", "1670620800615-4225fe6ecb75", "Case storte, gnomi nell’orto e vicini che sanno tutto."],
    "65123540": ["britannia", "1578301996581-bf7caec556c0", "Villette babbane, cottage e manieri di famiglia."],
    "65123349": ["britannia", "1527675504868-9b014a3dacb6", "Lande, laghi e castelli in rovina: lo spazio che i Babbani non guardano mai."],
    "65123350": ["britannia", "1622925674184-4763fb11c8de", "Il mare sbatte, il freddo entra nelle ossa, e qualcuno ricorda tutto."],
    "65123351": ["babbano", "1619543204815-b3c2457e258f", "Walkman nelle orecchie, mantello nella borsa: è il 1986."],
    "65123352": ["babbano", "1775676143387-4c20f39c0f3c", "Moli, periferie e città di mattoni rossi."],
    "65123353": ["estero", "1600623471616-8c1966c91ff6", "Beauxbatons, Durmstrang e i salotti magici del continente."],
    "65123354": ["estero", "1779293109173-a5c9a0f71273", "Ilvermorny, Uagadou, Mahoutokoro: il mondo è grande."]
  };
  var AREAS = {
    hogwarts: { n: "Hogwarts", s: "Scuola di Magia e Stregoneria", cat: "c65123338", img: "1660991001601-6d89b1ec3bf2", num: "I" },
    londra: { n: "Londra magica", s: "Diagon Alley, il Ministero, San Mungo", cat: "c65123343", img: "1590929034342-fd0eb9c97fdd", num: "II" },
    britannia: { n: "Gran Bretagna", s: "Villaggi, brughiere, il treno e Azkaban", cat: "c65123539", img: "1527675504868-9b014a3dacb6", num: "III" },
    babbano: { n: "Il mondo babbano", s: "Dove la magia passa inosservata", cat: "c65123351", img: "1619543204815-b3c2457e258f", num: "IV" },
    estero: { n: "Oltre la Manica", s: "Le scuole e i ministeri del mondo", cat: "c65123353", img: "1600623471616-8c1966c91ff6", num: "V" }
  };
  /* sezioni fuori dal gioco: foto e riga */
  var OFF = {
    "65116940": ["1543549790-8b5f4a028cfb", "Annunci, eventi, assenze. E chi arriva si presenta."],
    "65123332": ["1521920592574-49e0b121c964", "Regole, storia e magia: da leggere prima del primo incantesimo."],
    "65123333": ["1544383835-bda2bc66a55d", "Ogni strega e ogni mago, schedati in ordine."],
    "65123334": ["1641477176034-1a3e10c343a8", "Il sigillo è di cera, l’approvazione è per sempre."],
    "65123335": ["1601922046210-41e129a3e64a", "Le schede restano. I ritratti tacciono."],
    "65123336": ["1615400014497-55726234cccb", "Professori, funzionari, comparse: le voci dello staff."],
    "65123337": ["1447069387593-a5de0862481e", "Piccoli annunci, grandi legami."],
    "65123355": ["1594631252845-29fc4cc8cde9", "Due chiacchiere davanti al fuoco, fuori dal personaggio."],
    "65123356": ["1596507457972-0ab33221e1cf", "Contest, giochi e sfide tra giocatori."],
    "65116942": ["1609587415882-97552f39c6c2", "Ogni porta ha la sua chiave."],
    "65123357": ["1535905557558-afc4877a26fc", "Le giocate finite, rilegate e messe in biblioteca."]
  };
  var SHEETS = {}; SHEETS[S.approvate] = "approvata"; SHEETS[S.png] = "png"; SHEETS[S.cimitero] = "cimitero"; SHEETS[S.schedario] = "revisione";
  var CERCASI = [S.cercasi, S.platonici, S.romantici, S.famiglia, S.nemici];
  var HOUSES = {
    grifondoro: { n: "Grifondoro", m: "Leone", v: "Coraggio", g: "Rubini" },
    tassorosso: { n: "Tassorosso", m: "Tasso", v: "Lealtà", g: "Diamanti gialli" },
    corvonero: { n: "Corvonero", m: "Aquila", v: "Ingegno", g: "Zaffiri" },
    serpeverde: { n: "Serpeverde", m: "Serpente", v: "Ambizione", g: "Smeraldi" },
    beauxbatons: { n: "Beauxbatons", m: "Bacchette incrociate", v: "Grazia" },
    durmstrang: { n: "Durmstrang", m: "Aquila bicipite", v: "Disciplina" },
    ilvermorny: { n: "Ilvermorny", m: "Nodo gordiano", v: "Unione" }
  };
  I.S = S; I.PH = PH; I.PLACES = PLACES; I.AREAS = AREAS; I.OFF = OFF; I.SHEETS = SHEETS; I.CERCASI = CERCASI; I.HOUSES = HOUSES;
  I.YEARS = 40; /* anni tra la data reale e quella di gioco */
  I.PGMAX = 6;

  /* ---------- utilita' ---------- */
  function q(s, r) { return (r || d).querySelector(s); }
  function qa(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function el(tag, cls, html) {
    var e = d.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function txt(e) { return e ? (e.textContent || "").replace(/\s+/g, " ").trim() : ""; }
  var MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
  function fold(s) { return String(s || "").toLowerCase().normalize("NFD").replace(MARKS, "").trim(); }
  function slug(s) { return fold(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function ls(k, v) {
    try {
      if (arguments.length < 2) return JSON.parse(localStorage.getItem("inc:" + k) || "null");
      if (v == null) localStorage.removeItem("inc:" + k);
      else localStorage.setItem("inc:" + k, JSON.stringify(v));
    } catch (e) { return null; }
  }
  function ss(k, v) {
    try {
      if (arguments.length < 2) return JSON.parse(sessionStorage.getItem("inc:" + k) || "null");
      if (v == null) sessionStorage.removeItem("inc:" + k);
      else sessionStorage.setItem("inc:" + k, JSON.stringify(v));
    } catch (e) { return null; }
  }
  function param(k, url) {
    var m = String(url || location.search).match(new RegExp("[?&]" + k + "=([^&#]*)", "i"));
    return m ? decodeURIComponent(m[1]) : "";
  }
  function safe(fn, name) {
    try { fn(); } catch (e) { if (window.console) console.warn("[Incantatio] " + (name || "") + ":", e); }
  }
  function api(u) {
    return fetch(u + (u.indexOf("?") > -1 ? "&" : "?") + "cookie=1", { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error("api " + r.status);
      return r.json();
    });
  }
  function getDoc(u) {
    return fetch(u, { credentials: "same-origin" }).then(function (r) { return r.arrayBuffer(); }).then(function (b) {
      var t = new TextDecoder("windows-1252").decode(b);
      return new DOMParser().parseFromString(t, "text/html");
    });
  }
  function unHtml(h) {
    var s = String(h || "")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<a [^>]*href="([^"]+)"[^>]*>[\s\S]*?<\/a>/gi, function (m, u) { return u.replace(/&amp;/g, "&"); })
      .replace(/<img [^>]*src="([^"]+)"[^>]*>/gi, " $1 ")
      .replace(/<\/(p|div|li)>/gi, "\n")
      .replace(/<[^>]+>/g, "");
    var t = d.createElement("textarea");
    t.innerHTML = s;
    return t.value;
  }
  function ago(ms) {
    var s = Math.max(0, (Date.now() - ms) / 1000);
    if (s < 60) return "adesso";
    if (s < 3600) return Math.floor(s / 60) + " min fa";
    if (s < 86400) return Math.floor(s / 3600) + " h fa";
    var g = Math.floor(s / 86400);
    return g === 1 ? "ieri" : g + " giorni fa";
  }
  function parseWhen(str) {
    var low = String(str || "").toLowerCase(), now = new Date(), day = null;
    var tm = low.match(/(\d{1,2}):(\d{2})/), dm = low.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
    if (/oggi|today/.test(low)) day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    else if (/ieri|yesterday/.test(low)) day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    else if (dm) day = new Date(+dm[3] < 100 ? 2000 + +dm[3] : +dm[3], +dm[2] - 1, +dm[1]);
    if (!day) return 0;
    if (tm) day.setHours(+tm[1], +tm[2]);
    return day.getTime();
  }
  function myId() {
    var a = q(".menuwrap .left > li:first-child > a[class*=user]") || q(".menuwrap a[class^=user]");
    var m = a ? a.className.match(/user(\d+)/) : null;
    return m ? m[1] : "";
  }
  function isStaff() { return /(^|\s)(admin|g1|g2)(\s|$)/.test(d.body.className); }
  function fid() {
    var m = d.body.className.match(/(?:^|\s)f(\d{6,})/);
    return m ? m[1] : param("f");
  }
  function tid() {
    var m = d.body.className.match(/(?:^|\s)t(\d{6,})/);
    return m ? m[1] : param("t");
  }
  function isGame(f) { return !!PLACES[String(f || "")]; }
  function areaOf(f) { var p = PLACES[String(f || "")]; return p ? p[0] : ""; }
  function houseKey(v) {
    var k = fold(v).split(/[\s,(]/)[0];
    return HOUSES[k] ? k : "";
  }
  function roman(n) {
    var r = "", v = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
    v.forEach(function (p) { while (n >= p[0]) { r += p[1]; n -= p[0]; } });
    return r;
  }

  /* data di gioco */
  var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  var GIORNI = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];
  function icDate() {
    var n = new Date(), y = n.getFullYear() - I.YEARS;
    var t = new Date(y, n.getMonth(), n.getDate());
    return { d: t, day: GIORNI[t.getDay()], n: t.getDate(), m: MESI[t.getMonth()], y: y };
  }
  function term(t) {
    var m = t.getMonth(), dd = t.getDate();
    if (m === 8 && dd < 1) return "Vacanze estive";
    if (m >= 8 && (m < 11 || (m === 11 && dd < 20))) return "Trimestre d’autunno";
    if ((m === 11 && dd >= 20) || (m === 0 && dd < 6)) return "Vacanze di Natale";
    if (m < 3 || (m === 3 && dd < 5)) return "Trimestre di primavera";
    if (m === 3 && dd < 20) return "Vacanze di Pasqua";
    if (m < 6 || (m === 6 && dd < 1)) return "Trimestre d’estate";
    return "Vacanze estive";
  }
  function schoolYear(t) {
    var y = t.getFullYear();
    return t.getMonth() >= 8 ? y + "–" + String(y + 1).slice(2) : y - 1 + "–" + String(y).slice(2);
  }
  function moon(t) {
    var ref = Date.UTC(2000, 0, 6, 18, 14), len = 29.530588853;
    var age = (((t.getTime() - ref) / 864e5) % len + len) % len;
    var names = ["Luna nuova", "Luna crescente", "Primo quarto", "Gibbosa crescente", "Luna piena", "Gibbosa calante", "Ultimo quarto", "Luna calante"];
    var i = Math.floor((age / len) * 8 + 0.5) % 8;
    var toFull = ((14.765 - age) % len + len) % len;
    return { age: age, frac: age / len, name: names[i], full: Math.round(toFull) };
  }
  function moonSvg(fr, size) {
    var r = 10, s = size || 22, k = Math.cos(fr * 2 * Math.PI), wax = fr < 0.5;
    var rx = Math.abs(k) * r, sweep1 = wax ? 1 : 0, sweep2 = (k > 0) === wax ? 0 : 1;
    if (fr < 0.03 || fr > 0.97) return '<svg class="inc-moon" viewBox="-12 -12 24 24" width="' + s + '" height="' + s + '"><circle r="10" class="mo-dark"/></svg>';
    return '<svg class="inc-moon" viewBox="-12 -12 24 24" width="' + s + '" height="' + s + '"><circle r="10" class="mo-dark"/><path class="mo-lit" d="M0,-10 A10,10 0 0 ' + sweep1 + ' 0,10 A' + rx + ",10 0 0 " + sweep2 + ' 0,-10Z"/></svg>';
  }

  /* icone (tratto sottile, monocromo) */
  var ICO = {
    owl: '<path d="M6 9c0-3 2.5-5 6-5s6 2 6 5v5c0 4-3 6-6 6s-6-2-6-6z"/><circle cx="9.5" cy="10" r="1.6"/><circle cx="14.5" cy="10" r="1.6"/><path d="M11 13l1 1.2 1-1.2M6 6l2 2M18 6l-2 2"/>',
    fire: '<path d="M12 21c-4 0-6.5-2.6-6.5-6 0-3.5 3-5.5 3.5-9 2 1.5 3 3.5 3 5.5 1-1 1.6-2.4 1.6-3.8 2.6 2 4.4 4.6 4.4 7.3 0 3.4-2.5 6-6 6z"/><path d="M12 21c-1.6 0-2.8-1.2-2.8-2.8 0-1.8 1.6-2.7 2.8-4.4 1.2 1.7 2.8 2.6 2.8 4.4 0 1.6-1.2 2.8-2.8 2.8z"/>',
    quill: '<path d="M20 4C12 5 7 10 5 19"/><path d="M20 4c-1 5-4 9-9 10M8 15l-3-1"/>',
    book: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1z"/><path d="M12 6v14"/>',
    scroll: '<path d="M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7"/><path d="M7 4a2 2 0 0 0-2 2v1h2M7 20a2 2 0 0 1-2-2v-1h2M9 9h7M9 12h7M9 15h5"/>',
    seal: '<circle cx="12" cy="10" r="5.5"/><path d="M9 15l-2 6 5-2.5 5 2.5-2-6"/>',
    wand: '<path d="M4 20L16 8"/><path d="M18 3v3M16.5 4.5h3M21 8h-2M15 2l.5 1.5"/>',
    star: '<path d="M12 3l2.2 6.2L20 12l-5.8 2.8L12 21l-2.2-6.2L4 12l5.8-2.8z"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
    map: '<path d="M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2z"/><path d="M9 4v14M15 6v14"/>',
    key: '<circle cx="8" cy="12" r="3.5"/><path d="M11.5 12H21M18 12v3M15 12v2"/>',
    cauldron: '<path d="M5 10h14l-1 6c-.5 2.5-3 4-6 4s-5.5-1.5-6-4z"/><path d="M4 10h16M8 7c0-1.5 1-2 2-2M13 6c0-1.5 1-2 2-2M7 20l-1 1.5M17 20l1 1.5"/>',
    leaf: '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19l7-7"/>',
    paw: '<circle cx="7" cy="10" r="1.8"/><circle cx="10.5" cy="6.5" r="1.8"/><circle cx="14.5" cy="6.5" r="1.8"/><circle cx="18" cy="10" r="1.8"/><path d="M12.5 11c-3 0-5.5 3.5-5.5 6 0 1.5 1.2 2.5 2.6 2.2l2.9-.7 2.9.7c1.4.3 2.6-.7 2.6-2.2 0-2.5-2.5-6-5.5-6z"/>',
    coin: '<ellipse cx="12" cy="12" rx="8" ry="8"/><ellipse cx="12" cy="12" rx="5" ry="5"/><path d="M12 9.5v5"/>',
    mask: '<path d="M4 7c3 0 5-1 8-3 3 2 5 3 8 3 0 7-3 12-8 13C7 19 4 14 4 7z"/><path d="M8.5 11.5h2M13.5 11.5h2M9.5 15.5c1.5 1 3.5 1 5 0"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    tree: '<path d="M12 21v-6M12 15l-4 2M12 13l4 2"/><path d="M12 3c-3 0-5 2.5-5 5.5S9 14 12 14s5-2.5 5-5.5S15 3 12 3z"/>',
    sword: '<path d="M14.5 3.5L20 3l-.5 5.5L9 19l-4-4z"/><path d="M7 13l4 4M5 17l-2 2 2 2 2-2"/>',
    friend: '<circle cx="8.5" cy="8" r="3"/><circle cx="16" cy="9" r="2.5"/><path d="M3 19c.5-3.5 3-5.5 5.5-5.5S13.5 15.5 14 19M13 15c1-1 2-1.5 3-1.5 2.5 0 4.5 2 5 5"/>',
    moon: '<path d="M19 15.5A8 8 0 0 1 8.5 5a8 8 0 1 0 10.5 10.5z"/>',
    sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
    door: '<path d="M6 21V4h12v17M4 21h16"/><circle cx="14.5" cy="12.5" r=".9"/>',
    hourglass: '<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5c0 3 1.5 4.5 3.5 4.8M16 6h3c0 3-1.5 4.5-3.5 4.8M12 13v4M8.5 20h7M10 17h4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chev: '<path d="M6 9l6 6 6-6"/>',
    pin: '<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-4 3.2-6 6-6s5.4 2 6 6"/><path d="M16 4.6a3.2 3.2 0 0 1 0 6.3M18 14.3c1.8.8 3 2.7 3.4 5.7"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    skull: '<path d="M5 11a7 7 0 1 1 14 0c0 2.5-1 4-2.5 5v3h-9v-3C6 15 5 13.5 5 11z"/><circle cx="9.3" cy="11.5" r="1.5"/><circle cx="14.7" cy="11.5" r="1.5"/><path d="M11 19v-2M13 19v-2"/>',
    crown: '<path d="M4 8l4 4 4-7 4 7 4-4-2 11H6z"/>'
  };
  function ico(n, s, cls) {
    return '<svg class="inc-ico' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" width="' + (s || 18) + '" height="' + (s || 18) + '" aria-hidden="true">' + (ICO[n] || ICO.star) + "</svg>";
  }

  /* fotografie magiche: si muovono piano, sempre in bianco e nero */
  function photo(src, cls, alt, extra) {
    if (!src) return "";
    var big = /inc-(sh|th|front)-ph/.test(cls || ""), url = /^\d{9,}-/.test(src) ? PH(src, big ? 1600 : /portrait|mood/.test(cls || "") ? 600 : 900) : src;
    return '<figure class="inc-photo' + (cls ? " " + cls : "") + '"' + (extra || "") + '><img src="' + esc(url) + '" alt="' + esc(alt || "") + '" loading="' + (big ? "eager" : "lazy") + '" decoding="async" referrerpolicy="no-referrer"><i class="inc-grain" aria-hidden="true"></i></figure>';
  }

  I.u = { needData: needData, idle: idle, q: q, qa: qa, esc: esc, el: el, txt: txt, fold: fold, slug: slug, ls: ls, ss: ss, param: param, safe: safe, api: api, getDoc: getDoc, unHtml: unHtml, ago: ago, parseWhen: parseWhen, myId: myId, isStaff: isStaff, fid: fid, tid: tid, isGame: isGame, areaOf: areaOf, houseKey: houseKey, roman: roman, icDate: icDate, term: term, schoolYear: schoolYear, moon: moon, moonSvg: moonSvg, ico: ico, photo: photo };

  /* ---------- BBCode sicuro (ForumFree a volte lascia i tag crudi) ---------- */
  function bb(s) {
    var h = esc(s);
    var url = function (u) { return /^https?:\/\//i.test(u) ? u : "#"; };
    for (var i = 0; i < 3; i++) {
      h = h
        .replace(/\[(b|i|u|s)\]([\s\S]*?)\[\/\1\]/gi, function (m, t, x) { return "<" + (t.toLowerCase() === "s" ? "del" : t.toLowerCase()) + ">" + x + "</" + (t.toLowerCase() === "s" ? "del" : t.toLowerCase()) + ">"; })
        .replace(/\[(center|right|justify)\]([\s\S]*?)\[\/\1\]/gi, '<div style="text-align:$1">$2</div>')
        .replace(/\[color=([#a-z0-9]{1,20})\]([\s\S]*?)\[\/color\]/gi, "$2")
        .replace(/\[size=(\d)\]([\s\S]*?)\[\/size\]/gi, '<span class="inc-sz$1">$2</span>')
        .replace(/\[url=([^\]\s]+)\]([\s\S]*?)\[\/url\]/gi, function (m, u, x) { return '<a href="' + url(u) + '" target="_blank" rel="noopener">' + x + "</a>"; })
        .replace(/\[url\]([^\[\s]+)\[\/url\]/gi, function (m, u) { return '<a href="' + url(u) + '" target="_blank" rel="noopener">' + u + "</a>"; })
        .replace(/\[img\]([^\[\s]+)\[\/img\]/gi, function (m, u) { return '<img src="' + url(u) + '" alt="" loading="lazy">'; })
        .replace(/\[quote\]([\s\S]*?)\[\/quote\]/gi, "<blockquote>$1</blockquote>");
    }
    return h.replace(/\n/g, "<br>");
  }
  /* rende i tag BBCode rimasti crudi dentro un nodo gia' in pagina */
  function bbNode(root) {
    if (!root || !/\[(b|i|u|s|center|right|justify|color|size|url|img|quote)[\]=]/i.test(root.textContent || "")) return;
    var walker = d.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [], n;
    while ((n = walker.nextNode())) if (/\[\/?(b|i|u|s|center|right|justify|color|size|url|img|quote)[\]=]/i.test(n.nodeValue)) list.push(n);
    list.forEach(function (t) {
      var span = el("span", "", bb(t.nodeValue).replace(/<br>/g, "\n"));
      t.parentNode.replaceChild(span, t);
    });
    /* tag aperti e chiusi in nodi diversi: ultima passata sull'HTML */
    if (/\[\/?(b|i|u|center)\]/i.test(root.innerHTML)) {
      root.innerHTML = root.innerHTML
        .replace(/\[(b|i|u)\]/gi, "<$1>").replace(/\[\/(b|i|u)\]/gi, "</$1>")
        .replace(/\[center\]/gi, '<div style="text-align:center">').replace(/\[\/center\]/gi, "</div>");
    }
  }

  /* ---------- la scheda: "Campo: valore" e [b]Sezione[/b] ---------- */
  var FIELDS = {
    nome: "nome", "nome completo": "nome", ritratto: "ritratto", immagine: "ritratto", avatar: "ritratto",
    soprannome: "alias", alias: "alias", casa: "casa", scuola: "casa", ruolo: "ruolo", anno: "anno", "anno scolastico": "anno",
    occupazione: "occupazione", lavoro: "occupazione", professione: "occupazione", sangue: "sangue", "stato di sangue": "sangue",
    eta: "eta", "data di nascita": "nascita", nascita: "nascita", residenza: "residenza", "vive a": "residenza",
    stile: "stile", "stile di lancio": "stile", "scuola di magia": "scuolam", background: "background",
    livello: "livello", pf: "pf", "punti ferita": "pf", ca: "ca", "classe armatura": "ca",
    forza: "forza", destrezza: "destrezza", costituzione: "costituzione", intelligenza: "intelligenza", saggezza: "saggezza", carisma: "carisma",
    competenze: "competenze", talenti: "talenti", doni: "doni", "dono raro": "doni", razza: "razza", eredita: "razza",
    bacchetta: "bacchetta", patronus: "patronus", molliccio: "molliccio", amortentia: "amortentia", corruzione: "corruzione",
    citazione: "citazione", motto: "citazione", volto: "volto", prestavolto: "volto", "interpretato da": "player", giocatore: "player",
    moodboard: "moodboard", galleria: "moodboard", immagini: "moodboard", inventario: "inventario", borsellino: "borsellino", denaro: "borsellino",
    stato: "stato", morte: "morte", "data di morte": "morte", animale: "animale", "animale da compagnia": "animale"
  };
  function parseSheet(raw) {
    var lines = String(raw || "").replace(/\r/g, "").split("\n"), c = { secs: {}, order: [] }, cur = null;
    lines.forEach(function (ln) {
      var h = ln.match(/^\s*\[b\]\s*([^\[\]]{2,40}?)\s*\[\/b\]\s*:?\s*$/i) || ln.match(/^\s*<b>\s*([^<>]{2,40}?)\s*<\/b>\s*:?\s*$/i);
      if (h) {
        cur = fold(h[1]);
        c.secs[cur] = [];
        c.order.push([cur, h[1].trim()]);
        return;
      }
      if (cur) { c.secs[cur].push(ln); return; }
      var m = ln.match(/^\s*([^:\n]{2,32}?)\s*:\s*(.*)$/);
      if (m) {
        var k = FIELDS[fold(m[1]).replace(/[^a-z ]/g, "").trim()];
        if (k && !c[k]) c[k] = m[2].trim();
      }
    });
    Object.keys(c.secs).forEach(function (k) { c.secs[k] = c.secs[k].join("\n").replace(/^\s+|\s+$/g, ""); });
    if (c.ritratto) c.ritratto = (c.ritratto.match(/https?:\/\/\S+/) || [""])[0];
    c.mood = String(c.moodboard || "").match(/https?:\/\/[^\s,]+/g) || [];
    return c;
  }
  var AB = [["forza", "FOR", "Forza"], ["destrezza", "DES", "Destrezza"], ["costituzione", "COS", "Costituzione"], ["intelligenza", "INT", "Intelligenza"], ["saggezza", "SAG", "Saggezza"], ["carisma", "CAR", "Carisma"]];
  function num(v) { var m = String(v || "").match(/-?\d+/); return m ? +m[0] : null; }
  function modOf(v) { var n = num(v); return n == null ? null : Math.floor((n - 10) / 2); }
  function sgn(n) { return n == null ? "—" : (n >= 0 ? "+" : "−") + Math.abs(n); }
  function profOf(lv) { var n = num(lv); return n == null ? null : 2 + Math.floor((Math.max(1, n) - 1) / 4); }
  function corrTier(v) {
    var n = num(v) || 0;
    return n <= 0 ? "Puro di cuore" : n < 4 ? "Pragmatico" : n < 8 ? "Subdolo" : n < 12 ? "Spietato" : "Ignobile";
  }
  /* livello -> anno a Hogwarts (W.A.N.D.S.) */
  function levelYear(lv) {
    var n = num(lv);
    if (n == null) return "";
    var t = [[3, "Primo anno"], [5, "Secondo anno"], [7, "Terzo anno"], [9, "Quarto anno"], [11, "Quinto anno (G.U.F.O.)"], [13, "Sesto anno"], [15, "Settimo anno (M.A.G.O.)"]];
    for (var i = 0; i < t.length; i++) if (n < t[i][0]) return t[i][1];
    return "Oltre la scuola";
  }

  /* ---------- registro dei personaggi (dalle schede) ---------- */
  var VER = "v5", TTL = 20 * 60 * 1000, IX = null;
  function threads(f) {
    return api("/api.php?f=" + f).then(function (j) {
      var list = (j.threads || []).slice(), pages = (j.info && j.info.pages) || 1, more = [];
      for (var p = 2; p <= Math.min(pages, 12); p++) more.push(api("/api.php?f=" + f + "&st=" + (p - 1) * 30).then(function (k) { return k.threads || []; }).catch(function () { return []; }));
      return Promise.all(more).then(function (r) {
        r.forEach(function (x) { list = list.concat(x); });
        return list.map(function (t) {
          return { t: String(t.id), title: t.title, desc: t.desc, mid: String((t.info && t.info.start && t.info.start.id) || ""), player: (t.info && t.info.start && t.info.start.name) || "", date: (t.info && t.info.start && t.info.start.date) || "", sec: f, status: SHEETS[f], pinned: t.info && t.info.pinned };
        });
      });
    }).catch(function () { return []; });
  }
  function firstPost(t) {
    return api("/api.php?t=" + t).then(function (j) {
      var m = (j.messages || [])[0];
      return m ? parseSheet(unHtml(m.content)) : {};
    });
  }
  function build() {
    var secs = Object.keys(SHEETS);
    return Promise.all(secs.map(threads)).then(function (lists) {
      var all = [];
      lists.forEach(function (l) { all = all.concat(l); });
      var old = (ls("chars") || {}).list || [], oldBy = {};
      old.forEach(function (c) { oldBy[c.t] = c; });
      var jobs = all.filter(function (x) { return !x.pinned || x.status !== "revisione"; }).map(function (x) {
        return firstPost(x.t).then(function (c) {
          if (!c.nome && !c.casa && !c.ritratto) return null;
          c.t = x.t; c.mid = x.mid; c.player = c.player || x.player; c.status = x.status; c.sec = x.sec; c.date = x.date;
          c.nome = c.nome || x.title;
          delete c.moodboard;
          return c;
        }).catch(function () { return oldBy[x.t] || null; });
      });
      return Promise.all(jobs).then(function (r) {
        var list = r.filter(Boolean);
        ls("chars", { v: VER, at: Date.now(), list: list });
        return list;
      });
    });
  }
  function index(force) {
    if (IX && !force) return IX;
    var c = ls("chars");
    if (!force && c && c.v === VER && Date.now() - c.at < TTL && c.list) IX = Promise.resolve(c.list);
    else IX = build().catch(function () { return (c && c.list) || []; });
    return IX;
  }
  function chars(filter) {
    return index().then(function (l) { return filter ? l.filter(filter) : l; });
  }
  function mine() {
    var me = myId();
    return chars(function (c) { return me && c.mid === me && (c.status === "approvata" || c.status === "png"); }).then(function (l) { return l.slice(0, isStaff() ? 40 : I.PGMAX); });
  }
  function byT(t) {
    return chars().then(function (l) {
      for (var i = 0; i < l.length; i++) if (l[i].t === String(t)) return l[i];
      return null;
    });
  }
  function byName(n) {
    var k = fold(n);
    return chars().then(function (l) {
      for (var i = 0; i < l.length; i++) if (fold(l[i].nome) === k) return l[i];
      for (i = 0; i < l.length; i++) if (k && fold(l[i].nome).indexOf(k) === 0) return l[i];
      return null;
    });
  }
  /* il personaggio "in gioco" (scelto entrando in una sezione) */
  function current() { return ls("pg") || ""; }
  function setCurrent(t) { ls("pg", t ? String(t) : null); ss("entered", t ? String(t) : null); }

  function subOf(c) {
    var bits = [];
    if (c.alias) bits.push("“" + c.alias + "”");
    var r = fold(c.ruolo);
    if (/stud/.test(r) && c.anno) bits.push(/^\d+$/.test(c.anno) ? roman(+c.anno) + " anno" : c.anno);
    else if (c.occupazione) bits.push(c.occupazione);
    else if (c.ruolo) bits.push(c.ruolo);
    if (c.casa) bits.push(c.casa);
    return bits.join(" · ");
  }
  function statusLabel(s) {
    return { approvata: "Approvata", png: "PNG", cimitero: "Cimitero", revisione: "In revisione" }[s] || "";
  }

  I.d = { bb: bb, bbNode: bbNode, parseSheet: parseSheet, AB: AB, num: num, modOf: modOf, sgn: sgn, profOf: profOf, corrTier: corrTier, levelYear: levelYear, index: index, chars: chars, mine: mine, byT: byT, byName: byName, current: current, setCurrent: setCurrent, subOf: subOf, statusLabel: statusLabel };

  /* ---------- nomi e mappa dei luoghi ---------- */
  var NAMES = {
    "65123338": "Il Castello", "65123518": "La Sala Grande", "65123519": "Aule e corridoi", "65123520": "La Biblioteca", "65123521": "Torri e sotterranei", "65123522": "Infermeria e uffici",
    "65123339": "Sale comuni", "65123523": "Torre di Grifondoro", "65123524": "Sala comune di Tassorosso", "65123525": "Torre di Corvonero", "65123526": "Sotterranei di Serpeverde",
    "65123340": "Il Parco e il Lago Nero", "65123527": "Il campo da Quidditch", "65123528": "Le serre", "65123529": "La capanna del guardiacaccia",
    "65123341": "La Foresta Proibita", "65123342": "Hogsmeade", "65123530": "I Tre Manici di Scopa", "65123531": "La Testa di Porco", "65123532": "Le botteghe del villaggio", "65123533": "La Stamberga Strillante",
    "65123343": "Il Paiolo Magico", "65123344": "Diagon Alley", "65123534": "La Gringott", "65123535": "Le botteghe di Diagon Alley", "65123345": "Notturn Alley",
    "65123346": "Il Ministero della Magia", "65123536": "L’Atrium", "65123537": "Applicazione della Legge", "65123538": "L’Ufficio Misteri", "65123347": "Ospedale San Mungo",
    "65123539": "Binario 9¾", "65123348": "Villaggi magici", "65123540": "Case e dimore", "65123349": "Brughiere e Highlands", "65123350": "Azkaban",
    "65123351": "Londra babbana", "65123352": "Il resto del Regno", "65123353": "Europa magica", "65123354": "Il resto del mondo",
    "65116940": "Bacheca", "65123332": "Il Manuale", "65123333": "Schedario", "65123334": "Schede approvate", "65123335": "Cimitero", "65123336": "PNG",
    "65123337": "Cercasi", "65116941": "Legami platonici", "65123515": "Legami romantici", "65123516": "Famiglia", "65123517": "Nemici e rivali",
    "65123355": "Chiacchiere", "65123356": "Giochi e contest", "65116942": "Alleanze", "65123357": "Giocate concluse"
  };
  var TREE = {
    hogwarts: [["65123338", ["65123518", "65123519", "65123520", "65123521", "65123522"]], ["65123339", ["65123523", "65123524", "65123525", "65123526"]], ["65123340", ["65123527", "65123528", "65123529"]], ["65123341", []], ["65123342", ["65123530", "65123531", "65123532", "65123533"]]],
    londra: [["65123343", []], ["65123344", ["65123534", "65123535"]], ["65123345", []], ["65123346", ["65123536", "65123537", "65123538"]], ["65123347", []]],
    britannia: [["65123539", []], ["65123348", []], ["65123540", []], ["65123349", []], ["65123350", []]],
    babbano: [["65123351", []], ["65123352", []]],
    estero: [["65123353", []], ["65123354", []]]
  };
  var PARENT = {};
  Object.keys(TREE).forEach(function (a) { TREE[a].forEach(function (p) { p[1].forEach(function (s) { PARENT[s] = p[0]; }); }); });
  [S.approvate, S.cimitero, S.png].forEach(function (s) { PARENT[s] = S.schedario; });
  [S.platonici, S.romantici, S.famiglia, S.nemici].forEach(function (s) { PARENT[s] = S.cercasi; });
  I.NAMES = NAMES; I.TREE = TREE; I.PARENT = PARENT;
  /* le pagine del compendio (discussioni nel Manuale) */
  I.COMP = I.COMP || {};
  var COMPS = [["incantesimi", "Incantesimi", "wand"], ["pozioni", "Pozioni", "cauldron"], ["erbologia", "Erbologia", "leaf"], ["bestiario", "Bestiario", "paw"], ["razze", "Razze e doni", "star"], ["mercato", "Mercato", "coin"]];
  function compHref(k) { return I.COMP[k] ? "/?t=" + I.COMP[k] : "/?f=" + S.manuale; }
  I.compHref = compHref;

  /* ---------- tema: Nox (nero) e Lumos (bianco) ---------- */
  function isLumos() { return H.classList.contains("inc-lumos"); }
  function setTheme(lumos, ev) {
    var go = function () {
      H.classList.toggle("inc-lumos", lumos);
      H.classList.toggle("inc-nox", !lumos);
      ls("theme", lumos ? "lumos" : "nox");
      qa(".inc-theme").forEach(function (b) {
        b.setAttribute("aria-pressed", String(lumos));
        var l = q("b", b);
        if (l) l.textContent = lumos ? "Nox" : "Lumos";
        b.title = lumos ? "Nox: spegni la luce" : "Lumos: accendi la luce";
      });
    };
    if (d.startViewTransition && ev && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      H.style.setProperty("--vx", (ev.clientX || innerWidth - 40) + "px");
      H.style.setProperty("--vy", (ev.clientY || 40) + "px");
      d.startViewTransition(go);
    } else go();
  }
  function themeBtn() {
    var l = isLumos();
    return '<button type="button" class="inc-theme" aria-pressed="' + l + '" title="' + (l ? "Nox: spegni la luce" : "Lumos: accendi la luce") + '">' + ico("wand", 16) + "<b>" + (l ? "Nox" : "Lumos") + "</b></button>";
  }
  d.addEventListener("click", function (e) {
    var b = e.target.closest(".inc-theme");
    if (b) setTheme(!isLumos(), e);
  });

  /* ---------- il tempo sulle Highlands (Open-Meteo) ---------- */
  var WMO = { 0: "sereno", 1: "quasi sereno", 2: "nuvole sparse", 3: "coperto", 45: "nebbia", 48: "nebbia gelata", 51: "pioviggine", 53: "pioviggine", 55: "pioviggine fitta", 56: "pioviggine gelata", 57: "pioviggine gelata", 61: "pioggia leggera", 63: "pioggia", 65: "pioggia forte", 66: "pioggia gelata", 67: "pioggia gelata", 71: "neve leggera", 73: "neve", 75: "neve fitta", 77: "nevischio", 80: "rovesci", 81: "rovesci", 82: "nubifragio", 85: "rovesci di neve", 86: "bufera di neve", 95: "temporale", 96: "temporale e grandine", 99: "temporale e grandine" };
  function weather() {
    var c = ss("wx");
    if (c && Date.now() - c.at < 20 * 60 * 1000) return Promise.resolve(c);
    return fetch("https://api.open-meteo.com/v1/forecast?latitude=56.82&longitude=-5.11&current=temperature_2m,weather_code,wind_speed_10m&timezone=Europe%2FLondon")
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var o = { at: Date.now(), t: Math.round(j.current.temperature_2m), w: WMO[j.current.weather_code] || "", v: Math.round(j.current.wind_speed_10m) };
        ss("wx", o);
        return o;
      });
  }

  /* ---------- la testata ---------- */
  function navHtml() {
    var comp = COMPS.map(function (c) { return '<a href="' + compHref(c[0]) + '">' + ico(c[2], 15) + "<span>" + c[1] + "</span></a>"; }).join("");
    var map = Object.keys(TREE).map(function (a) {
      var A = AREAS[a];
      return '<div class="inc-mm-col"><a class="inc-mm-area" href="/?f=' + TREE[a][0][0] + '"><small>' + A.num + "</small>" + esc(A.n) + "</a>" +
        TREE[a].map(function (p) {
          return '<a class="inc-mm-sec" href="/?f=' + p[0] + '">' + esc(NAMES[p[0]]) + "</a>" + p[1].map(function (s) { return '<a class="inc-mm-sub" href="/?f=' + s + '">' + esc(NAMES[s]) + "</a>"; }).join("");
        }).join("") + "</div>";
    }).join("");
    return '<nav class="inc-nav" aria-label="Sezioni">' +
      '<a href="/?f=' + S.bacheca + '">Bacheca</a><a href="/?f=' + S.manuale + '">Il Manuale</a><a href="/?f=' + S.schedario + '">Schedario</a><a href="/?f=' + S.cercasi + '">Cercasi</a>' +
      '<div class="inc-dd"><button type="button" aria-expanded="false">Compendio' + ico("chev", 12) + '</button><div class="inc-dd-panel inc-comp-menu">' + comp + "</div></div>" +
      '<div class="inc-dd inc-dd-map"><button type="button" aria-expanded="false">Luoghi' + ico("chev", 12) + '</button><div class="inc-dd-panel inc-mm">' + map + "</div></div>" +
      '<span class="inc-nav-sp"></span>' +
      '<form class="inc-find" action="/" method="get" role="search"><input type="hidden" name="act" value="Search"><input type="hidden" name="f" value="all"><input type="search" name="q" placeholder="Cerca nella gazzetta…" aria-label="Cerca">' + ico("search", 15) + "</form>" +
      themeBtn() + "</nav>";
  }
  function masthead() {
    if (q("#inc-mast")) return;
    var home = d.body.id === "board", t = icDate(), mo = moon(t.d);
    var doy = Math.floor((t.d - new Date(t.y, 0, 0)) / 864e5);
    var m = el("header", "inc-mast" + (home ? " is-home" : ""));
    m.id = "inc-mast";
    m.innerHTML =
      '<div class="inc-mast-top"><span>N° ' + doy + " · Anno " + roman(t.y) + '</span><span class="inc-mast-mid">Gran Bretagna magica</span><span>Prezzo: cinque Zellini</span></div>' +
      '<div class="inc-mast-head"><span class="inc-ear inc-ear-l"><b>Edizione</b><i>' + (isLumos() ? "del mattino" : "della notte") + '</i></span>' +
      '<a class="inc-mast-title" href="/"><span>Incantatio</span></a>' +
      '<span class="inc-ear inc-ear-r"><b>' + esc(term(t.d)) + "</b><i>Anno scolastico " + schoolYear(t.d) + "</i></span></div>" +
      '<p class="inc-mast-tag">Gazzetta della Gran Bretagna magica · gioco di ruolo per forum · personaggi originali</p>' +
      '<div class="inc-mast-date"><span class="inc-md-day">' + t.day + " " + t.n + " " + t.m + " " + t.y + "</span>" +
      '<span class="inc-md-moon">' + moonSvg(mo.frac, 16) + mo.name + (mo.full > 0 && mo.full < 15 ? " · piena tra " + mo.full + (mo.full === 1 ? " giorno" : " giorni") : "") + "</span>" +
      '<span class="inc-md-wx" data-inc-wx>Highlands: il tempo arriva via gufo…</span></div>' + navHtml();
    if (home) {
      var cd = [[18, 58, 38, 0], [22.5, 26, 30, 1.2], [26.5, 70, 44, 2.1], [73, 34, 36, .6], [77.5, 78, 30, 1.8], [81.5, 46, 42, 2.7], [12.5, 96, 26, 3.1], [87.5, 100, 28, .9]];
      m.insertAdjacentHTML("afterbegin", '<div class="inc-candles" aria-hidden="true">' + cd.map(function (x) { return '<i style="--l:' + x[0] + "%;--t:" + x[1] + "px;--h:" + x[2] + "px;--d:-" + x[3] + 's"></i>'; }).join("") + "</div>");
    }
    var c = q(".container");
    if (!c) return;
    var after = q("#ffHtmlLogoEnd", c);
    if (after) after.parentNode.insertBefore(m, after.nextSibling);
    else c.insertBefore(m, c.firstChild);
    weather().then(function (w) {
      qa("[data-inc-wx]").forEach(function (x) { x.textContent = "Highlands: " + w.t + "°, " + w.w + (w.v ? " · vento " + w.v + " km/h" : ""); });
    }).catch(function () { qa("[data-inc-wx]").forEach(function (x) { x.textContent = "Highlands: nebbia sul lago"; }); });
    /* barra compatta quando la testata esce dallo schermo */
    var mini = el("div", "inc-mini", '<a class="inc-mini-t" href="/">Incantatio</a>' + navHtml().replace('class="inc-nav"', 'class="inc-nav inc-nav-mini"'));
    d.body.appendChild(mini);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { H.classList.toggle("inc-stuck", !en[0].isIntersecting); }, { rootMargin: "-40px 0px 0px 0px" }).observe(q(".inc-mast-date", m));
    }
  }
  /* menu a tendina della testata */
  d.addEventListener("click", function (e) {
    var b = e.target.closest(".inc-dd > button");
    qa(".inc-dd.on").forEach(function (x) { if (!b || x !== b.parentNode) { x.classList.remove("on"); q("button", x).setAttribute("aria-expanded", "false"); } });
    if (b) {
      var on = b.parentNode.classList.toggle("on");
      b.setAttribute("aria-expanded", String(on));
    }
  });
  d.addEventListener("keydown", function (e) {
    if (e.key === "Escape") qa(".inc-dd.on").forEach(function (x) { x.classList.remove("on"); });
  });

  /* ---------- briciole, piede di pagina ---------- */
  var QUOTES = [
    ["Non serve a niente rifugiarsi nei sogni e dimenticarsi di vivere.", "Albus Silente"],
    ["Le parole sono la nostra più inesauribile fonte di magia.", "Albus Silente"],
    ["La felicità si può trovare anche negli attimi più tenebrosi, se solo uno si ricorda di accendere la luce.", "Albus Silente"],
    ["Sono le nostre scelte che dimostrano chi siamo veramente, molto più delle nostre capacità.", "Albus Silente"],
    ["Ci vuole molto coraggio per affrontare i nemici, ma altrettanto per affrontare gli amici.", "Albus Silente"]
  ];
  function footer() {
    if (q(".inc-colophon")) return;
    var qt = QUOTES[new Date().getDate() % QUOTES.length];
    var f = el("footer", "inc-colophon",
      '<div class="inc-col-q"><q>' + esc(qt[0]) + "</q><cite>" + esc(qt[1]) + "</cite></div>" +
      '<div class="inc-col-grid"><div><b class="inc-bl">Incantatio</b><p>Gazzetta e gioco di ruolo della Gran Bretagna magica, 1986. Personaggi originali, eventi canonici più o meno rispettati.</p></div>' +
      '<div><h4>Il gioco</h4><a href="/?f=' + S.manuale + '">Il Manuale</a><a href="/?f=' + S.schedario + '">Schedario</a><a href="/?f=' + S.cercasi + '">Cercasi</a><a href="/?f=' + S.bacheca + '">Bacheca</a></div>' +
      '<div><h4>Il compendio</h4>' + COMPS.map(function (c) { return '<a href="' + compHref(c[0]) + '">' + c[1] + "</a>"; }).join("") + "</div>" +
      '<div><h4>Crediti</h4><p>Sistema: <i>Wands &amp; Wizards</i> (W.A.N.D.S.), adattamento 5e di Murphen44, tradotto e riassunto per il forum. Harry Potter è © J.K. Rowling e Warner Bros.: questo è un gioco amatoriale senza scopo di lucro. Foto dei luoghi: Unsplash.</p></div></div>' +
      '<p class="inc-col-end">Stampato a Diagon Alley con inchiostro che non sbava · ' + themeBtn() + "</p>");
    var foot = q("body > .footer") || q(".footer");
    if (foot) foot.parentNode.insertBefore(f, foot);
    else d.body.appendChild(f);
  }

  /* ---------- la barra di ForumFree in alto: solo ripulita ---------- */
  function menubar() {
    var mw = q("body > .Fixed > .menuwrap, body > div > .menuwrap");
    if (!mw || mw.getAttribute("data-inc")) return;
    mw.setAttribute("data-inc", "1");
    var t = icDate();
    var lab = el("div", "inc-mb-date", '<span>' + ico("quill", 13) + t.n + " " + t.m + " " + t.y + "</span>");
    mw.insertBefore(lab, mw.firstChild);
  }

  I.l = { masthead: masthead, footer: footer, menubar: menubar, setTheme: setTheme, isLumos: isLumos, navHtml: navHtml, COMPS: COMPS, weather: weather };

  /* ---------- homepage ---------- */
  function homeCfg() {
    var box = q("#inc-home-cfg");
    var get = function (sel) { return box ? qa(sel, box) : []; };
    return {
      owls: get("[data-owl]").map(function (e) { return { date: e.getAttribute("data-date") || "", title: e.getAttribute("data-title") || "", href: e.getAttribute("data-href") || "", text: e.innerHTML.trim() }; }),
      awards: get("[data-award]").map(function (e) { return { award: e.getAttribute("data-award"), pg: e.getAttribute("data-pg") || "", player: e.getAttribute("data-player") || "", href: e.getAttribute("data-href") || "", note: e.innerHTML.trim() }; }),
      cup: (function () { var e = get("[data-cup]")[0]; return e ? { pts: e.getAttribute("data-cup"), note: e.innerHTML.trim() } : null; })(),
      head: (function () { var e = get("[data-head]")[0]; return e ? { kicker: e.getAttribute("data-kicker") || "Prima pagina", title: e.getAttribute("data-title") || "", href: e.getAttribute("data-href") || "", img: e.getAttribute("data-img") || "", text: e.innerHTML.trim() } : null; })()
    };
  }
  function recentRows() {
    var out = [], seen = {};
    qa(".board li[id^=f]").forEach(function (li) {
      var where = q(".zz .where a", li), who = q(".zz .who a", li), when = q(".zz .when", li), h3 = q("h3 a", li);
      if (!where || seen[where.getAttribute("href")]) return;
      seen[where.getAttribute("href")] = 1;
      var f = li.id.slice(1);
      out.push({ f: f, sec: h3 ? txt(h3) : NAMES[f] || "", secHref: "/?f=" + f, topic: txt(where), href: where.getAttribute("href"), who: txt(who), whoHref: who ? who.getAttribute("href") : "", when: txt(when), t: parseWhen(txt(when)), game: isGame(f) });
    });
    return out.sort(function (a, b) { return b.t - a.t; });
  }
  function box(cls, kicker, title, icon, body, foot) {
    return '<section class="inc-box ' + cls + '"><header class="inc-box-h"><span class="inc-box-ico">' + ico(icon, 20) + '</span><div><small>' + kicker + "</small><h2>" + title + "</h2></div></header>" +
      '<div class="inc-box-b">' + body + "</div>" + (foot ? '<footer class="inc-box-f">' + foot + "</footer>" : "") + "</section>";
  }
  function homeTrio(cfg) {
    var owls = cfg.owls.length ? cfg.owls.map(function (o, i) {
      return '<article class="inc-owl"><span class="inc-owl-n">' + roman(i + 1) + "</span><div><time>" + esc(o.date) + "</time><h3>" + (o.href ? '<a href="' + esc(o.href) + '">' + esc(o.title) + "</a>" : esc(o.title)) + "</h3><p>" + o.text + "</p></div></article>";
    }).join("") : '<p class="inc-empty">Nessun gufo, per ora. Il cielo è limpido.</p>';
    var recent = recentRows().slice(0, 9).map(function (r) {
      return '<li class="inc-act' + (r.game ? " is-game" : "") + '"><a class="inc-act-t" href="' + esc(r.href) + '">' + esc(r.topic) + '</a><span class="inc-act-m"><a href="' + esc(r.secHref) + '">' + esc(r.sec) + "</a> · " + esc(r.who) + "</span><time>" + esc(r.when) + "</time></li>";
    }).join("");
    var trio = el("div", "inc-trio");
    trio.innerHTML =
      box("inc-box-owl", "Posta in arrivo", "Dalla Gufiera", "owl", owls, '<a href="/?f=' + S.bacheca + '">Tutti gli annunci in Bacheca ' + ico("arrow", 13) + "</a>") +
      box("inc-box-fire", "Polvere volante", "Il Camino", "fire", '<div class="inc-tag-slot"><p class="inc-empty">Il camino è spento: la tagboard non è attiva.</p></div>', '<span class="inc-fire-hint">Getta un pizzico di Metropolvere e scrivi.</span>') +
      box("inc-box-act", "Dalle sezioni", "Ultime attività", "quill", recent ? '<ol class="inc-acts">' + recent + "</ol>" : '<p class="inc-empty">Nessuna attività recente.</p>', '<a href="/?act=Search&CODE=getactive">Discussioni attive ' + ico("arrow", 13) + "</a>");
    var tag = q(".container div.tag") || q("div.tag");
    if (tag) {
      var slot = q(".inc-tag-slot", trio);
      slot.innerHTML = "";
      slot.appendChild(tag);
      var ta = q("textarea, input[type=text]", tag);
      if (ta) ta.setAttribute("placeholder", "Scrivi nel fuoco…");
      var ol = q("#tagObject", tag);
      var dress = function () {
        if (!ol) return;
        var me = myId();
        qa(":scope > li", ol).forEach(function (li) {
          if (li.getAttribute("data-inc")) return;
          li.setAttribute("data-inc", "1");
          var nick = q(".nickname, a[class*=user]", li), mid = nick ? (nick.className.match(/user(\d+)/) || [])[1] : "";
          if (mid && mid === me) li.classList.add("is-me");
        });
      };
      dress();
      if (ol) new MutationObserver(dress).observe(ol, { childList: true });
    }
    return trio;
  }
  function homeFront(cfg) {
    var h = cfg.head;
    if (!h) return null;
    var f = el("section", "inc-front");
    f.innerHTML =
      '<article class="inc-front-main">' + photo(h.img || "1660991001601-6d89b1ec3bf2", "inc-front-ph", h.title) +
      '<div class="inc-front-txt"><small class="inc-kicker">' + esc(h.kicker) + "</small><h2>" + (h.href ? '<a href="' + esc(h.href) + '">' + esc(h.title) + "</a>" : esc(h.title)) + '</h2><div class="inc-front-lede">' + h.text + "</div></div></article>" +
      '<aside class="inc-census" data-inc-census><small class="inc-kicker">Il censimento</small><h3>Chi abita il 1986</h3><p class="inc-empty">Si contano i ritratti…</p></aside>';
    return f;
  }
  function census(boxEl) {
    I.d.chars().then(function (l) {
      var live = l.filter(function (c) { return c.status === "approvata"; });
      var by = {};
      live.forEach(function (c) { var k = houseKey(c.casa); if (k) by[k] = (by[k] || 0) + 1; });
      var role = { stud: 0, doc: 0, min: 0, alt: 0 };
      live.forEach(function (c) {
        var r = fold(c.ruolo + " " + c.occupazione);
        if (/stud/.test(r)) role.stud++;
        else if (/insegn|profess|docent|presid/.test(r)) role.doc++;
        else if (/minist|auror|indicibil|funzion|wizengamot/.test(r)) role.min++;
        else role.alt++;
      });
      var png = l.filter(function (c) { return c.status === "png"; }).length, dead = l.filter(function (c) { return c.status === "cimitero"; }).length;
      boxEl.innerHTML = '<small class="inc-kicker">Il censimento</small><h3>Chi abita il 1986</h3>' +
        '<p class="inc-cen-big"><b>' + live.length + "</b> personaggi in gioco</p>" +
        '<dl class="inc-cen">' + ["grifondoro", "tassorosso", "corvonero", "serpeverde"].map(function (k) { return "<div><dt>" + HOUSES[k].n + "</dt><dd>" + (by[k] || 0) + "</dd></div>"; }).join("") + "</dl>" +
        '<dl class="inc-cen inc-cen-r"><div><dt>Studenti</dt><dd>' + role.stud + "</dd></div><div><dt>Docenti</dt><dd>" + role.doc + "</dd></div><div><dt>Ministero</dt><dd>" + role.min + "</dd></div><div><dt>Altri</dt><dd>" + role.alt + "</dd></div></dl>" +
        '<p class="inc-cen-foot">' + png + " PNG · " + dead + ' nel Cimitero · <a href="/?f=' + S.schedario + '">Lo Schedario</a></p>';
    });
  }
  function homeFame(cfg) {
    var s = el("section", "inc-fame");
    var cup = cfg.cup, pts = {};
    if (cup) String(cup.pts || "").split(",").forEach(function (p) { var m = p.split(":"); if (m.length === 2) pts[houseKey(m[0])] = +m[1] || 0; });
    var max = Math.max.apply(null, Object.keys(pts).map(function (k) { return pts[k]; }).concat([1]));
    var lead = Object.keys(pts).sort(function (a, b) { return pts[b] - pts[a]; })[0];
    var plaques = cfg.awards.map(function (a, i) {
      return '<article class="inc-plaque" data-pg="' + esc(a.pg) + '"><div class="inc-plaque-ph"><span class="inc-mono">' + esc((a.pg || "?").charAt(0)) + '</span></div><div class="inc-plaque-t"><small>' + esc(a.award) + "</small><h3>" + (a.href ? '<a href="' + esc(a.href) + '">' + esc(a.pg) + "</a>" : '<span class="inc-pg-n">' + esc(a.pg) + "</span>") + "</h3>" + (a.note ? "<p>" + a.note + "</p>" : "") + (a.player ? '<span class="inc-plaque-by">' + esc(a.player) + "</span>" : "") + "</div></article>";
    }).join("");
    var houses = ["grifondoro", "tassorosso", "corvonero", "serpeverde"].map(function (k) {
      var v = pts[k] || 0, pct = Math.round((v / max) * 100);
      return '<div class="inc-hg' + (k === lead && v ? " is-lead" : "") + '"><div class="inc-hg-glass"><i style="--fill:' + pct + '%"></i></div><b>' + v + "</b><span>" + HOUSES[k].n + "</span><small>" + HOUSES[k].g + "</small></div>";
    }).join("");
    s.innerHTML =
      '<header class="inc-sec-h"><small class="inc-kicker">Terzo piano, accanto all’armeria</small><h2>La Sala dei Trofei</h2><p>Targhe, coppe e menzioni speciali assegnate dallo staff.</p></header>' +
      '<div class="inc-fame-grid"><div class="inc-plaques">' + (plaques || '<p class="inc-empty">Le vetrine sono ancora vuote.</p>') + "</div>" +
      (cup ? '<aside class="inc-cup">' + ico("trophy", 34, "inc-cup-ico") + '<small class="inc-kicker">Anno ' + schoolYear(icDate().d) + "</small><h3>La Coppa delle Case</h3>" + '<div class="inc-hgs">' + houses + "</div>" + (cup.note ? '<p class="inc-cup-note">' + cup.note + "</p>" : "") + "</aside>" : "") + "</div>";
    /* ritratti dalle schede */
    I.d.chars().then(function () {
      qa(".inc-plaque[data-pg]", s).forEach(function (p) {
        I.d.byName(p.getAttribute("data-pg")).then(function (c) {
          if (!c) return;
          if (c.ritratto) q(".inc-plaque-ph", p).innerHTML = photo(c.ritratto, "inc-ph-portrait", c.nome);
          var n = q(".inc-pg-n", p);
          if (n) n.outerHTML = '<a href="/?t=' + c.t + '">' + esc(c.nome) + "</a>";
          var by = q(".inc-plaque-by", p);
          if (!by) q(".inc-plaque-t", p).insertAdjacentHTML("beforeend", '<span class="inc-plaque-by">' + esc(subOf(c)) + "</span>");
        });
      });
    });
    return s;
  }
  function homeMap() {
    var last = {};
    recentRows().forEach(function (r) { if (!last[r.f]) last[r.f] = r; });
    var s = el("section", "inc-map");
    s.innerHTML = '<header class="inc-sec-h"><small class="inc-kicker">Dove si gioca</small><h2>La carta dei luoghi</h2><p>Scegli un luogo, entra, e scegli con chi.</p></header><div class="inc-areas">' +
      Object.keys(TREE).map(function (a) {
        var A = AREAS[a];
        return '<article class="inc-area inc-area-' + a + '"><a class="inc-area-ph" href="/?f=' + TREE[a][0][0] + '">' + photo(A.img, "", A.n) + '<span class="inc-area-num">' + A.num + "</span></a>" +
          '<div class="inc-area-b"><h3>' + esc(A.n) + "</h3><small>" + esc(A.s) + "</small><ul>" +
          TREE[a].map(function (p) {
            var r = last[p[0]];
            return '<li><a href="/?f=' + p[0] + '">' + esc(NAMES[p[0]]) + "</a>" + (p[1].length ? '<em>' + p[1].length + " luoghi</em>" : "") + (r ? '<span class="inc-area-last">' + esc(r.topic) + " · " + esc(r.when) + "</span>" : "") + "</li>";
          }).join("") + "</ul></div></article>";
      }).join("") + "</div>";
    return s;
  }
  function home() {
    if (d.body.id !== "board" || q(".inc-trio")) return;
    var cfg = homeCfg(), c = q(".container"), mast = q("#inc-mast");
    var wrap = el("div", "inc-home");
    wrap.appendChild(homeTrio(cfg));
    var fr = homeFront(cfg);
    if (fr) { wrap.appendChild(fr); census(q("[data-inc-census]", fr)); }
    wrap.appendChild(homeFame(cfg));
    wrap.appendChild(homeMap());
    if (mast && mast.nextSibling) c.insertBefore(wrap, mast.nextSibling);
    else c.insertBefore(wrap, c.firstChild);
    /* l'indice: le categorie di gioco sono gia' nella carta */
    var board = q(".board");
    if (board) {
      board.classList.add("inc-index");
      var cats = qa(":scope > li.skin_tbl", board);
      var gameCats = Object.keys(AREAS).map(function (a) { return AREAS[a].cat; });
      cats.forEach(function (li) { if (gameCats.indexOf(li.id) > -1) li.classList.add("inc-cat-game"); });
      var h = el("header", "inc-sec-h inc-index-h", '<small class="inc-kicker">Fuori dal gioco</small><h2>Indice della gazzetta</h2>');
      board.parentNode.insertBefore(h, board);
    }
    /* il riquadro HTML della homepage (configurazione) resta nascosto */
    var cfgBox = q("#inc-home-cfg");
    if (cfgBox) { var tbl = cfgBox.closest("table"); if (tbl && !q(".board", tbl)) tbl.classList.add("inc-hidden"); }
  }

  I.home = home;

  /* ---------- testata della sezione ---------- */
  var CERC_ICO = {}; CERC_ICO[S.platonici] = "friend"; CERC_ICO[S.romantici] = "heart"; CERC_ICO[S.famiglia] = "tree"; CERC_ICO[S.nemici] = "sword";
  function crumbs(f) {
    var out = [], p = PARENT[f];
    var a = areaOf(f);
    if (a) out.push('<a href="/?f=' + TREE[a][0][0] + '">' + esc(AREAS[a].n) + "</a>");
    if (p) out.push('<a href="/?f=' + p + '">' + esc(NAMES[p] || "") + "</a>");
    return out.join('<i class="inc-cr-sep">❦</i>');
  }
  function secHead(f, name) {
    var game = isGame(f), pl = PLACES[f], off = OFF[f];
    var img = pl ? pl[1] : off ? off[0] : "", line = pl ? pl[2] : off ? off[1] : "";
    var h = el("header", "inc-sh" + (game ? " is-game" : "") + (img ? " has-ph" : ""));
    h.innerHTML = (img ? photo(img, "inc-sh-ph", name) : "") +
      '<div class="inc-sh-t"><nav class="inc-crumbs">' + (crumbs(f) || '<a href="/">Incantatio</a>') + "</nav>" +
      "<h1>" + esc(name) + "</h1>" + '<p class="inc-sh-desc" data-inc-desc></p>' + (line ? '<p class="inc-sh-line">' + esc(line) + "</p>" : "") + "</div>";
    api("/api.php?f=" + f).then(function (j) {
      var ds = j.info && j.info.desc;
      var p = q("[data-inc-desc]", h);
      if (ds && p) p.innerHTML = esc(unHtml(ds));
    }).catch(function () {});
    return h;
  }
  /* ---------- il personaggio con cui si entra ---------- */
  function pgCard(c, extra) {
    return '<button type="button" class="inc-pick-c" data-t="' + c.t + '">' + (c.ritratto ? photo(c.ritratto, "inc-ph-portrait", c.nome) : '<span class="inc-mono">' + esc(c.nome.charAt(0)) + "</span>") +
      "<b>" + esc(c.nome) + "</b><small>" + esc(subOf(c)) + "</small>" + (extra || "") + "</button>";
  }
  function entryBar(where) {
    if (!myId()) return;
    I.d.mine().then(function (list) {
      if (!list.length) return;
      var cur = I.d.current(), c = null;
      list.forEach(function (x) { if (x.t === cur) c = x; });
      if (!c && list.length === 1) { c = list[0]; I.d.setCurrent(c.t); }
      var bar = q(".inc-entry") || el("div", "inc-entry");
      var name = NAMES[fid()] || "questo luogo";
      bar.innerHTML = c
        ? '<span class="inc-entry-ph">' + (c.ritratto ? photo(c.ritratto, "inc-ph-portrait", c.nome) : "") + '</span><span class="inc-entry-t"><small>Sei in ' + esc(name) + " come</small><b>" + esc(c.nome) + "</b></span>" + (list.length > 1 ? '<button type="button" class="inc-btn inc-btn-ghost" data-inc-pick>Cambia personaggio</button>' : "")
        : '<span class="inc-entry-t"><small>Sei in ' + esc(name) + "</small><b>Con chi entri?</b></span>" + '<button type="button" class="inc-btn" data-inc-pick>Scegli il personaggio</button>';
      if (!bar.parentNode) where.parentNode.insertBefore(bar, where.nextSibling);
      if (!c || (list.length > 1 && !ss("entered"))) picker(list, name);
    });
  }
  function picker(list, name) {
    if (q(".inc-pick")) return;
    var m = el("div", "inc-pick");
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.innerHTML = '<div class="inc-pick-in"><button type="button" class="inc-pick-x" aria-label="Chiudi">' + ico("x", 18) + '</button><small class="inc-kicker">' + esc(name || "") + "</small><h2>Con chi entri?</h2><p>Il personaggio scelto firma i tuoi post di gioco finché non lo cambi.</p>" +
      '<div class="inc-pick-list">' + list.map(function (c) { return pgCard(c, c.t === I.d.current() ? '<i class="inc-pick-on">in gioco</i>' : ""); }).join("") + "</div></div>";
    d.body.appendChild(m);
    requestAnimationFrame(function () { m.classList.add("on"); });
    var close = function () { m.classList.remove("on"); setTimeout(function () { m.remove(); }, 250); };
    m.addEventListener("click", function (e) {
      var b = e.target.closest(".inc-pick-c");
      if (b) {
        I.d.setCurrent(b.getAttribute("data-t"));
        close();
        entryBar(q(".inc-sh") || q(".inc-th") || q("#inc-mast"));
        qa("textarea[name=Post]").forEach(function (ta) { stampPg(ta); });
        qa(".inc-who").forEach(function (w) { w.remove(); });
        writeAs();
        return;
      }
      if (e.target === m || e.target.closest(".inc-pick-x")) { ss("entered", "skip"); close(); }
    });
  }
  d.addEventListener("click", function (e) {
    if (e.target.closest("[data-inc-pick]")) I.d.mine().then(function (l) { picker(l, NAMES[fid()] || ""); });
  });

  /* ---------- registro (Schedario) e gallerie ---------- */
  function regCard(c) {
    var hk = houseKey(c.casa);
    return '<a class="inc-rc' + (hk ? " h-" + hk : "") + " st-" + c.status + '" href="/?t=' + c.t + '" data-n="' + esc(fold(c.nome + " " + c.alias + " " + c.player + " " + c.occupazione)) + '" data-h="' + hk + '" data-s="' + c.status + '" data-r="' + esc(roleKey(c)) + '" data-m="' + (c.mid === myId() ? 1 : 0) + '">' +
      (c.ritratto ? photo(c.ritratto, "inc-ph-portrait", c.nome) : '<span class="inc-mono">' + esc((c.nome || "?").charAt(0)) + "</span>") +
      '<span class="inc-rc-t"><b>' + esc(c.nome) + "</b><small>" + esc(subOf(c)) + "</small>" + (c.status !== "approvata" ? '<i class="inc-chip">' + I.d.statusLabel(c.status) + "</i>" : "") + "</span></a>";
  }
  function roleKey(c) {
    var r = fold((c.ruolo || "") + " " + (c.occupazione || ""));
    if (/stud/.test(r)) return "stud";
    if (/insegn|profess|docent|presid|custode|guardiacaccia/.test(r)) return "doc";
    if (/minist|auror|indicibil|funzion|wizengamot/.test(r)) return "min";
    return "alt";
  }
  function registry(host, opts) {
    opts = opts || {};
    var r = el("section", "inc-reg");
    r.innerHTML = '<header class="inc-sec-h"><small class="inc-kicker">' + esc(opts.kicker || "Ufficio Registrazione della Popolazione Magica") + "</small><h2>" + esc(opts.title || "Il registro dei personaggi") + "</h2></header>" +
      (opts.filters === false ? "" : '<div class="inc-reg-f"><input type="search" placeholder="Cerca un nome, un giocatore, un mestiere…" aria-label="Cerca nel registro">' +
        '<div class="inc-chips" data-k="h"><button class="on" data-v="">Tutte le Case</button><button data-v="grifondoro">Grifondoro</button><button data-v="tassorosso">Tassorosso</button><button data-v="corvonero">Corvonero</button><button data-v="serpeverde">Serpeverde</button></div>' +
        '<div class="inc-chips" data-k="r"><button class="on" data-v="">Tutti</button><button data-v="stud">Studenti</button><button data-v="doc">Docenti</button><button data-v="min">Ministero</button><button data-v="alt">Altri</button></div>' +
        '<div class="inc-chips" data-k="s"><button class="on" data-v="">Ogni stato</button><button data-v="approvata">Approvati</button><button data-v="png">PNG</button><button data-v="revisione">In revisione</button><button data-v="cimitero">Cimitero</button>' + (myId() ? '<button data-v="mine">I miei</button>' : "") + "</div></div>") +
      '<div class="inc-reg-g"><p class="inc-empty">Si sfogliano i registri…</p></div>';
    host.appendChild(r);
    I.d.chars().then(function (l) {
      if (opts.sec) l = l.filter(function (c) { return c.sec === opts.sec; });
      l = l.slice().sort(function (a, b) { return a.nome.localeCompare(b.nome); });
      var g = q(".inc-reg-g", r);
      g.innerHTML = l.length ? l.map(regCard).join("") : '<p class="inc-empty">' + esc(opts.empty || "Il registro è ancora bianco.") + "</p>";
      var st = { h: "", r: "", s: "", n: "" };
      var apply = function () {
        qa(".inc-rc", g).forEach(function (c) {
          var ok = (!st.h || c.getAttribute("data-h") === st.h) && (!st.r || c.getAttribute("data-r") === st.r) &&
            (!st.s || (st.s === "mine" ? c.getAttribute("data-m") === "1" : c.getAttribute("data-s") === st.s)) && (!st.n || c.getAttribute("data-n").indexOf(st.n) > -1);
          c.hidden = !ok;
        });
      };
      r.addEventListener("click", function (e) {
        var b = e.target.closest(".inc-chips button");
        if (!b) return;
        var k = b.parentNode.getAttribute("data-k");
        qa("button", b.parentNode).forEach(function (x) { x.classList.toggle("on", x === b); });
        st[k] = b.getAttribute("data-v");
        apply();
      });
      var inp = q(".inc-reg-f input", r);
      if (inp) inp.addEventListener("input", function () { st.n = fold(inp.value); apply(); });
    });
    return r;
  }
  function overview(host) {
    var o = el("aside", "inc-ov");
    o.innerHTML = '<small class="inc-kicker">Panoramica</small><h3>I personaggi in cifre</h3><p class="inc-empty">Si contano i ritratti…</p>';
    host.appendChild(o);
    I.d.chars().then(function (l) {
      var cnt = function (f) { return l.filter(f).length; };
      var live = l.filter(function (c) { return c.status === "approvata"; });
      var houses = ["grifondoro", "tassorosso", "corvonero", "serpeverde"].map(function (k) { return [HOUSES[k].n, live.filter(function (c) { return houseKey(c.casa) === k; }).length]; });
      var blood = {};
      live.forEach(function (c) { var b = (c.sangue || "Non dichiarato").replace(/\s*\(.*$/, ""); blood[b] = (blood[b] || 0) + 1; });
      var newest = l.filter(function (c) { return c.status === "approvata"; }).sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); }).slice(0, 4);
      var tot = Math.max(1, live.length);
      o.innerHTML = '<small class="inc-kicker">Panoramica</small><h3>I personaggi in cifre</h3>' +
        '<div class="inc-ov-big"><div><b>' + live.length + "</b><span>approvati</span></div><div><b>" + cnt(function (c) { return c.status === "revisione"; }) + "</b><span>in revisione</span></div><div><b>" + cnt(function (c) { return c.status === "png"; }) + "</b><span>PNG</span></div><div><b>" + cnt(function (c) { return c.status === "cimitero"; }) + "</b><span>nel cimitero</span></div></div>" +
        '<h4>Per Casa</h4><ul class="inc-bars">' + houses.map(function (h) { return "<li><span>" + h[0] + '</span><i style="--w:' + Math.round((h[1] / tot) * 100) + '%"></i><b>' + h[1] + "</b></li>"; }).join("") + "</ul>" +
        '<h4>Per ruolo</h4><ul class="inc-bars">' + [["Studenti", "stud"], ["Docenti", "doc"], ["Ministero", "min"], ["Altri", "alt"]].map(function (r) { var n = live.filter(function (c) { return roleKey(c) === r[1]; }).length; return "<li><span>" + r[0] + '</span><i style="--w:' + Math.round((n / tot) * 100) + '%"></i><b>' + n + "</b></li>"; }).join("") + "</ul>" +
        '<h4>Per sangue</h4><ul class="inc-bars">' + Object.keys(blood).map(function (b) { return "<li><span>" + esc(b) + '</span><i style="--w:' + Math.round((blood[b] / tot) * 100) + '%"></i><b>' + blood[b] + "</b></li>"; }).join("") + "</ul>" +
        (newest.length ? '<h4>Ultimi sigilli</h4><ul class="inc-ov-new">' + newest.map(function (c) { return '<li><a href="/?t=' + c.t + '">' + (c.ritratto ? photo(c.ritratto, "inc-ph-portrait", c.nome) : "") + "<span><b>" + esc(c.nome) + "</b><small>" + esc(subOf(c)) + "</small></span></a></li>"; }).join("") + "</ul>" : "") +
        '<div class="inc-ov-links"><a href="' + (I.PRESTAVOLTI ? "/?t=" + I.PRESTAVOLTI : "/?f=" + S.schedario) + '">' + ico("mask", 15) + "Prestavolti</a>" + (I.MODELLO ? '<a href="/?t=' + I.MODELLO + '">' + ico("scroll", 15) + "Modello di scheda</a>" : "") + '<a href="/?act=Post&CODE=00&f=' + S.schedario + '">' + ico("quill", 15) + "Consegna una scheda</a></div>";
    });
    return o;
  }

  /* ---------- sottosezioni come cartoline ---------- */
  function subCards() {
    qa(".container > ul.board.List li[id^=f], .container > .board li[id^=f]").forEach(function (li) {
      if (li.getAttribute("data-inc")) return;
      li.setAttribute("data-inc", "1");
      var f = li.id.slice(1), pl = PLACES[f], off = OFF[f];
      var img = pl ? pl[1] : off ? off[0] : "";
      if (CERC_ICO[f]) li.insertAdjacentHTML("afterbegin", '<span class="inc-sub-ico">' + ico(CERC_ICO[f], 34) + "</span>");
      else if (img) li.insertAdjacentHTML("afterbegin", photo(img, "inc-sub-ph", NAMES[f] || ""));
      li.classList.add("inc-sub");
    });
  }
  /* ---------- annunci di Cercasi come piccola pubblicita' ---------- */
  function classifieds() {
    var list = q(".forum ol.big_list");
    if (!list) return;
    list.classList.add("inc-annunci");
    qa(":scope > li", list).forEach(function (li) {
      if (li.getAttribute("data-inc-annuncio")) return;
      li.setAttribute("data-inc-annuncio", "1");
      var a = q(".bb h3 a", li), ds = q(".bb .desc", li), au = q(".xx a", li), wh = q(".zz .when", li), rp = q(".yy .replies em", li);
      if (!a) return;
      var kind = NAMES[fid()] || "Cercasi";
      li.innerHTML = '<div class="inc-annuncio" data-href="' + esc(a.getAttribute("href")) + '"><small>' + esc(kind) + '</small><b><a href="' + esc(a.getAttribute("href")) + '">' + esc(txt(a)) + "</a></b>" + (ds ? "<span>" + esc(txt(ds)) + "</span>" : "") +
        "<em>" + (au ? "Rispondere a " + esc(txt(au)) : "") + (rp ? " \u00b7 " + txt(rp) + (txt(rp) === "1" ? " risposta" : " risposte") : "") + "</em>" + (wh ? "<time>" + esc(txt(wh)) + "</time>" : "") + "</div>";
      li.firstChild.style.setProperty("display", "flex", "important");
    });
  }
  d.addEventListener("click", function (e) {
    var c = e.target.closest(".inc-annuncio[data-href]");
    if (c && !e.target.closest("a")) location.href = c.getAttribute("data-href");
  });
  /* ---------- righe delle discussioni ---------- */
  function topicRows() {
    qa(".forum ol.big_list > li").forEach(function (li) {
      if (li.getAttribute("data-inc")) return;
      li.setAttribute("data-inc", "1");
      li.classList.add("inc-tr");
      var zz = q(".zz", li);
      if (zz) {
        var w = q(".when", zz);
        if (w) w.setAttribute("data-ago", (function () { var t = parseWhen(txt(w)); return t ? ago(t) : ""; })());
      }
    });
  }
  function forum() {
    if (d.body.id !== "forum") return;
    var f = fid(), name = NAMES[f] || txt(q("ul.nav li:last-child a")) || "Sezione";
    d.body.classList.add("inc-f-" + (isGame(f) ? "game" : SHEETS[f] ? "sheets" : CERCASI.indexOf(f) > -1 ? "cercasi" : "off"));
    var mast = q("#inc-mast"), h = secHead(f, name);
    mast.parentNode.insertBefore(h, mast.nextSibling);
    subCards();
    topicRows();
    if (isGame(f)) entryBar(h);
    if (CERCASI.indexOf(f) > -1) classifieds();
    var main = q(".forum");
    if (f === S.manuale && main) {
      var D = {}, n = function (k) { var x = D[k] || {}; return x.items ? x.items.length : x.groups ? x.groups.reduce(function (a, g) { return a + g.items.length; }, 0) : x.shops ? x.shops.length : 0; };
      var lab = { incantesimi: "incantesimi", pozioni: "pozioni", erbologia: "piante", bestiario: "creature", razze: "voci", mercato: "botteghe" };
      var idx = el("section", "inc-comp-idx", '<header class="inc-sec-h"><small class="inc-kicker">Da consultare prima del primo incantesimo</small><h2>Il Compendio</h2></header><div class="inc-comp-grid">' +
        COMPS.map(function (c) { return '<a class="inc-comp-card" href="' + compHref(c[0]) + '">' + ico(c[2], 34) + "<b>" + c[1] + "</b><small>" + (n(c[0]) ? n(c[0]) + " " + lab[c[0]] : "") + "</small></a>"; }).join("") + "</div>");
      var anchorM = q(".navsub.top") || main;
      anchorM.parentNode.insertBefore(idx, anchorM);
      needData().then(function (DD) {
        D = DD;
        var cards = qa(".inc-comp-card small", idx);
        COMPS.forEach(function (c, i) { if (cards[i] && n(c[0])) cards[i].textContent = n(c[0]) + " " + lab[c[0]]; });
      });
    }
    if (f === S.schedario) {
      d.body.classList.add("inc-schedario");
      var grid = el("div", "inc-sched");
      var col = el("div", "inc-sched-main"), side = el("div", "inc-sched-side");
      grid.appendChild(col); grid.appendChild(side);
      var anchor = q(".container > ul.board.List") || q(".navsub.top") || main;
      anchor.parentNode.insertBefore(grid, anchor);
      var subs = q(".container > ul.board.List");
      if (subs) col.appendChild(subs);
      var rev = el("div", "inc-rev", '<header class="inc-sec-h"><small class="inc-kicker">Sul tavolo dello staff</small><h2>Schede in revisione</h2><p>Apri una discussione qui con la tua scheda: lo staff la legge, commenta e, quando è pronta, la sposta tra le approvate.</p></header>');
      col.appendChild(rev);
      [q(".navsub.top"), main, q(".navsub.bottom")].forEach(function (x) { if (x) rev.appendChild(x); });
      registry(col);
      overview(side);
    } else if (f === S.approvate || f === S.png || f === S.cimitero) {
      var host = el("div", "inc-gal-host");
      main.parentNode.insertBefore(host, main);
      registry(host, { sec: f, filters: false, kicker: f === S.cimitero ? "In memoria" : f === S.png ? "Le voci dello staff" : "Con il sigillo", title: f === S.cimitero ? "Ritratti che tacciono" : f === S.png ? "Personaggi non giocanti" : "La galleria delle schede", empty: "Ancora nessun ritratto qui." });
      main.classList.add("inc-folded");
    }
  }

  I.forum = forum; I.registry = registry; I.entryBar = entryBar; I.picker = picker;

  /* ---------- la pagina della discussione ---------- */
  var PGRE = /\[pg[:=](\d{5,12})\]/i, PGALL = /\s*\[pg[:=]\d{5,12}\]\s*/gi;
  function bodyCell(post) {
    var tds = qa("table.color td", post);
    if (!tds.length) return q(".color", post);
    var best = tds[0];
    tds.forEach(function (t) { if ((t.textContent || "").length > (best.textContent || "").length || (!best.textContent && t.children.length)) best = t; });
    return best;
  }
  function authorCell(post) { return q("tr.center td.left", post) || q("td.left .details", post); }
  function topicTitle() {
    var i = d.title.lastIndexOf(" - ");
    if (i > 0) return d.title.slice(0, i);
    var t = q(".topic .mback h1") || q(".topic .mback_center h1");
    return t ? txt(t) : d.title;
  }
  function topicHead() {
    var f = fid(), name = NAMES[f] || "", pl = PLACES[f];
    var h = el("header", "inc-th" + (pl ? " has-ph" : ""));
    var desc = q(".topic .mback .mdesc") || q(".topic .mback_center .desc");
    h.innerHTML = (pl ? photo(pl[1], "inc-th-ph", name) : "") + '<div class="inc-th-t"><nav class="inc-crumbs">' + (crumbs(f) ? crumbs(f) + '<i class="inc-cr-sep">❦</i>' : "") + '<a href="/?f=' + f + '">' + esc(name || "Sezione") + "</a></nav><h1>" + esc(topicTitle()) + "</h1>" + (desc && txt(desc) ? '<p class="inc-th-desc">' + esc(txt(desc)) + "</p>" : "") + "</div>";
    var mast = q("#inc-mast");
    mast.parentNode.insertBefore(h, mast.nextSibling);
    return h;
  }
  /* il ritratto del personaggio al posto dell'avatar */
  function pgSide(c) {
    var hk = houseKey(c.casa);
    return '<div class="inc-pgside' + (hk ? " h-" + hk : "") + '">' + '<a class="inc-pgside-ph" href="/?t=' + c.t + '">' + (c.ritratto ? photo(c.ritratto, "inc-ph-portrait", c.nome) : '<span class="inc-mono">' + esc(c.nome.charAt(0)) + "</span>") + "</a>" +
      '<a class="inc-pgside-n" href="/?t=' + c.t + '">' + esc(c.nome) + "</a><small>" + esc(subOf(c)) + "</small>" +
      (c.livello ? '<span class="inc-pgside-lv">Livello ' + esc(c.livello) + (c.pf ? " · PF " + esc(c.pf) : "") + (c.ca ? " · CA " + esc(c.ca) : "") + "</span>" : "") + "</div>";
  }
  function posts() {
    var f = fid(), game = isGame(f), sheetSec = !!SHEETS[f];
    var list = qa(".topic li.post");
    list.forEach(function (post, i) {
      if (post.getAttribute("data-inc")) return;
      post.setAttribute("data-inc", "1");
      var cell = bodyCell(post);
      if (!cell) return;
      var raw = cell.textContent || "";
      var m = raw.match(PGRE);
      if (m) {
        /* togli il codice dal testo */
        var w = d.createTreeWalker(cell, NodeFilter.SHOW_TEXT), n;
        while ((n = w.nextNode())) if (PGRE.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(PGALL, " ");
        post.classList.add("inc-is-pg");
        I.d.byT(m[1]).then(function (c) {
          var side = authorCell(post);
          if (!c || !side) return;
          side.insertAdjacentHTML("afterbegin", pgSide(c));
        });
      }
      bbNode(cell);
      if (game && !m) post.classList.add("inc-no-pg");
      if (game) cell.classList.add("inc-prose");
      /* prima lettera ornata nel primo post di gioco */
      if (i === 0 && !sheetSec) post.classList.add("inc-first");
      if (i === 0 && game && /(^|\s)first(\s|$)/.test(d.body.className)) dropCap(cell);
      if (i === 0 && /(^|\s)first(\s|$)/.test(d.body.className)) post.classList.add("inc-op");
      /* compendio */
      var cm = raw.match(/#compendio:([a-z]+)/i);
      if (cm && I.comp) { post.classList.add("inc-comp-post"); I.comp.render(cm[1].toLowerCase(), cell); }
      /* prestavolti */
      if (/#prestavolti\b/i.test(raw) && i === 0) { post.classList.add("inc-comp-post"); facesPage(cell); }
    });
    if (sheetSec && list[0] && /(^|\s)first(\s|$)/.test(d.body.className)) sheet(list[0]);
  }

  /* capolettera gotico sul primo post di una giocata */
  function dropCap(cell) {
    var w = d.createTreeWalker(cell, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      var m = n.nodeValue.match(/^(\s*)([\u00ab"'\u201c(]*)([A-Za-z\u00c0-\u017f])/);
      if (!m) { if (n.nodeValue.trim()) return; continue; }
      var at = m[1].length + m[2].length, rest = n.splitText(at);
      rest.nodeValue = rest.nodeValue.slice(1);
      var sp = el("span", "inc-drop", m[3]);
      rest.parentNode.insertBefore(sp, rest);
      return;
    }
  }

  /* ---------- la scheda: un fascicolo del Ministero ---------- */
  function wandParts(v) {
    var p = String(v || "").split(/\s*,\s*/);
    return [["Legno", p[0]], ["Nucleo", p[1]], ["Lunghezza", p[2]], ["Flessibilità", p.slice(3).join(", ")]].filter(function (x) { return x[1]; });
  }
  function para(s) {
    return String(s || "").split(/\n{2,}/).map(function (b) {
      var lines = b.split("\n");
      if (lines.every(function (l) { return /^\s*[-–•]\s+/.test(l) || !l.trim(); })) return "<ul>" + lines.filter(function (l) { return l.trim(); }).map(function (l) { return "<li>" + bb(l.replace(/^\s*[-–•]\s+/, "")).replace(/<br>/g, " ") + "</li>"; }).join("") + "</ul>";
      return "<p>" + bb(b) + "</p>";
    }).join("");
  }
  function chips(v) {
    return String(v || "").split(/\s*[,;]\s*/).filter(Boolean).map(function (x) { return '<i class="inc-chip">' + esc(x) + "</i>"; }).join("");
  }
  function sheetHtml(c, t) {
    var hk = houseKey(c.casa), H = HOUSES[hk], stud = /stud/.test(fold(c.ruolo));
    var facts = [["Casa", c.casa], [stud ? "Anno" : "Occupazione", stud ? (c.anno ? (/^\d+$/.test(c.anno) ? roman(+c.anno) + " anno" : c.anno) : "") : c.occupazione], ["Ruolo", c.ruolo], ["Sangue", c.sangue], ["Età", c.eta], ["Nascita", c.nascita], ["Residenza", c.residenza], ["Razza", c.razza], ["Animale", c.animale], ["Volto", c.volto], ["Interpretato da", c.player]]
      .filter(function (x) { return x[1] && !/^da indicare$/i.test(x[1]); });
    if (c.status === "cimitero" && (c.morte || c.stato)) facts.unshift(["Morte", c.morte || c.stato]);
    var sec = c.secs || {}, parts = [], n = 0;
    function part(id, title, kicker, body) { n++; parts.push([id, title, '<section class="inc-ds2-s" id="ds-' + id + '"><header class="inc-ds2-sh"><span class="inc-ds2-n">' + roman(n) + "</span><div><small class=\"inc-kicker\">" + kicker + "</small><h3>" + title + "</h3></div></header>" + body + "</section>"]); }
    var truths = [["Patronus", c.patronus, "ciò che ti protegge", "star"], ["Molliccio", c.molliccio, "ciò che temi", "mask"], ["Amortentia", c.amortentia, "ciò che ami", "cauldron"]].filter(function (x) { return x[1]; });
    if (c.citazione || truths.length) part("anima", "Chi è", "Ciò che la magia dice di te",
      (c.citazione ? '<blockquote class="inc-ds2-q">' + esc(c.citazione.replace(/^["“«]|["”»]$/g, "")) + "</blockquote>" : "") +
      (truths.length ? '<div class="inc-ds2-truths">' + truths.map(function (x) { return "<div>" + ico(x[3], 22) + "<small>" + x[0] + "</small><b>" + esc(x[1]) + "</b><em>" + x[2] + "</em></div>"; }).join("") + "</div>" : ""));
    if (c.bacchetta) part("bacchetta", "La bacchetta", "Ollivander · fabbricanti di bacchette pregiate dal 382 a.C.",
      '<div class="inc-ds2-wand">' + wandParts(c.bacchetta).map(function (x) { return "<div><small>" + x[0] + "</small><b>" + esc(x[1]) + "</b></div>"; }).join("") + "</div>");
    var lv = I.d.num(c.livello), pr = I.d.profOf(c.livello);
    if (lv != null || c.forza) {
      var abil = AB.map(function (a) {
        var v = I.d.num(c[a[0]]), mo = I.d.modOf(c[a[0]]);
        return '<div class="inc-ab"><span>' + a[1] + "</span><b>" + (v == null ? "—" : v) + "</b><em>" + I.d.sgn(mo) + "</em><small>" + a[2] + "</small></div>";
      }).join("");
      part("wands", "Caratteristiche", "W.A.N.D.S. · il registro delle capacità",
        '<div class="inc-wands"><div class="inc-wands-top">' + [["Livello", lv == null ? "—" : lv, I.d.levelYear(c.livello)], ["Punti ferita", c.pf || "—", ""], ["Classe armatura", c.ca || "—", ""], ["Competenza", I.d.sgn(pr), ""], ["Corruzione", I.d.num(c.corruzione) || 0, I.d.corrTier(c.corruzione)]].map(function (x) { return "<div><b>" + esc(x[1]) + "</b><span>" + x[0] + "</span>" + (x[2] ? "<small>" + esc(x[2]) + "</small>" : "") + "</div>"; }).join("") + "</div>" +
        '<div class="inc-abs">' + abil + "</div>" +
        '<dl class="inc-wands-dl">' + [["Stile di lancio", c.stile], ["Scuola di magia", c.scuolam], ["Background", c.background]].filter(function (x) { return x[1]; }).map(function (x) { return "<div><dt>" + x[0] + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl>" +
        (c.competenze ? '<div class="inc-tags"><b>Competenze</b>' + chips(c.competenze) + "</div>" : "") + (c.talenti ? '<div class="inc-tags"><b>Talenti</b>' + chips(c.talenti) + "</div>" : "") + (c.doni ? '<div class="inc-tags"><b>Doni</b>' + chips(c.doni) + "</div>" : "") + "</div>");
    }
    var KICK = { aspetto: "Come lo si riconosce", carattere: "Come si comporta", storia: "Da dove viene", legami: "Chi conta per lui o per lei", poteri: "Ciò che sa fare", curiosita: "Dettagli sparsi" };
    c.order.forEach(function (o) {
      if (!sec[o[0]] || o[0] === "inventario") return;
      part(o[0], esc(o[1]), KICK[o[0]] || "Dal fascicolo", o[0] === "legami" ? bonds(sec[o[0]]) : '<div class="inc-ds2-prose">' + para(sec[o[0]]) + "</div>");
    });
    if (c.borsellino || c.inventario || sec.inventario) part("baule", "Il baule", "Borsellino e inventario",
      '<div class="inc-baule">' + (c.borsellino ? '<p class="inc-purse">' + ico("coin", 18) + "<b>Borsellino</b> " + esc(c.borsellino) + "</p>" : "") +
      (c.inventario ? '<ul class="inc-inv">' + String(c.inventario).split(/\s*[,;]\s*/).filter(Boolean).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "") +
      (sec.inventario ? '<div class="inc-ds2-prose">' + para(sec.inventario) + "</div>" : "") +
      '<p class="inc-baule-n">Gli acquisti si fanno giocando: <a href="' + compHref("mercato") + '">il Mercato</a> elenca botteghe e prezzi.</p></div>');
    if (c.mood && c.mood.length) part("mood", "Moodboard", "Ritagli e fotografie", '<div class="inc-mood">' + c.mood.slice(0, 9).map(function (u) { return photo(u, "inc-mood-ph", ""); }).join("") + "</div>");
    var no = String(t).slice(-5);
    return '<article class="inc-ds inc-ds2' + (hk ? " h-" + hk : "") + " st-" + c.status + '">' +
      '<header class="inc-ds-h"><span>Ministero della Magia · Ufficio Registrazione della Popolazione Magica</span><span>Fascicolo N° ' + no + ' · <i class="inc-stamp">' + (I.d.statusLabel(c.status) || "Approvata") + "</i></span></header>" +
      '<div class="inc-ds2-g"><aside class="inc-ds2-side"><div class="inc-ds-ph">' + (c.ritratto ? photo(c.ritratto, "inc-ph-portrait", c.nome) : '<span class="inc-mono">' + esc(c.nome.charAt(0)) + "</span>") + '<i class="inc-clip" aria-hidden="true"></i>' + (H ? '<span class="inc-ds-house">' + H.n + "<small>" + H.v + "</small></span>" : "") + "</div>" +
      '<div class="inc-ds2-id">' + (c.alias ? "<small>detto “" + esc(c.alias) + "”</small>" : "<small>Strega o mago registrato</small>") + "<h2>" + esc(c.nome) + '</h2><p class="inc-ds-sub">' + esc(subOf(c)) + "</p></div>" +
      '<dl class="inc-ds2-facts">' + facts.map(function (x) { return "<div><dt>" + x[0] + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl>" +
      (parts.length > 1 ? '<nav class="inc-ds2-toc" aria-label="Nel fascicolo"><small class="inc-kicker">Nel fascicolo</small>' + parts.map(function (x, i) { return '<a href="#ds-' + x[0] + '"><i>' + roman(i + 1) + "</i>" + x[1] + "</a>"; }).join("") + "</nav>" : "") +
      "</aside>" + '<div class="inc-ds2-main">' + parts.map(function (x) { return x[2]; }).join("") + "</div></div></article>";
  }
  function bonds(s) {
    var rows = String(s || "").split("\n").filter(function (l) { return l.trim(); });
    return '<ul class="inc-bonds">' + rows.map(function (l) {
      var p = l.split("|");
      return p.length > 1 ? '<li><b data-bond="' + esc(p[0].trim()) + '">' + esc(p[0].trim()) + "</b><span>" + bb(p.slice(1).join("|").trim()) + "</span></li>" : "<li><span>" + bb(l) + "</span></li>";
    }).join("") + "</ul>";
  }
  function sheet(post) {
    var cell = bodyCell(post);
    if (!cell || q(".inc-ds", post)) return;
    var c = I.d.parseSheet(unHtml(cell.innerHTML));
    if (!c.nome && !c.casa) return;
    var t = tid();
    c.t = t; c.status = SHEETS[fid()] || "approvata";
    c.player = c.player || txt(q(".nick a", post));
    post.classList.add("inc-sheet-post");
    var raw = el("div", "inc-ds-raw");
    while (cell.firstChild) raw.appendChild(cell.firstChild);
    cell.innerHTML = sheetHtml(c, t);
    cell.appendChild(raw);
    cell.addEventListener("click", function (e) {
      var b = e.target.closest(".inc-ds-tabs nav button");
      if (!b) return;
      var k = b.getAttribute("data-k");
      qa(".inc-ds-tabs nav button", cell).forEach(function (x) { x.classList.toggle("on", x === b); });
      qa(".inc-ds-pane", cell).forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-k") === k); });
    });
    /* i legami che hanno una scheda diventano link */
    qa("[data-bond]", cell).forEach(function (b) {
      I.d.byName(b.getAttribute("data-bond")).then(function (x) { if (x) b.innerHTML = '<a href="/?t=' + x.t + '">' + esc(x.nome) + "</a>"; });
    });
  }

  /* ---------- prestavolti: tutti i volti dichiarati nelle schede ---------- */
  function facesPage(cell) {
    var w = d.createTreeWalker(cell, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) if (/#prestavolti/i.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/#prestavolti/gi, "");
    var host = el("section", "inc-faces", '<p class="inc-empty">Si raccolgono i volti…</p>');
    cell.appendChild(host);
    I.d.chars().then(function (l) {
      var rows = l.filter(function (c) { return c.volto && !/^da indicare$/i.test(c.volto) && c.status !== "cimitero"; }).sort(function (a, b) { return a.volto.localeCompare(b.volto); });
      host.innerHTML = '<header class="inc-sec-h"><small class="inc-kicker">Volti già in uso</small><h2>' + rows.length + (rows.length === 1 ? " volto occupato" : " volti occupati") + '</h2></header><input type="search" class="inc-faces-f" placeholder="Cerca un volto…" aria-label="Cerca un volto">' +
        '<ol class="inc-faces-l">' + rows.map(function (c) { return '<li data-n="' + esc(fold(c.volto + " " + c.nome)) + '"><b>' + esc(c.volto) + '</b><span>→ <a href="/?t=' + c.t + '">' + esc(c.nome) + "</a> · " + esc(c.player || "") + "</span></li>"; }).join("") + "</ol>";
      var inp = q(".inc-faces-f", host);
      inp.addEventListener("input", function () { var v = fold(inp.value); qa(".inc-faces-l li", host).forEach(function (li) { li.hidden = v && li.getAttribute("data-n").indexOf(v) < 0; }); });
    });
  }

  /* ---------- "Scrivi come": il codice [pg:N] nei post di gioco ---------- */
  function stampPg(ta) {
    if (!ta || !isGame(fid() || param("f"))) return;
    var cur = I.d.current();
    if (!cur || cur === "skip") return;
    var v = ta.value.replace(/^\s*\[pg[:=]\d+\]\s*\n?/i, "");
    ta.value = "[pg:" + cur + "]\n" + v;
  }
  function writeAs() {
    var f = fid() || param("f");
    if (!isGame(f) || !myId()) return;
    qa("textarea[name=Post]").forEach(function (ta) {
      if (ta.getAttribute("data-inc-who")) { var old = ta.form && q(".inc-who", ta.form); if (old) return; }
      ta.setAttribute("data-inc-who", "1");
      var form = ta.form;
      if (!form) return;
      I.d.mine().then(function (list) {
        if (!list.length || q(".inc-who", form)) return;
        var cur = I.d.current();
        if (!list.some(function (c) { return c.t === cur; })) { cur = list[0].t; I.d.setCurrent(cur); }
        var w = el("div", "inc-who", '<span>' + ico("quill", 15) + 'Scrivi come</span><select aria-label="Personaggio che scrive">' + list.map(function (c) { return '<option value="' + c.t + '"' + (c.t === cur ? " selected" : "") + ">" + esc(c.nome) + "</option>"; }).join("") + "</select><small>Il nome compare al posto del tuo nel post.</small>");
        var anchor = ta.closest("table, .editor, div") || ta;
        anchor.parentNode.insertBefore(w, anchor);
        q("select", w).addEventListener("change", function (e) { I.d.setCurrent(e.target.value); });
        var fix = function () { stampPg(ta); };
        form.addEventListener("submit", fix, true);
        qa("input[type=submit], button[type=submit], input[name=submit_post], input[name=preview]", form).forEach(function (b) {
          b.addEventListener("mousedown", fix, true);
          b.addEventListener("click", fix, true);
          b.addEventListener("keydown", fix, true);
        });
      });
    });
  }
  /* il codice non deve comparire nemmeno mentre si modifica un post */
  function cleanEditor() {
    qa("textarea[name=Post]").forEach(function (ta) {
      if (PGRE.test(ta.value) && isGame(fid() || param("f"))) {
        var m = ta.value.match(PGRE);
        if (m) I.d.setCurrent(m[1]);
      }
    });
  }
  /* acquisti: titolo precompilato dal Mercato */
  function prefill() {
    var h = decodeURIComponent((location.hash || "").replace(/^#/, ""));
    var m = h.match(/^acquisto=(.+)$/);
    if (!m) return;
    var tt = q("input[name=TopicTitle]");
    if (tt && !tt.value) tt.value = "Acquisti: " + m[1];
  }

  function topic() {
    if (d.body.id !== "topic") return;
    d.body.classList.add("inc-t-" + (isGame(fid()) ? "game" : SHEETS[fid()] ? "sheets" : "off"));
    var p0 = q(".topic li.post"), c0 = p0 && bodyCell(p0);
    if (c0 && /#compendio:[a-z]+/i.test(c0.textContent || "")) d.body.classList.add("inc-cp-page");
    topicHead();
    posts();
    var ol = q(".topic ol.List") || q(".topic");
    if (ol) new MutationObserver(function () { posts(); }).observe(ol, { childList: true, subtree: false });
    if (isGame(fid())) entryBar(q(".inc-th"));
    writeAs();
  }
  function sendPage() {
    if (!q("textarea[name=Post]") || d.body.id === "topic") return;
    d.body.classList.add("inc-send");
    cleanEditor();
    writeAs();
    prefill();
  }
  I.topic = topic; I.sendPage = sendPage;

  /* ---------- il compendio: incantesimi, pozioni, piante, creature, razze, mercato ---------- */
  var LV = function (n) { return n === 0 ? "Trucchetto" : n + "° livello"; };
  var COMPDEF = {
    incantesimi: {
      kicker: "Libro degli incantesimi, edizione 1986", title: "Incantesimi", ico: "wand",
      filters: [["sc", "Scuola"], ["lv", "Livello"]],
      key: function (x) { return { sc: x.sc, lv: x.lv === 0 ? "Trucchetti" : x.lv + "°" }; },
      sort: function (a, b) { return a.lv - b.lv || a.n.localeCompare(b.n); },
      card: function (x) {
        return '<article class="inc-cp-i"><header><h3><i>' + esc(x.n) + "</i></h3><span class=\"inc-cp-it\">" + esc(x.it || "") + "</span>" + '<em class="inc-cp-lv">' + LV(x.lv) + "</em></header>" +
          '<dl class="inc-cp-meta"><div><dt>Scuola</dt><dd>' + esc(x.sc) + "</dd></div><div><dt>Tempo</dt><dd>" + esc(x.ct) + "</dd></div><div><dt>Gittata</dt><dd>" + esc(x.r) + "</dd></div><div><dt>Durata</dt><dd>" + esc(x.du) + (x.c ? ' <i class="inc-chip">' + (x.c === "d" ? "dedizione" : "concentrazione") + "</i>" : "") + "</dd></div></dl>" +
          "<p>" + esc(x.ds) + "</p>" + (x.tg ? '<p class="inc-cp-tags">' + x.tg.split(",").map(function (t) { return '<i class="inc-chip">' + esc(t.trim()) + "</i>"; }).join("") + "</p>" : "") + "</article>";
      }
    },
    pozioni: {
      kicker: "Dal registro del maestro di Pozioni", title: "Pozioni", ico: "cauldron",
      filters: [["ra", "Rarità"], ["ty", "Tipo"]],
      key: function (x) { return { ra: x.ra, ty: x.ty }; },
      sort: function (a, b) { return RAR.indexOf(a.ra) - RAR.indexOf(b.ra) || a.n.localeCompare(b.n); },
      card: function (x) {
        return '<article class="inc-cp-i"><header><h3>' + esc(x.n) + '</h3><span class="inc-cp-it">' + esc(x.en || "") + '</span><em class="inc-cp-lv">' + esc(x.ra) + "</em></header>" +
          '<dl class="inc-cp-meta"><div><dt>Tipo</dt><dd>' + esc(x.ty) + "</dd></div><div><dt>Difficoltà</dt><dd>" + (x.lv ? x.lv + "° livello" : "a discrezione dello staff") + "</dd></div>" + (x.du ? "<div><dt>Effetto</dt><dd>" + esc(x.du) + "</dd></div>" : "") + "</dl>" +
          "<p>" + esc(x.ds) + "</p>" + (x.ing ? '<p class="inc-cp-ing"><b>Ingredienti noti</b> ' + esc(x.ing) + "</p>" : "") + "</article>";
      }
    },
    erbologia: {
      kicker: "Serre di Hogwarts, dalla prima alla sette", title: "Erbologia", ico: "leaf",
      filters: [["ty", "Tipo"], ["pe", "Pericolo"]],
      key: function (x) { return { ty: x.ty, pe: PER[x.pe] }; },
      sort: function (a, b) { return a.n.localeCompare(b.n); },
      card: function (x) {
        return '<article class="inc-cp-i"><header><h3>' + esc(x.n) + '</h3><span class="inc-cp-it">' + esc(x.la || "") + '</span><em class="inc-cp-lv">' + esc(x.ra || "") + "</em></header>" +
          '<dl class="inc-cp-meta"><div><dt>Tipo</dt><dd>' + esc(x.ty) + "</dd></div><div><dt>Pericolo</dt><dd>" + "☠".repeat(x.pe || 0) + '<span class="inc-dim">' + "☠".repeat(5 - (x.pe || 0)) + "</span> " + esc(PER[x.pe]) + "</dd></div>" + (x.dove ? "<div><dt>Dove</dt><dd>" + esc(x.dove) + "</dd></div>" : "") + "</dl>" +
          "<p>" + esc(x.ds) + "</p>" + (x.uso ? '<p class="inc-cp-ing"><b>Usi</b> ' + esc(x.uso) + "</p>" : "") + "</article>";
      }
    },
    bestiario: {
      kicker: "Classificazione del Ministero della Magia", title: "Bestiario", ico: "paw",
      filters: [["cl", "Classificazione"], ["ca", "Natura"]],
      key: function (x) { return { cl: x.cl, ca: x.ca }; },
      sort: function (a, b) { return a.cl.length - b.cl.length || a.n.localeCompare(b.n); },
      card: function (x) {
        return '<article class="inc-cp-i"><header><h3>' + esc(x.n) + '</h3><span class="inc-cp-it">' + esc(x.en || "") + '</span><em class="inc-cp-lv inc-cp-x">' + esc(x.cl) + "</em></header>" +
          '<dl class="inc-cp-meta"><div><dt>Natura</dt><dd>' + esc(x.ca) + "</dd></div><div><dt>Taglia</dt><dd>" + esc(x.sz || "—") + "</dd></div><div><dt>Grado di sfida</dt><dd>" + esc(x.cr || "a cura dello staff") + "</dd></div><div><dt>Habitat</dt><dd>" + esc(x.ha || "—") + "</dd></div></dl>" +
          "<p>" + esc(x.ds) + "</p>" + (x.no ? '<p class="inc-cp-ing"><b>Nel gioco</b> ' + esc(x.no) + "</p>" : "") + "</article>";
      }
    }
  };
  var RAR = ["Comune", "Non comune", "Rara", "Molto rara", "Leggendaria"];
  var PER = ["", "Innocua", "Fastidiosa", "Pericolosa", "Molto pericolosa", "Letale"];
  var CLS = { X: "Noiosa", XX: "Innocua, addomesticabile", XXX: "Un mago competente se la cava", XXXX: "Pericolosa: serve un esperto", XXXXX: "Ammazzamaghi: impossibile da addomesticare" };

  function listView(kind, host, data) {
    var def = COMPDEF[kind];
    var items = data.items.slice().sort(def.sort);
    var keys = items.map(def.key);
    var opts = {};
    def.filters.forEach(function (f) {
      var seen = [];
      keys.forEach(function (k) { if (k[f[0]] && seen.indexOf(k[f[0]]) < 0) seen.push(k[f[0]]); });
      opts[f[0]] = seen;
    });
    host.innerHTML = '<div class="inc-cp-f"><input type="search" placeholder="Cerca per nome o effetto…" aria-label="Cerca">' +
      def.filters.map(function (f) { return '<div class="inc-chips" data-k="' + f[0] + '"><span>' + f[1] + '</span><button class="on" data-v="">Tutti</button>' + opts[f[0]].map(function (v) { return '<button data-v="' + esc(v) + '">' + esc(kind === "bestiario" && f[0] === "cl" ? v : v) + "</button>"; }).join("") + "</div>"; }).join("") +
      '<p class="inc-cp-count"></p></div><div class="inc-cp-list">' + items.map(function (x, i) { return def.card(x).replace("<article ", '<article data-i="' + i + '" '); }).join("") + "</div>";
    var st = { q: "" }, cards = qa(".inc-cp-list > article", host);
    var txts = items.map(function (x) { return fold([x.n, x.it, x.en, x.ds, x.la, x.ing, x.uso].join(" ")); });
    var apply = function () {
      var n = 0;
      cards.forEach(function (c, i) {
        var k = keys[i], ok = (!st.q || txts[i].indexOf(st.q) > -1);
        def.filters.forEach(function (f) { if (st[f[0]] && k[f[0]] !== st[f[0]]) ok = false; });
        c.hidden = !ok;
        if (ok) n++;
      });
      q(".inc-cp-count", host).textContent = n + " su " + items.length;
    };
    host.addEventListener("click", function (e) {
      var b = e.target.closest(".inc-chips button");
      if (!b) return;
      qa("button", b.parentNode).forEach(function (x) { x.classList.toggle("on", x === b); });
      st[b.parentNode.getAttribute("data-k")] = b.getAttribute("data-v");
      apply();
    });
    q(".inc-cp-f input", host).addEventListener("input", function (e) { st.q = fold(e.target.value); apply(); });
    apply();
  }
  function razzeView(host, data) {
    host.innerHTML = data.groups.map(function (g) {
      return '<section class="inc-cp-g"><header><small class="inc-kicker">' + esc(g.k) + "</small><h3>" + esc(g.n) + "</h3>" + (g.intro ? "<p>" + esc(g.intro) + "</p>" : "") + '</header><div class="inc-cp-list">' +
        g.items.map(function (x) {
          return '<article class="inc-cp-i"><header><h3>' + esc(x.n) + "</h3>" + (x.w ? '<span class="inc-cp-it">' + esc(x.w) + "</span>" : "") + (x.lim ? '<em class="inc-cp-lv">' + esc(x.lim) + "</em>" : "") + "</header><p>" + esc(x.ds) + "</p>" + (x.req ? '<p class="inc-cp-ing"><b>Nel gioco</b> ' + esc(x.req) + "</p>" : "") + "</article>";
        }).join("") + "</div></section>";
    }).join("");
  }
  function mercatoView(host, data) {
    host.innerHTML = '<p class="inc-cp-lead">' + esc(data.intro || "") + "</p>" + '<div class="inc-shops">' + data.shops.map(function (s) {
      var href = "/?act=Post&CODE=00&f=" + s.f + "#acquisto=" + encodeURIComponent(s.n);
      return '<article class="inc-shop"><header><small class="inc-kicker">' + esc(s.where) + "</small><h3>" + esc(s.n) + "</h3><p>" + esc(s.ds) + '</p></header><table class="inc-price"><tbody>' +
        s.items.map(function (x) { return "<tr><th>" + esc(x[0]) + (x[2] ? "<small>" + esc(x[2]) + "</small>" : "") + "</th><td>" + esc(x[1]) + "</td></tr>"; }).join("") +
        '</tbody></table><a class="inc-btn" href="' + href + '">' + ico("door", 15) + "Entra e compra giocando</a></article>";
    }).join("") + "</div>" + (data.rules ? '<section class="inc-cp-g inc-cp-rules"><header><small class="inc-kicker">Come funziona</small><h3>Inventario e borsellino</h3></header>' + data.rules.map(function (r) { return "<p>" + esc(r) + "</p>"; }).join("") + "</section>" : "");
  }
  function render(kind, cell) {
    var D = window.INC_DATA || {}, data = D[kind];
    var wrap = el("section", "inc-cp inc-cp-" + kind);
    var title = { incantesimi: "Incantesimi", pozioni: "Pozioni", erbologia: "Erbologia", bestiario: "Bestiario", razze: "Razze e doni", mercato: "Mercato" }[kind] || kind;
    var icon = { razze: "star", mercato: "coin" }[kind] || (COMPDEF[kind] || {}).ico || "book";
    /* il testo scritto nel post resta sopra, come introduzione */
    var w = d.createTreeWalker(cell, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) if (/#compendio:\w+/i.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/#compendio:\w+/gi, "");
    var intro = el("div", "inc-cp-intro");
    while (cell.firstChild) intro.appendChild(cell.firstChild);
    var edit = "";
    if (isStaff()) { var post = cell.closest("li.post"), ed = post && q('a[href*="CODE=08"]', post); if (ed) edit = '<a class="inc-cp-edit" href="' + esc(ed.getAttribute("href")) + '">' + ico("quill", 13) + " Modifica la pagina</a>"; }
    var nav = '<div class="inc-cp-crumbs"><nav class="inc-crumbs"><a href="/?f=' + S.manuale + '">Il Manuale</a><i class="inc-cr-sep">\u2766</i>Compendio</nav>' + edit + "</div>" +
      '<nav class="inc-cp-tabs" aria-label="Compendio">' + COMPS.map(function (c) { return '<a href="' + compHref(c[0]) + '"' + (c[0] === kind ? ' class="on" aria-current="page"' : "") + ">" + ico(c[2], 15) + c[1] + "</a>"; }).join("") + "</nav>";
    wrap.innerHTML = nav + '<header class="inc-cp-h">' + ico(icon, 40, "inc-cp-ico") + '<small class="inc-kicker">' + esc((COMPDEF[kind] || {}).kicker || (kind === "mercato" ? "Diagon Alley, Hogsmeade e Notturn Alley" : "Dal Manuale di Incantatio")) + "</small><h2>" + esc(title) + "</h2></header>";
    wrap.appendChild(intro);
    var body = el("div", "inc-cp-body");
    wrap.appendChild(body);
    cell.appendChild(wrap);
    body.innerHTML = '<p class="inc-empty">Si sfoglia il compendio…</p>';
    needData().then(function (D) {
      var data = D[kind];
      if (!data) { body.innerHTML = '<p class="inc-empty">Il compendio non è ancora arrivato.</p>'; return; }
      body.innerHTML = "";
      if (COMPDEF[kind]) listView(kind, body, data);
      else if (kind === "razze") razzeView(body, data);
      else if (kind === "mercato") mercatoView(body, data);
      if (kind === "bestiario") body.insertAdjacentHTML("afterbegin", '<dl class="inc-cls">' + Object.keys(CLS).map(function (k) { return "<div><dt>" + k + "</dt><dd>" + CLS[k] + "</dd></div>"; }).join("") + "</dl>");
      d.dispatchEvent(new CustomEvent("inc:comp"));
    });
    return;
  }
  I.comp = { render: render };

  /* =====================================================================
     v7 · GLI STRUMENTI DELLA REDAZIONE
     la barra del Ministero, i segnalibri, il taccuino con i turni,
     l'archivio (ricerca), il bollettino, la tessera, l'albo, la posta
     ===================================================================== */
  ICO.quote = '<path d="M10 7H6.5A2.5 2.5 0 0 0 4 9.5V12h5v5H4M20 7h-3.5A2.5 2.5 0 0 0 14 9.5V12h5v5h-5"/>';
  ICO.trash = '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>';
  ICO.note = '<path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7z"/><path d="M7 3v18M10.5 8h5M10.5 12h5M10.5 16h3M4.5 7h4M4.5 12h4M4.5 17h4"/>';
  ICO.dots = '<circle cx="5.5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18.5" cy="12" r="1.2"/>';
  ICO.flag = '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>';
  ICO.chat = '<path d="M4 5h16v11H9.5L5 20v-4H4z"/><path d="M8 9h8M8 12h5"/>';
  ICO.up = '<path d="M6 15l6-6 6 6"/>';
  ICO.castle = '<path d="M4 21V10h2.5V7H9v3h1.5V4h3v6H15V7h2.5v3H20v11z"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/>';
  ICO.mail = '<path d="M3.5 6h17v12h-17z"/><path d="M3.5 6l8.5 7 8.5-7"/>';
  ICO.gear = '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>';
  ICO.out = '<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/>';

  var X = {};
  function xPool(list, n, fn) {
    var i = 0, out = new Array(list.length);
    function next() {
      if (i >= list.length) return Promise.resolve();
      var k = i++;
      return Promise.resolve().then(function () { return fn(list[k], k); }).then(function (r) { out[k] = r; }, function () {}).then(next);
    }
    var ps = [];
    for (var j = 0; j < Math.min(n, list.length); j++) ps.push(next());
    return Promise.all(ps).then(function () { return out; });
  }
  function xAvatar(src, name, cls) {
    var ini = esc(String(name || "?").trim().charAt(0).toUpperCase());
    return '<span class="inc-ava' + (cls ? " " + cls : "") + '">' + (src && !/avatar_nn/.test(src) ? '<img src="' + esc(src) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : "<b>" + ini + "</b>") + "</span>";
  }
  function xDay(t) { return t.day.charAt(0).toUpperCase() + t.day.slice(1) + " " + t.n + " " + t.m + " " + t.y; }

  /* ---------- la barra del Ministero (al posto del menu di ForumFree) ---------- */
  var XBAR = [
    [/^messenger/i, "owl", "Gufi"],
    [/^discussioni/i, "chat", "Discussioni"],
    [/^notifiche/i, "bell", "Avvisi"],
    [/^amministrazione/i, "crown", "Pannello"],
    [/^moderazione/i, "key", "Moderazione"]
  ];
  var XM = [
    [/invia nuovo messaggio/i, "quill", "Scrivi una lettera"], [/visualizza messaggi/i, "mail", "La tua posta"], [/modifica cartelle/i, "book", "Cartelle"], [/archiviazione/i, "scroll", "Archivio delle lettere"], [/rubrica/i, "users", "Rubrica"], [/blocco note/i, "note", "Appunti"],
    [/discussioni attive/i, "fire", "Discussioni attive"], [/discussioni popolari/i, "star", "Le più lette"], [/^iscrizioni/i, "bell", "Discussioni che segui"], [/centro notifiche/i, "bell", "Centro notifiche"], [/gi\S lette/i, "eye", "Segna tutto come letto"], [/le mie discussioni/i, "quill", "Le mie discussioni"], [/i miei messaggi/i, "scroll", "I miei messaggi"], [/i miei post/i, "chat", "Cronologia dei miei post"], [/newsletter/i, null], [/messaggi del sito/i, "crown", "Messaggi del sito"],
    [/^sito web/i, "gear", "Impostazioni del sito"], [/^grafica/i, "wand", "Grafica"], [/funzioni aggiuntive/i, "star", "Funzioni aggiuntive"],
    [/staff/i, "crown", "La redazione"], [/online|collegati/i, "eye", "Chi c’è al castello"], [/^utenti$/i, "users", "Utenti"], [/utenti/i, "users", "L’albo degli iscritti"]
  ];
  var XMH = { Gufi: "La gufiera", Discussioni: "Le discussioni", Albo: "L’albo", Pannello: "La redazione", Moderazione: "Moderazione", Altro: "ForumFree" };
  function xMenu(li, label) {
    var ul = q(":scope > ul", li);
    if (!ul) return;
    if (XMH[label] && !q(".inc-mb-h", ul)) ul.insertAdjacentHTML("afterbegin", '<li class="inc-mb-h">' + XMH[label] + "</li>");
    qa("li > a", ul).forEach(function (a) {
      if (a.getAttribute("data-x2")) return;
      a.setAttribute("data-x2", "1");
      var t = txt(a);
      for (var i = 0; i < XM.length; i++) if (XM[i][0].test(t)) {
        if (!XM[i][1]) { a.parentNode.classList.add("inc-mb-hide"); return; }
        a.innerHTML = ico(XM[i][1], 15) + "<span>" + esc(XM[i][2]) + "</span>";
        return;
      }
      a.insertAdjacentHTML("afterbegin", ico("seal", 15));
    });
  }
  function xDeco(li, a, icon, label) {
    li.classList.add("inc-mb-i");
    xMenu(li, label);
    a.title = label;
    var orig;
    function sync() {
      orig = q(":scope > .inc-mb-orig", a);
      if (!orig) {
        orig = d.createElement("span");
        orig.className = "inc-mb-orig";
        a.appendChild(orig);
      }
      if (!q(":scope > .inc-mb-ico", a)) a.insertAdjacentHTML("afterbegin", '<span class="inc-mb-ico">' + ico(icon, 16) + '</span><span class="inc-mb-lab">' + esc(label) + '</span><i class="inc-mb-n"></i>');
      Array.prototype.slice.call(a.childNodes).forEach(function (n) {
        if (n === orig || (n.classList && /inc-mb-(ico|lab|n)\b/.test(n.className))) return;
        orig.appendChild(n);
      });
      var m = (orig.textContent.match(/\d+/) || [])[0], nb = q(":scope > .inc-mb-n", a);
      if (nb) nb.textContent = m && +m > 0 ? (+m > 99 ? "99+" : m) : "";
      li.classList.toggle("has-n", !!(m && +m > 0));
    }
    sync();
    var mo = new MutationObserver(function () { mo.disconnect(); sync(); mo.observe(a, { childList: true, characterData: true, subtree: true }); });
    mo.observe(a, { childList: true, characterData: true, subtree: true });
  }
  function xMine(li) {
    var ul = q(":scope > ul", li);
    if (!ul) return;
    qa(":scope > li > a", ul).forEach(function (a) {
      var k = fold(txt(a)), n = /esci/.test(k) ? "out" : /notifiche dagli/.test(k) ? "bell" : /avatar|album|upload/.test(k) ? "eye" : /firma/.test(k) ? "quill" : /password/.test(k) ? "key" : /impostazioni|opzioni/.test(k) ? "gear" : "seal";
      a.insertAdjacentHTML("afterbegin", ico(n, 14));
    });
    I.d.mine().then(function (l) {
      if (!l.length) return;
      ul.insertAdjacentHTML("afterbegin", '<li class="inc-mb-h">I tuoi personaggi</li>' + l.slice(0, 8).map(function (c) {
        return '<li class="inc-mb-pg"><a href="/?t=' + c.t + '">' + xAvatar(c.ritratto, c.nome, "is-s") + esc(c.nome) + "</a></li>";
      }).join("") + '<li class="inc-mb-h">Il tuo account</li>');
    });
  }
  function xBar() {
    var mw = q(".menuwrap");
    if (!mw || mw.getAttribute("data-inc2")) return;
    mw.setAttribute("data-inc2", "1");
    if (mw.parentNode && mw.parentNode !== d.body) mw.parentNode.classList.add("inc-barwrap");
    var dt = q(".inc-mb-date", mw);
    if (dt) {
      var t = icDate(), mo = moon(t.d);
      dt.innerHTML = '<a class="inc-mb-seal" href="/" title="Prima pagina">' + ico("castle", 17) + '</a><span class="inc-mb-dates"><b>' + esc(xDay(t)) + "</b><small>" + moonSvg(mo.frac, 12) + esc(mo.name) + ' · <span class="inc-mb-clock" title="Ora nelle Highlands"></span> nelle Highlands</small></span>';
      dt.insertAdjacentHTML("afterend", '<button type="button" class="inc-mb-find" data-x="find">' + ico("search", 15) + '<span>Cerca nell’archivio della gazzetta…</span><kbd>/</kbd></button>');
      var ck = q(".inc-mb-clock", dt);
      var tick = function () { try { ck.textContent = "ore " + new Date().toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/London" }); } catch (e) {} };
      tick();
      setInterval(tick, 20000);
    }
    qa(":scope > ul > li", mw).forEach(function (li) {
      var a = li.firstElementChild;
      if (!a) return;
      var lab = txt(a), subs = qa(":scope > ul a", li).map(txt).join("|");
      if (/(^|\s)user\d+/.test(a.className || "")) {
        li.classList.add("inc-mb-me");
        a.insertAdjacentHTML("beforeend", ico("chev", 11));
        xMine(li);
        return;
      }
      if (li.classList.contains("icon")) {
        if (/rss/.test(li.className) || q(".search, form", li)) li.classList.add("inc-mb-off");
        else if (/preferiti|crea il tuo/i.test(subs)) xDeco(li, a, "dots", "Altro");
        else if (/utenti|staff|online/i.test(subs)) xDeco(li, a, "users", "Albo");
        else li.classList.add("inc-mb-off");
        return;
      }
      for (var i = 0; i < XBAR.length; i++) if (XBAR[i][0].test(lab)) { xDeco(li, a, XBAR[i][1], XBAR[i][2]); return; }
    });
  }

  d.addEventListener("keydown", function (e) {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target;
    if (t && (/^(input|textarea|select)$/i.test(t.tagName) || t.isContentEditable)) return;
    e.preventDefault();
    xFind();
  });

  /* ---------- i segnalibri: le linguette sul bordo destro della gazzetta ---------- */
  function xRail() {
    if (q(".inc-rail") || !q("#inc-mast")) return;
    var f = fid(), cp = d.body.classList.contains("inc-cp-page");
    function inS(x) { return !!f && (f === x || PARENT[f] === x); }
    var area = areaOf(f) || (PARENT[f] ? areaOf(PARENT[f]) : "");
    var items = [
      ["/", ico("castle", 17), "Prima pagina", d.body.id === "board"],
      ["/?f=" + S.bacheca, ico("scroll", 17), "Bacheca", inS(S.bacheca)],
      ["/?f=" + S.manuale, ico("book", 17), "Il Manuale", inS(S.manuale) && !cp],
      [compHref("incantesimi"), ico("wand", 17), "Il Compendio", cp],
      ["/?f=" + S.schedario, ico("seal", 17), "Lo Schedario", inS(S.schedario) || [S.approvate, S.cimitero, S.png].indexOf(f) > -1],
      ["/?f=" + S.cercasi, ico("heart", 17), "Cercasi", CERCASI.indexOf(f) > -1],
      "Luoghi"
    ].concat(Object.keys(TREE).map(function (a) {
      return ["/?f=" + TREE[a][0][0], '<b class="inc-rl-num">' + AREAS[a].num + "</b>", AREAS[a].n, area === a];
    })).concat(["Fuori", ["/?f=" + S.chiacchiere, ico("fire", 17), "Fuori dal gioco", [S.chiacchiere, S.giochi, S.alleanze, S.concluse].indexOf(f) > -1]]);
    var nav = el("nav", "inc-rail");
    nav.setAttribute("aria-label", "Segnalibri");
    nav.innerHTML = '<div class="inc-rl-list">' + items.map(function (r) {
      if (typeof r === "string") return '<span class="inc-rl-g">' + r + "</span>";
      return '<a class="inc-rl-i' + (r[3] ? " on" : "") + '" href="' + r[0] + '"' + (r[3] ? ' aria-current="page"' : "") + '><span class="inc-rl-lab">' + esc(r[2]) + '</span><span class="inc-rl-tab">' + r[1] + "</span></a>";
    }).join("") + '</div><div class="inc-rl-list inc-rl-foot">' +
      (myId() ? '<button type="button" class="inc-rl-i" data-x="nb"><span class="inc-rl-lab">Il taccuino</span><span class="inc-rl-tab">' + ico("note", 17) + '<i class="inc-rl-n"></i></span></button>' : "") +
      '<button type="button" class="inc-rl-i" data-x="find"><span class="inc-rl-lab">Archivio</span><span class="inc-rl-tab">' + ico("search", 17) + "</span></button>" +
      '<button type="button" class="inc-rl-i inc-theme"><span class="inc-rl-lab"><b>' + (isLumos() ? "Nox" : "Lumos") + '</b></span><span class="inc-rl-tab">' + ico("moon", 16, "is-moon") + ico("sun", 16, "is-sun") + "</span></button>" +
      '<button type="button" class="inc-rl-i" data-x="up"><span class="inc-rl-lab">Torna su</span><span class="inc-rl-tab">' + ico("up", 17) + "</span></button></div>";
    d.body.appendChild(nav);
    H.classList.add("inc-has-rail");
    if (myId()) idle(function () {
      xTurns().then(function (r) {
        var n = r.next.length, b = q(".inc-rl-n", nav);
        if (b) b.textContent = n ? String(n) : "";
        nav.classList.toggle("has-turn", n > 0);
      });
    }, 3000);
  }

  /* ---------- finestre: taccuino e archivio ---------- */
  function xLayer(cls, html) {
    xClose();
    var o = el("div", "inc-layer " + cls, '<div class="inc-layer-bg" data-x="close"></div><div class="inc-layer-box" role="dialog" aria-modal="true">' + html + "</div>");
    d.body.appendChild(o);
    H.classList.add("inc-layer-on");
    requestAnimationFrame(function () { requestAnimationFrame(function () { o.classList.add("on"); }); });
    return o;
  }
  function xClose() {
    qa(".inc-layer").forEach(function (o) { o.parentNode.removeChild(o); });
    H.classList.remove("inc-layer-on");
  }
  d.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && q(".inc-layer")) xClose();
  });
  d.addEventListener("click", function (e) {
    var b = e.target.closest("[data-x]");
    if (!b) return;
    var x = b.getAttribute("data-x");
    if (x === "close") xClose();
    else if (x === "nb") xNotebook();
    else if (x === "find") xFind();
    else if (x === "up") scrollTo({ top: 0, behavior: "smooth" });
    else return;
    e.preventDefault();
  });

  /* ---------- i turni: chi ha scritto, in che ordine, a chi tocca ---------- */
  function xThreads(f) {
    return api("/api.php?f=" + f).then(function (j) {
      return (j.threads || []).map(function (t) {
        var i = t.info || {};
        return { t: String(t.id), title: t.title || "", desc: t.desc || "", f: String(f), last: Date.parse(i.last && i.last.date) || 0, lastBy: (i.last && i.last.name) || "", status: i.status || "", pinned: +i.pinned || 0 };
      });
    }).catch(function () { return []; });
  }
  function xTopics(fids, key) {
    var hit = ls(key);
    if (hit && hit.list && Date.now() - hit.at < 10 * 60e3) return Promise.resolve(hit.list);
    if (X[key]) return X[key];
    X[key] = xPool(fids, 6, xThreads).then(function (r) {
      var list = [];
      r.forEach(function (x) { if (x) list = list.concat(x); });
      ls(key, { at: Date.now(), list: list });
      X[key] = null;
      return list;
    });
    return X[key];
  }
  function xGameTopics() { return xTopics(Object.keys(PLACES), "tp-game"); }
  function xAllTopics() { return xTopics(Object.keys(NAMES), "tp-all"); }
  function xByT() {
    return I.d.chars().then(function (l) { var m = {}; l.forEach(function (c) { m[c.t] = c; }); return m; });
  }
  function xTurn(tp, byT) {
    return api("/api.php?t=" + tp.t).then(function (j) {
      var msgs = j.messages || [], pages = (j.info && j.info.pages) || 1;
      var more = pages > 1 ? api("/api.php?t=" + tp.t + "&st=" + (pages - 1) * 30).then(function (k) { return k.messages || []; }).catch(function () { return []; }) : Promise.resolve([]);
      return more.then(function (m2) {
        var seen = {}, order = [], names = {}, pics = {}, last = null;
        msgs.concat(m2).forEach(function (m) {
          if (seen[m.id]) return;
          seen[m.id] = 1;
          var c = String(m.content || "").match(/\[pg:(\d+)\]/i), u = m.user || {};
          var k = c ? "pg:" + c[1] : "m:" + u.id, pc = c && byT[c[1]];
          names[k] = pc ? pc.nome : (u.nickname || "");
          pics[k] = pc ? pc.ritratto : (u.avatar || "");
          if (order.indexOf(k) < 0) order.push(k);
          last = k;
        });
        return { order: order, names: names, pics: pics, last: last, next: order.length > 1 ? order[(order.indexOf(last) + 1) % order.length] : null };
      });
    }).catch(function () { return null; });
  }
  function xTurns(force) {
    var me = myId();
    if (!me) return Promise.resolve({ next: [], wait: [] });
    var hit = ls("turns");
    if (!force && hit && hit.me === me && Date.now() - hit.at < 10 * 60e3) return Promise.resolve(hit);
    if (X.turns) return X.turns;
    X.turns = Promise.all([I.d.mine(), xGameTopics(), xByT()]).then(function (r) {
      var keys = {};
      r[0].forEach(function (c) { keys["pg:" + c.t] = 1; });
      keys["m:" + me] = 1;
      var cand = r[1].filter(function (tp) { return tp.status !== "closed" && Date.now() - tp.last < 150 * 864e5; }).sort(function (a, b) { return b.last - a.last; }).slice(0, 40);
      return xPool(cand, 5, function (tp) { return xTurn(tp, r[2]); }).then(function (res) {
        var out = { me: me, at: Date.now(), next: [], wait: [] };
        res.forEach(function (tr, i) {
          if (!tr || !tr.order.some(function (k) { return keys[k]; })) return;
          var tp = cand[i];
          var row = { t: tp.t, title: tp.title, f: tp.f, last: tp.last, lastName: tr.names[tr.last] || "", nextName: tr.names[tr.next] || "", nextPic: tr.pics[tr.next] || "", n: tr.order.length };
          if (tr.next && keys[tr.next]) out.next.push(row);
          else out.wait.push(row);
        });
        ls("turns", out);
        X.turns = null;
        return out;
      });
    }).catch(function () { X.turns = null; return { next: [], wait: [] }; });
    return X.turns;
  }
  function xTurnRow(r, mine) {
    return '<a class="inc-nb-row' + (mine ? " is-mine" : "") + '" href="/?t=' + r.t + '&view=getlastpost">' + xAvatar(r.nextPic, r.nextName, "is-s") +
      "<span><b>" + esc(r.title) + "</b><small>" + esc(NAMES[r.f] || "") + " · ultimo: " + esc(r.lastName || "—") + " · " + esc(ago(r.last)) + "</small>" +
      '<em>' + (mine ? "Tocca a " + esc(r.nextName || "te") : r.n < 2 ? "Aspetta un compagno di scena" : "Tocca a " + esc(r.nextName || "qualcun altro")) + "</em></span></a>";
  }
  /* il giro nella discussione di gioco */
  function xTopicTurn() {
    var t = tid(), f = fid();
    if (!t || !isGame(f) || q(".inc-turn")) return;
    var anchor = q(".inc-entry") || q(".inc-th");
    if (!anchor) return;
    var bar = el("div", "inc-turn", '<span class="inc-turn-k">' + ico("flag", 14) + "Il giro</span><span class=\"inc-turn-o\">Si contano i turni…</span>");
    anchor.parentNode.insertBefore(bar, anchor.nextSibling);
    xByT().then(function (byT) { return xTurn({ t: t }, byT); }).then(function (tr) {
      if (!tr || !tr.order.length) { bar.parentNode.removeChild(bar); return; }
      q(".inc-turn-o", bar).innerHTML = tr.order.map(function (k) {
        return '<span class="inc-turn-p' + (k === tr.next ? " is-next" : "") + (k === tr.last ? " is-last" : "") + '">' + xAvatar(tr.pics[k], tr.names[k], "is-s") + esc(tr.names[k] || "?") + "</span>";
      }).join('<i class="inc-turn-sep">' + ico("arrow", 12) + "</i>") +
        '<span class="inc-turn-now">' + (tr.next ? "Tocca a <b>" + esc(tr.names[tr.next]) + "</b>" : "Si aspetta un compagno di scena") + "</span>";
    });
  }

  /* ---------- il taccuino ---------- */
  function xNotebook() {
    var t = icDate();
    var o = xLayer("inc-nb", '<header class="inc-nb-h"><small class="inc-kicker">' + esc(xDay(t)) + '</small><h2>Il taccuino</h2><p>Le tue giocate, i turni e i tuoi personaggi.</p><button type="button" class="inc-layer-x" data-x="close" aria-label="Chiudi">' + ico("x", 18) + "</button></header>" +
      '<div class="inc-nb-body"><section class="inc-nb-s"><h3>' + ico("flag", 15) + 'Tocca a te</h3><div class="inc-nb-turn"><p class="inc-empty">Si contano i turni…</p></div></section>' +
      '<section class="inc-nb-s"><h3>' + ico("hourglass", 15) + 'In attesa degli altri</h3><div class="inc-nb-wait"></div></section>' +
      '<section class="inc-nb-s"><h3>' + ico("seal", 15) + 'I tuoi personaggi</h3><div class="inc-nb-pgs"></div></section>' +
      '<nav class="inc-nb-links"><a href="/?act=Post&CODE=00&f=' + S.schedario + '">' + ico("quill", 14) + "Consegna una scheda</a>" + (I.MODELLO ? '<a href="/?t=' + I.MODELLO + '">' + ico("scroll", 14) + "Il modello</a>" : "") + (I.PRESTAVOLTI ? '<a href="/?t=' + I.PRESTAVOLTI + '">' + ico("mask", 14) + "Prestavolti</a>" : "") + '<a href="/?f=' + S.cercasi + '">' + ico("heart", 14) + "Cercasi</a></nav></div>");
    I.d.mine().then(function (l) {
      q(".inc-nb-pgs", o).innerHTML = l.length ? l.map(function (c) {
        return '<a class="inc-nb-pg" href="/?t=' + c.t + '">' + xAvatar(c.ritratto, c.nome) + "<span><b>" + esc(c.nome) + "</b><small>" + esc(I.d.subOf(c)) + "</small></span></a>";
      }).join("") : '<p class="inc-empty">Nessuna scheda approvata, per ora. Il modello è qui sotto.</p>';
    });
    xTurns().then(function (r) {
      q(".inc-nb-turn", o).innerHTML = r.next.length ? r.next.map(function (x) { return xTurnRow(x, true); }).join("") : '<p class="inc-empty">Nessuna giocata ti aspetta. Un buon momento per aprirne una.</p>';
      q(".inc-nb-wait", o).innerHTML = r.wait.length ? r.wait.map(function (x) { return xTurnRow(x, false); }).join("") : '<p class="inc-empty">Niente in sospeso.</p>';
    });
  }

  /* ---------- l'archivio: la ricerca della gazzetta ---------- */
  function xFindPool() {
    if (X.pool) return X.pool;
    X.pool = needData().then(xFindPool2);
    return X.pool;
  }
  function xFindPool2(D) {
    var items = [];
    [["incantesimi", "Incantesimi"], ["pozioni", "Pozioni"], ["erbologia", "Erbologia"], ["bestiario", "Bestiario"]].forEach(function (k) {
      ((D[k[0]] || {}).items || []).forEach(function (x) {
        var sub = [x.it, x.sc, x.cl, x.tipo, x.t].filter(function (v) { return v && typeof v === "string"; }).slice(0, 2).join(" · ");
        items.push({ g: "Compendio", n: x.n, s: k[1] + (sub ? " · " + sub : ""), h: compHref(k[0]) + "#q=" + encodeURIComponent(x.n), k: fold([x.n, x.it, x.en, x.ds, x.d].join(" ")) });
      });
    });
    ((D.mercato || {}).shops || []).forEach(function (s) {
      var nm = s.n || s.name || "";
      if (nm) items.push({ g: "Compendio", n: nm, s: "Mercato", h: compHref("mercato"), k: fold(nm + " " + (s.d || s.ds || "")) });
    });
    Object.keys(NAMES).forEach(function (f) {
      items.push({ g: "Luoghi e sezioni", n: NAMES[f], s: isGame(f) ? ((AREAS[areaOf(f)] || {}).n || "Luogo di gioco") : "Fuori dal gioco", h: "/?f=" + f, k: fold(NAMES[f]) });
    });
    return Promise.all([I.d.chars().catch(function () { return []; }), xAllTopics().catch(function () { return []; })]).then(function (r) {
      r[0].forEach(function (c) {
        items.push({ g: "Personaggi", n: c.nome, s: [I.d.subOf(c), I.d.statusLabel(c.status)].filter(Boolean).join(" · "), h: "/?t=" + c.t, img: c.ritratto || "", k: fold([c.nome, c.alias, c.casa, c.occupazione, c.volto, c.player].join(" ")) });
      });
      r[1].forEach(function (t) {
        items.push({ g: "Discussioni", n: t.title, s: (NAMES[t.f] || "") + (t.desc ? " · " + t.desc : ""), h: "/?t=" + t.t, k: fold(t.title + " " + t.desc) });
      });
      return items;
    });
  }
  function xMark(s, qy) {
    var f = fold(s), i = qy ? f.indexOf(qy) : -1;
    if (i < 0) return esc(s);
    return esc(s.slice(0, i)) + "<mark>" + esc(s.slice(i, i + qy.length)) + "</mark>" + esc(s.slice(i + qy.length));
  }
  function xFind(pre) {
    var o = xLayer("inc-fd", '<header class="inc-fd-h"><small class="inc-kicker">L’archivio della gazzetta</small><label class="inc-fd-in">' + ico("search", 20) + '<input type="search" autocomplete="off" placeholder="Un nome, un incantesimo, un luogo, una discussione…" aria-label="Cerca"></label><button type="button" class="inc-layer-x" data-x="close" aria-label="Chiudi">' + ico("x", 18) + '</button></header><div class="inc-fd-r"><p class="inc-fd-tip">Personaggi, compendio, luoghi e discussioni: basta qualche lettera.</p></div>');
    var inp = q("input", o), res = q(".inc-fd-r", o), timer = 0;
    var ORDER = ["Personaggi", "Discussioni", "Compendio", "Luoghi e sezioni"];
    function run() {
      var qy = fold(inp.value);
      if (qy.length < 2) { res.innerHTML = '<p class="inc-fd-tip">Personaggi, compendio, luoghi e discussioni: basta qualche lettera.</p>'; return; }
      res.innerHTML = '<p class="inc-fd-tip">Si sfogliano gli archivi…</p>';
      xFindPool().then(function (items) {
        if (fold(inp.value) !== qy) return;
        var words = qy.split(/\s+/), by = {};
        items.forEach(function (x) {
          if (!words.every(function (w) { return x.k.indexOf(w) > -1; })) return;
          x.sc = fold(x.n).indexOf(words[0]) === 0 ? 0 : fold(x.n).indexOf(words[0]) > -1 ? 1 : 2;
          (by[x.g] = by[x.g] || []).push(x);
        });
        var html = ORDER.filter(function (g) { return by[g]; }).map(function (g) {
          var l = by[g].sort(function (a, b) { return a.sc - b.sc || a.n.localeCompare(b.n); });
          return '<section class="inc-fd-g"><h3>' + g + " <small>" + l.length + "</small></h3>" + l.slice(0, 7).map(function (x) {
            return '<a class="inc-fd-i" href="' + x.h + '">' + (g === "Personaggi" ? xAvatar(x.img, x.n, "is-s") : "") + "<span><b>" + xMark(x.n, words[0]) + "</b><small>" + esc(x.s) + "</small></span>" + ico("arrow", 14) + "</a>";
          }).join("") + "</section>";
        }).join("");
        res.innerHTML = html || '<p class="inc-fd-tip">Nessuna traccia negli archivi. Prova con un’altra parola.</p>';
      });
    }
    inp.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(run, 140); });
    inp.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { var a = q(".inc-fd-i", res); if (a) location.href = a.getAttribute("href"); }
    });
    setTimeout(function () { inp.focus(); }, 60);
    xFindPool();
    if (pre) { inp.value = pre; run(); }
  }
  function xFindHook() {
    qa("form.inc-find").forEach(function (f) {
      if (f.getAttribute("data-x2")) return;
      f.setAttribute("data-x2", "1");
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var i = q("input[type=search]", f);
        xFind(i ? i.value : "");
        if (i) i.value = "";
      });
    });
    /* nel compendio: #q=nome apre la voce cercata */
    var m = location.hash.match(/^#q=(.+)/);
    if (m) d.addEventListener("inc:comp", function () {
      var inp = q(".inc-cp-f input");
      if (inp) {
        inp.value = decodeURIComponent(m[1]);
        inp.dispatchEvent(new Event("input", { bubbles: true }));
        var w = q(".inc-cp-f");
        if (w) setTimeout(function () { w.scrollIntoView({ block: "start" }); scrollBy(0, -90); }, 200);
      }
    }, { once: true });
  }

  /* ---------- il bollettino (al posto delle statistiche di ForumFree) ---------- */
  function xMembers() {
    var hit = ls("mem");
    if (hit && hit.at > Date.now() - 15 * 60e3) return Promise.resolve(hit.users);
    return getDoc("/?act=Members&max_results=100&sort_key=posts&sort_order=desc").then(function (doc) {
      var ids = qa(".members .big_list > li", doc).map(function (li) { return (li.className.match(/box_m(\d+)/) || [])[1]; }).filter(Boolean).slice(0, 120);
      var chunks = [];
      for (var i = 0; i < ids.length; i += 40) chunks.push(ids.slice(i, i + 40));
      return Promise.all(chunks.map(function (c) { return api("/api.php?mid=" + c.join(",")).catch(function () { return {}; }); }));
    }).then(function (res) {
      var users = [];
      res.forEach(function (o) {
        Object.keys(o || {}).forEach(function (k) {
          var u = o[k];
          if (/^m\d+$/.test(k) && u && u.id && !+u.banned) users.push({ id: String(u.id), nick: u.nickname, ava: u.avatar || "", grp: (u.group && u.group.name) || "", cls: (u.group && u.group["class"]) || "", act: Date.parse(u.lastActivity || u.lastVisit) || 0, on: /online/i.test(u.status || ""), reg: Date.parse(u.registration) || 0, msg: u.messages || 0 });
        });
      });
      ls("mem", { at: Date.now(), users: users });
      return users;
    }).catch(function () { return []; });
  }
  function xPerson(u, sub) {
    return '<a class="inc-bul-p" href="/?act=Profile&MID=' + esc(u.id) + '">' + xAvatar(u.ava, u.nick) + "<span><b>" + esc(u.nick) + "</b><small>" + esc(sub || u.grp || "") + "</small></span></a>";
  }
  function xMedal(u, sub) {
    return '<a class="inc-bul-m" href="/?act=Profile&MID=' + esc(u.id) + '" title="' + esc(u.nick + (sub ? " · " + sub : "")) + '">' + xAvatar(u.ava, u.nick) + "<b>" + esc(u.nick) + "</b>" + (sub ? "<small>" + esc(sub) + "</small>" : "") + "</a>";
  }
  function xBulletin() {
    if (d.body.id !== "board" || q(".inc-bul")) return;
    var top = q("li.skin_tbl.top"), bot = q("li.skin_tbl.bottom");
    if (!top && !bot) return;
    var on = top ? qa("ol.users > li > a", top).map(function (a) { return { id: ((a.getAttribute("href") || "").match(/MID=(\d+)/i) || [])[1] || "", nick: txt(a), ava: "" }; }) : [];
    function num(sel) { var e = top ? q(sel + " b", top) : null; return e ? txt(e) : "0"; }
    var st = bot ? txt(q(".zz", bot) || bot) : "";
    function grab(re) { var m = st.match(re); return m ? m[1] : "—"; }
    var rec = st.match(/stato di\s*(\d+)\s*il\s*([\d/]+)/i), lastA = bot ? q(".lastreg a", bot) : null, topA = bot ? q("#top a", bot) : null;
    var legend = top ? qa("dl.groups a", top).map(txt).filter(Boolean) : [];
    if (!legend.length && top) { var dd = q("dl.groups dd", top); if (dd) legend = txt(dd).split(/[\],]+/).map(function (x) { return x.trim(); }).filter(Boolean); }
    var nums = [[grab(/([\d.]+)\s*messaggi/i), "messaggi"], [grab(/([\d.]+)\s*discussioni/i), "discussioni"], [grab(/([\d.]+)\s*utenti/i), "iscritti"], [grab(/([\d.]+)\s*visite totali/i), "visite"], [grab(/([\d.]+)\s*visite mensili/i), "questo mese"]];
    var sec = el("section", "inc-bul");
    sec.innerHTML = '<header class="inc-sec-h"><small class="inc-kicker">Ultima pagina</small><h2>Il bollettino</h2><p>Chi c’è al castello, chi è passato di qui, chi è appena arrivato, e i numeri della gazzetta.</p></header>' +
      '<div class="inc-bul-band">' + nums.map(function (n) { return "<div><b>" + esc(n[0]) + "</b><span>" + n[1] + "</span></div>"; }).join('<i aria-hidden="true">❦</i>') + "</div>" +
      '<p class="inc-bul-rec">' + (rec ? "Record di presenze: <b>" + esc(rec[1]) + "</b> il " + esc(rec[2]) : "") + (topA ? (rec ? " · " : "") + 'Top Forum: <a href="' + esc(topA.href) + '" target="_blank" rel="nofollow">' + esc(txt(q("b", topA) || topA)) + "</a>" : "") + "</p>" +
      '<div class="inc-bul-g4">' +
      '<article class="inc-bul-c"><h3><i class="inc-bul-dot"></i>Al castello adesso<small>' + on.length + '</small></h3><div class="inc-bul-meds" data-now>' + (on.length ? on.map(function (u) { return xMedal(u, "qui ora"); }).join("") : '<p class="inc-empty">Corridoi vuoti. Si sentono solo i ritratti.</p>') + "</div>" +
      '<p class="inc-bul-sub">' + esc(num(".online_guests")) + " visitatori · " + esc(num(".online_anon")) + ' sotto il mantello dell’invisibilità · <a href="/?act=Online">chi c’è e dove</a></p></article>' +
      '<article class="inc-bul-c"><h3>' + ico("hourglass", 15) + 'Passati di qui<small>7 giorni</small></h3><div class="inc-bul-ppl" data-week><p class="inc-empty">Si leggono le firme sul registro…</p></div></article>' +
      '<article class="inc-bul-c inc-bul-newc"><h3>' + ico("seal", 15) + 'Ultima scheda approvata</h3><div data-newpg><p class="inc-empty">Si cerca il sigillo più fresco…</p></div>' +
      (lastA ? '<p class="inc-bul-sub">Ultimo iscritto alla gazzetta: <a href="' + esc(lastA.getAttribute("href")) + '">' + esc(txt(lastA)) + "</a></p>" : "") + "</article>" +
      '<article class="inc-bul-c"><h3>' + ico("crown", 15) + 'Le Case</h3><div class="inc-bul-houses" data-houses></div><h3>' + ico("quill", 15) + 'La redazione</h3><div class="inc-bul-meds is-staff" data-staff></div>' +
      (legend.length ? '<p class="inc-bul-leg">' + legend.map(function (g) { return "<span>" + esc(g) + "</span>"; }).join("") + "</p>" : "") + "</article></div>";
    var anc = top || bot;
    while (anc.parentNode && anc.parentNode !== d.body && !(anc.parentNode.classList && anc.parentNode.classList.contains("container"))) anc = anc.parentNode;
    anc.parentNode.insertBefore(sec, anc.nextSibling);
    [top, bot].forEach(function (b) { if (b) b.classList.add("inc-ff-off"); });
    I.d.chars().then(function (l) {
      var live = l.filter(function (c) { return c.status === "approvata" || c.status === "png"; });
      var by = {}, max = 1;
      live.forEach(function (c) { var k = houseKey(c.casa) || "altri"; by[k] = (by[k] || 0) + 1; });
      var rows = Object.keys(HOUSES).filter(function (k, i) { return i < 4 || by[k]; }).map(function (k) { return [HOUSES[k].n, by[k] || 0, k]; }).concat(by.altri ? [["Senza Casa", by.altri, "altri"]] : []);
      rows.forEach(function (r) { if (r[1] > max) max = r[1]; });
      q("[data-houses]", sec).innerHTML = rows.map(function (r) { return '<div class="inc-bul-h h-' + r[2] + '"><span>' + esc(r[0]) + '</span><i><em style="width:' + Math.round(r[1] / max * 100) + '%"></em></i><b>' + r[1] + "</b></div>"; }).join("");
      var nw = l.filter(function (c) { return c.status === "approvata"; }).sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); })[0];
      q("[data-newpg]", sec).innerHTML = nw ? '<a class="inc-bul-pg" href="/?t=' + nw.t + '">' + (nw.ritratto ? photo(nw.ritratto, "inc-ph-portrait", nw.nome) : '<span class="inc-mono">' + esc(nw.nome.charAt(0)) + "</span>") + "<span><b>" + esc(nw.nome) + "</b><small>" + esc(I.d.subOf(nw)) + "</small><em>interpretato da " + esc(nw.player || "—") + "</em></span></a>" : '<p class="inc-empty">Nessun sigillo, per ora.</p>';
    });
    xMembers().then(function (users) {
      var byId = {};
      users.forEach(function (u) { byId[u.id] = u; });
      var now = q("[data-now]", sec);
      if (on.length) now.innerHTML = on.map(function (u) { var x = byId[u.id] || u; return xMedal(x, "qui ora"); }).join("");
      var week = users.filter(function (u) { return u.on || Date.now() - u.act < 7 * 864e5; }).sort(function (a, b) { return b.act - a.act; });
      q("[data-week]", sec).innerHTML = week.length ? week.slice(0, 12).map(function (u) { return xPerson(u, u.on ? "qui ora" : ago(u.act)); }).join("") : '<p class="inc-empty">Nessuno, questa settimana.</p>';
      var staff = users.filter(function (u) { return /staff|ammin|moder|admin/i.test(u.grp); });
      q("[data-staff]", sec).innerHTML = staff.length ? staff.map(function (u) { return xMedal(u, u.grp); }).join("") : '<p class="inc-empty">La redazione è fuori a pranzo.</p>';
    });
  }

  /* ---------- l'indice della gazzetta (al posto delle categorie di ForumFree) ---------- */
  function xIndex() {
    if (d.body.id !== "board" || q(".inc-idx")) return;
    var board = q(".board");
    if (!board) return;
    var cats = qa(":scope > li.skin_tbl", board).filter(function (li) { return !li.classList.contains("inc-cat-game") && q(".big_list > li", li); });
    if (!cats.length) return;
    var page = 1;
    var html = cats.map(function (cat) {
      var rows = qa(".big_list > li", cat).map(function (r) {
        var a = q(".bb h3 a", r);
        if (!a) return "";
        var f = ((a.getAttribute("href") || "").match(/f=(\d+)/) || [])[1] || "";
        var desc = txt(q(".desc", r)), subs = qa(".subs dd a", r), off = OFF[f];
        var tp = txt(q(".topics em", r)) || "0", rp = txt(q(".replies em", r)) || "0";
        var lw = q(".zz .where a", r), lu = q(".zz .who a", r), lt = txt(q(".zz .when", r)).replace(/,.*$/, "");
        var unread = /(^|\s)on(\s|$)/.test(r.className);
        page++;
        return '<article class="inc-idx-r' + (unread ? " is-new" : "") + '">' +
          '<a class="inc-idx-ph" href="/?f=' + f + '">' + (off ? photo(off[0], "", NAMES[f] || txt(a)) : "") + '<span class="inc-idx-pg">pag. ' + roman(page) + "</span></a>" +
          '<div class="inc-idx-b"><h4><a href="/?f=' + f + '">' + esc(txt(a)) + "</a>" + (unread ? '<i class="inc-idx-new">Novità</i>' : "") + "</h4>" +
          (off ? '<p class="inc-idx-line">' + esc(off[1]) + "</p>" : "") + (desc ? '<p class="inc-idx-desc">' + esc(desc) + "</p>" : "") +
          (subs.length ? '<p class="inc-idx-subs">' + subs.map(function (x) { return '<a href="' + esc(x.getAttribute("href")) + '">' + esc(txt(x)) + "</a>"; }).join("") + "</p>" : "") +
          '<footer class="inc-idx-f"><span><b>' + esc(tp) + "</b> discussioni</span><span><b>" + esc(rp) + "</b> risposte</span>" +
          (lw ? '<span class="inc-idx-last">' + ico("quill", 13) + '<a href="' + esc(lw.getAttribute("href")) + '">' + esc(txt(lw)) + "</a><small>" + esc(lt) + (lu ? " · " + esc(txt(lu)) : "") + "</small></span>" : '<span class="inc-idx-last"><small>Ancora nessuna discussione</small></span>') +
          "</footer></div></article>";
      }).join("");
      return '<section class="inc-idx-cat"><h3><span>' + esc(txt(q("h2", cat))) + '</span></h3><div class="inc-idx-g">' + rows + "</div></section>";
    }).join("");
    var sec = el("section", "inc-idx", '<header class="inc-sec-h"><small class="inc-kicker">Fuori dal gioco</small><h2>Indice della gazzetta</h2><p>Annunci, regole, schede, legami e tutto ciò che sta fuori dai personaggi.</p></header>' + html);
    var oldH = q(".inc-index-h");
    if (oldH) oldH.parentNode.removeChild(oldH);
    board.parentNode.insertBefore(sec, board);
    cats.forEach(function (c) { c.classList.add("inc-ff-off"); });
    board.classList.add("inc-board-off");
  }

  /* ---------- le fotografie si muovono solo quando si vedono ---------- */
  function xLive() {
    if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle("is-live", e.isIntersecting); }); }, { rootMargin: "40px" });
    qa(".inc-photo.inc-sh-ph, .inc-photo.inc-th-ph, .inc-photo.inc-front-ph").forEach(function (p) { io.observe(p); });
  }

  /* ---------- la tessera del profilo ---------- */
  function xProfile() {
    if (!/^profile$/i.test(param("act"))) return;
    var p = q(".profile");
    if (!p || p.getAttribute("data-inc2")) return;
    p.setAttribute("data-inc2", "1");
    var heads = { tab1: "Anagrafe", tab2: "Nel registro", tab3: "Gufi e contatti", tab4: "Firma", tab5: "Tracker", tab102: "Chi ha sfogliato la tessera" };
    var open = function () {
      qa(".main_list > li.list", p).forEach(function (li) {
        li.classList.remove("nascosta");
        li.style.display = "";
        if (heads[li.id] && !q(".inc-pf-h", li)) li.insertAdjacentHTML("afterbegin", '<h3 class="inc-pf-h">' + heads[li.id] + "</h3>");
      });
      xIcons(p);
    };
    open();
    setTimeout(open, 1200);
    setTimeout(open, 3500);
    var left = q(".skin_tbl > .left", p), grp = q(".profile-group dd", p), mid = param("MID");
    if (left && !q(".inc-pf-k", left)) {
      left.insertAdjacentHTML("afterbegin", '<small class="inc-kicker inc-pf-k">Tessera n° ' + esc(String(mid).slice(-5)) + "</small>");
      var h2 = q("h2", left);
      if (grp && h2) h2.insertAdjacentHTML("afterend", '<span class="inc-pf-grp">' + esc(txt(grp)) + "</span>");
      if (mid && mid !== myId()) left.insertAdjacentHTML("beforeend", '<a class="inc-pf-owl" href="/?act=Msg&CODE=04&MID=' + esc(mid) + '">' + ico("owl", 15) + "Manda un gufo</a>");
    }
  }

  /* ---------- icone di ForumFree sostituite ---------- */
  var XI = [[/cancella|elimina|delete/i, "trash"], [/modifica|edit/i, "quill"], [/cita|quote/i, "quote"], [/^mp$|messaggio privato|p_msg|^msg$/i, "mail"], [/contatti|contact/i, "users"], [/member_posts|messaggi/i, "scroll"], [/profilo|profile/i, "seal"], [/email/i, "mail"]];
  function xIcons(root) {
    qa(".mini_buttons img, .title2 .lt img, .u_status img, #online_link img, .profile .left img.member_posts_img", root).forEach(function (img) {
      if (img.getAttribute("data-x2")) return;
      img.setAttribute("data-x2", "1");
      var a = img.closest("a"), k = [img.alt, img.className, img.getAttribute("src"), a ? txt(a) : ""].join(" ");
      for (var i = 0; i < XI.length; i++) if (XI[i][0].test(img.alt || "") || XI[i][0].test(k)) {
        img.insertAdjacentHTML("beforebegin", ico(XI[i][1], 14, "inc-ffi"));
        break;
      }
      img.style.display = "none";
    });
  }

  /* ---------- liste di servizio: albo degli iscritti, chi c'è ---------- */
  function xLists() {
    var b = d.body;
    var act = fold(param("act"));
    if (act === "members" || act === "online") {
      b.classList.add("inc-albo");
      var host = q(".members, .online") || q(".skin_tbl");
      var h = host && q("h2.mtitle", host);
      if (host && !q(".inc-albo-h", d)) {
        var head = el("header", "inc-sec-h inc-albo-h", act === "members" ? '<small class="inc-kicker">Ufficio anagrafe della gazzetta</small><h2>L’albo degli iscritti</h2><p>Tutti i maghi e le streghe che firmano queste pagine.</p>' : '<small class="inc-kicker">In questo momento</small><h2>Chi c’è al castello</h2><p>Chi sta leggendo, e quale pagina ha aperto.</p>');
        host.parentNode.insertBefore(head, host);
        if (h) h.closest("table") && (h.closest("table").style.display = "none");
      }
    }
  }

  /* ---------- la posta (Messenger) e il pannello dell'utente ---------- */
  function xPost() {
    var id = d.body.id;
    if (id !== "msg" && id !== "usercp" && !/usercp/i.test(param("act"))) return;
    d.body.classList.add("inc-cpanel");
    var cp = q(".cp") || q(".container > .skin_tbl");
    if (!cp || q(".inc-cp-h")) return;
    var isMsg = id === "msg" || /msg/i.test(param("act"));
    var head = el("header", "inc-sec-h inc-cp-h", isMsg ? '<small class="inc-kicker">La gufiera privata</small><h2>La tua posta</h2><p>Lettere sigillate, avvisi e la tua rubrica.</p>' : '<small class="inc-kicker">Ufficio registrazioni</small><h2>Il tuo fascicolo</h2><p>Profilo, avatar, firma e impostazioni del tuo account.</p>');
    cp.parentNode.insertBefore(head, cp);
  }

  /* ---------- risultati di ricerca: il BBCode e il codice del personaggio ---------- */
  function xSearchPage() {
    if (fold(param("act")) !== "search") return;
    d.body.classList.add("inc-results");
    qa("li.post td").forEach(function (td) {
      if (q("td", td)) return;
      if (/\[pg:\d+\]/i.test(td.innerHTML)) td.innerHTML = td.innerHTML.replace(/\[pg:\d+\]\s*(<br\s*\/?>)?/gi, "");
      I.d.bbNode(td);
    });
  }

  /* ---------- avvio degli strumenti ---------- */
  function tools() {
    safe(xBar, "barra2");
    safe(xRail, "segnalibri");
    safe(xFindHook, "archivio");
    safe(xIndex, "indice");
    safe(xBulletin, "bollettino");
    safe(xLive, "foto");
    safe(xProfile, "tessera");
    safe(xLists, "albo");
    safe(xPost, "posta");
    safe(xTopicTurn, "giro");
    safe(xSearchPage, "ricerca");
    safe(function () { xIcons(d); }, "icone");
  }
  I.x = { find: xFind, notebook: xNotebook, turns: xTurns, members: xMembers };

  /* ---------- profilo: i personaggi del giocatore ---------- */
  function profile() {
    if (!/^profile$/i.test(param("act"))) return;
    var mid = param("MID");
    if (!mid) return;
    d.body.classList.add("inc-profile");
    var host = el("section", "inc-prof-pgs", '<header class="inc-sec-h"><small class="inc-kicker">Dietro la bacchetta</small><h2>I personaggi</h2></header><div class="inc-reg-g"><p class="inc-empty">Si sfoglia il registro…</p></div>');
    var anchor = q(".profile") || q(".container .skin_tbl");
    if (!anchor) return;
    anchor.parentNode.insertBefore(host, anchor.nextSibling);
    I.d.chars(function (c) { return c.mid === mid; }).then(function (l) {
      q(".inc-reg-g", host).innerHTML = l.length ? l.map(regCard).join("") : '<p class="inc-empty">Nessuna scheda, per ora.</p>';
    });
  }
  /* ---------- pagine di servizio: ricerca, membri, errori ---------- */
  function misc() {
    var act = fold(param("act"));
    if (act) d.body.classList.add("inc-act-" + act.replace(/[^a-z]/g, ""));
    /* link "torna su" */
    var up = el("button", "inc-up", ico("chev", 18));
    up.type = "button";
    up.setAttribute("aria-label", "Torna in cima");
    up.addEventListener("click", function () { scrollTo({ top: 0, behavior: "smooth" }); });
    d.body.appendChild(up);
    addEventListener("scroll", function () { up.classList.toggle("on", scrollY > 900); }, { passive: true });
  }

  function init() {
    if (I.ready) return;
    I.ready = true;
    H.classList.add("inc-skin");
    if (!H.classList.contains("inc-lumos")) H.classList.add("inc-nox");
    safe(menubar, "barra");
    safe(masthead, "testata");
    safe(home, "home");
    safe(forum, "sezione");
    safe(topic, "discussione");
    safe(sendPage, "modulo");
    safe(profile, "profilo");
    safe(misc, "varie");
    safe(footer, "piede");
    tools();
    d.body.classList.add("inc-ready");
    /* il registro si aggiorna in silenzio */
    setTimeout(function () { I.d.index(); }, 1200);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init);
  else init();
})();
