/* Incantatio - incantatiogdr.forumfree.it - v11 Il Pensatoio */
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
  var DATA_SRC = (function () { var s = d.currentScript && d.currentScript.src; if (window.INC && window.INC.DATA) return window.INC.DATA; return s ? s.replace(/(pensatoio\/pz|inc)(\.min)?\.js(\?.*)?$/, "inc-data.js") : ""; })();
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
  function insertTop(node) {
    var c = q(".container");
    if (!c) { d.body.appendChild(node); return; }
    var a = q("#ffHtmlLogoEnd", c);
    if (a && a.parentNode === c) c.insertBefore(node, a.nextSibling);
    else c.insertBefore(node, c.firstChild);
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
    disciplina: "disciplina", classe: "disciplina", vocazione: "disciplina", studiare: "studiare", scrutare: "scrutare", rintracciare: "rintracciare", preparare: "preparare", duellare: "duellare", sgattaiolare: "sgattaiolare", destreggiarsi: "destreggiarsi", scardinare: "scardinare", percepire: "percepire", imporsi: "imporsi", frequentare: "frequentare", convincere: "convincere", stress: "stress", traumi: "traumi", trauma: "traumi", ferite: "ferite", doti: "doti", dote: "doti", galeoni: "galeoni",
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
  function compHref(k) { return "/?pag=" + (k || "compendio"); }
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
    var comp = '<a class="inc-dd-all" href="/?pag=compendio">' + ico("book", 15) + "<span>Tutto il Compendio</span></a>" + COMPS.map(function (c) { return '<a href="' + compHref(c[0]) + '">' + ico(c[2], 15) + "<span>" + c[1] + "</span></a>"; }).join("");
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
      "</nav>";
  }
  function masthead() {
    if (q(".inc-brand")) return;
    var mw = q(".menuwrap:not(.Ghost)"), here = fid(), cp = d.body.id === "page";
    var html = '<a class="inc-brand" href="/" title="Prima pagina"><svg class="inc-brand-mark" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18.5"/><circle cx="20" cy="20" r="12.5"/><path d="M8 26c4-3 8-3 12 0s8 3 12 0"/></svg><span>Incantatio</span></a>' + navHtml();
    if (mw) {
      mw.insertAdjacentHTML("afterbegin", html);
      var nav = q(".inc-nav", mw);
      qa(":scope > a", nav).forEach(function (a) {
        var f = (a.getAttribute("href").match(/f=(\d+)/) || [])[1];
        if (f && (here === f || PARENT[here] === f)) a.classList.add("on");
      });
      if (cp) { var b = q(".inc-dd:not(.inc-dd-map) > button", nav); if (b) b.classList.add("on"); }
      if (isGame(here)) { var m = q(".inc-dd-map > button", nav); if (m) m.classList.add("on"); }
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
  function footer() {
    if (q(".inc-colophon")) return;
    var t = icDate();
    var f = el("footer", "inc-colophon",
      '<div class="inc-col-top"><a class="inc-col-mark" href="/"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18.5"/><circle cx="20" cy="20" r="12.5"/><path d="M8 26c4-3 8-3 12 0s8 3 12 0"/></svg>Incantatio</a>' +
      '<p class="inc-col-q">Ogni ricordo lasciato qui diventa parte del 1986 di qualcun altro.</p></div>' +
      '<div class="inc-col-grid"><div><h4>Il gioco</h4><a href="/?f=' + S.bacheca + '">Bacheca</a><a href="/?f=' + S.manuale + '">Il Manuale</a><a href="/?f=' + S.schedario + '">Schedario</a><a href="/?f=' + S.cercasi + '">Cercasi</a></div>' +
      '<div><h4>Il Compendio</h4>' + COMPS.map(function (c) { return '<a href="' + compHref(c[0]) + '">' + c[1] + "</a>"; }).join("") + "</div>" +
      '<div><h4>I luoghi</h4>' + Object.keys(TREE).map(function (a) { return '<a href="/?f=' + TREE[a][0][0] + '">' + esc(AREAS[a].n) + "</a>"; }).join("") + "</div>" +
      '<div><h4>Crediti</h4><p>Sistema: <i>Wands &amp; Wizards</i> (W.A.N.D.S.), adattamento 5e di Murphen44, tradotto e riassunto per il forum. Harry Potter è © J.K. Rowling e Warner Bros.: gioco amatoriale senza scopo di lucro. Foto dei luoghi: Unsplash.</p></div></div>' +
      '<p class="inc-col-end"><span>' + esc(xDay(t)) + "</span>" + themeBtn() + "</p>");
    var foot = q("body > .footer") || q(".footer");
    if (foot) foot.parentNode.insertBefore(f, foot);
    else d.body.appendChild(f);
  }

  /* ---------- la barra di ForumFree in alto: solo ripulita ---------- */
  function menubar() {
    var mw = q("body > .Fixed > .menuwrap, body > div > .menuwrap");
    if (!mw || mw.getAttribute("data-inc")) return;
    mw.setAttribute("data-inc", "1");
    mw.classList.add("inc-bar");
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
      box("inc-box-fire", "Polvere volante", "Il Camino", "fire", '<div class="inc-tag-slot"><p class="inc-empty">Il camino è spento: la tagboard non è attiva.</p></div><div class="inc-hearth" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>', '<span class="inc-fire-hint">Getta un pizzico di Metropolvere e scrivi.</span>') +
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
  function homeDay(cfg) {
    var h = cfg.head;
    var s = el("section", "inc-day");
    s.innerHTML = (h ? '<article class="inc-day-main"><small class="inc-kicker">' + esc(h.kicker || "Il ricordo del giorno") + "</small><h2>" + (h.href ? '<a href="' + esc(h.href) + '">' + esc(h.title) + "</a>" : esc(h.title)) + '</h2><div class="inc-day-txt">' + h.text + "</div></article>" : "") +
      '<aside class="inc-census" data-inc-census><small class="inc-kicker">Il censimento</small><h3>Chi abita il 1986</h3><p class="inc-empty">Si contano i ritratti…</p></aside>';
    return s;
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
  function home() {
    if (d.body.id !== "board" || q(".inc-trio")) return;
    var cfg = homeCfg(), c = q(".container");
    var wrap = el("div", "inc-home");
    wrap.appendChild(castleScene(cfg));
    var trio = homeTrio(cfg);
    trio.id = "inc-trio";
    wrap.appendChild(trio);
    var fire = q(".inc-box-fire", trio);
    if (fire) fx(fire, "embers", { density: 1.4 });
    var day = homeDay(cfg);
    wrap.appendChild(day);
    census(q("[data-inc-census]", day));
    wrap.appendChild(atlas());
    wrap.appendChild(gallery(cfg));
    var after = q("#ffHtmlLogoEnd", c);
    if (after) c.insertBefore(wrap, after.nextSibling);
    else c.insertBefore(wrap, c.firstChild);
    weather().then(function (w) {
      qa("[data-inc-wx]").forEach(function (x) { x.textContent = "Highlands: " + w.t + "°, " + w.w; });
    }).catch(function () { qa("[data-inc-wx]").forEach(function (x) { x.textContent = "Highlands: nebbia sul lago"; }); });
    var board = q(".board");
    if (board) {
      board.classList.add("inc-index");
      var gameCats = Object.keys(AREAS).map(function (a) { return AREAS[a].cat; });
      qa(":scope > li.skin_tbl", board).forEach(function (li) { if (gameCats.indexOf(li.id) > -1) li.classList.add("inc-cat-game"); });
    }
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
    return out.join('<i class="inc-cr-sep">·</i>');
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
    var m = el("div", "inc-pick modal");
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    var cur = I.d.current();
    m.innerHTML = '<div class="modal-b"><button type="button" class="modal-x inc-pick-x" aria-label="Chiudi">' + ico("x", 20) + '</button><span class="lbl">Sulla soglia</span><h3>Con chi entri?</h3><p>Scegli il personaggio con cui varchi la soglia di ' + esc(name || "questo luogo") + ". I tuoi post cominceranno con il suo codice, e la skin mostrerà il suo ritratto.</p>" +
      '<div class="who-g">' + list.map(function (c) {
        var hk = houseKey(c.casa), u = c.ritratto ? (/^\d{9,}-/.test(c.ritratto) ? PH(c.ritratto, 380) : c.ritratto) : "";
        return '<button type="button" class="who-c inc-pick-c' + (c.t === cur ? " on" : "") + '" data-t="' + c.t + '"><div class="fr"><div class="mv' + (u ? "" : " pz-nomv") + '">' + (u ? '<img src="' + esc(u) + '" alt="" referrerpolicy="no-referrer">' : '<b class="pz-ini">' + esc(c.nome.charAt(0)) + "</b>") + "</div></div><b>" + esc(c.nome) + "</b><small>" + (hk ? '<span class="sash h-' + hk + '">' + HOUSES[hk].n + "</span>" : esc(subOf(c))) + "</small></button>";
      }).join("") + '<a class="who-c add" href="/?f=' + S.schedario + '"><div class="fr">' + ico("plus", 40) + '</div><b>Un altro</b><small class="chip">consegna una scheda</small></a></div></div>';
    d.body.appendChild(m);
    requestAnimationFrame(function () { m.classList.add("on"); });
    var close = function () { m.classList.remove("on"); setTimeout(function () { m.remove(); }, 250); };
    m.addEventListener("click", function (e) {
      var b = e.target.closest(".inc-pick-c");
      if (b) {
        I.d.setCurrent(b.getAttribute("data-t"));
        close();
        entryBar(q(".inc-sh") || q(".inc-th"));
        qa("textarea[name=Post]").forEach(function (ta) { stampPg(ta); });
        qa(".inc-who").forEach(function (w) { w.remove(); });
        writeAs();
        if (I.pzOnPick) I.pzOnPick();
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
    var h = secHead(f, name);
    insertTop(h);
    subCards();
    topicRows();
    if (isGame(f)) entryBar(h);
    if (CERCASI.indexOf(f) > -1) classifieds();
    var main = q(".forum");
    if (f === S.manuale) {
      var compT = Object.keys(I.COMP || {}).map(function (k) { return String(I.COMP[k]); });
      qa(".forum .big_list > li").forEach(function (li) {
        var a = q('a[href*="t="]', li), m = a && (a.getAttribute("href") || "").match(/t=(\d+)/);
        if (m && compT.indexOf(m[1]) > -1) li.classList.add("inc-ff-off");
      });
    }
    if (I.PZ) return;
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
    h.innerHTML = (pl ? photo(pl[1], "inc-th-ph", name) : "") + '<div class="inc-th-t"><nav class="inc-crumbs">' + (crumbs(f) ? crumbs(f) + '<i class="inc-cr-sep">·</i>' : "") + '<a href="/?f=' + f + '">' + esc(name || "Sezione") + "</a></nav><h1>" + esc(topicTitle()) + "</h1>" + (desc && txt(desc) ? '<p class="inc-th-desc">' + esc(txt(desc)) + "</p>" : "") + "</div>";
    insertTop(h);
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
        post.setAttribute("data-pg", m[1]);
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
    if (sheetSec && list[0] && /(^|\s)first(\s|$)/.test(d.body.className) && !I.PZ) sheet(list[0]);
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
    var cpk = c0 && (c0.textContent || "").match(/#compendio:([a-z]+)/i);
    if (cpk) { location.replace("/?pag=" + cpk[1].toLowerCase()); return; }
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
    if (isStaff()) edit = '<a class="inc-cp-edit" href="https://www.forumfree.it/?act=modpages&cid=1089982">' + ico("gear", 13) + " Pagine personalizzate</a>";
    var nav = '<div class="inc-cp-crumbs"><nav class="inc-crumbs"><a href="/">Incantatio</a><i class="inc-cr-sep">·</i><a href="/?pag=compendio">Il Compendio</a><i class="inc-cr-sep">·</i>' + esc(title) + "</nav>" + edit + "</div>" +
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
  /* ---------- le pagine personalizzate (?pag=…) ---------- */
  function compIndex(p) {
    var lab = { incantesimi: "incantesimi", pozioni: "pozioni", erbologia: "piante", bestiario: "creature", razze: "voci", mercato: "botteghe" };
    var line = { incantesimi: "Dalla bacchetta che fa luce all’Anatema che Uccide", pozioni: "Rarità, effetti e ingredienti", erbologia: "Piante, funghi e alberi magici", bestiario: "Le creature e la classificazione del Ministero", razze: "Sangue, eredità e doni rari", mercato: "Botteghe, prezzi e borsellino" };
    p.innerHTML = '<header class="inc-pg-h"><small class="inc-kicker">Il sapere del 1986</small><h1>Il Compendio</h1><p>Tutto ciò che serve per giocare: incantesimi, pozioni, piante, creature, razze e il Mercato. Si cerca, si filtra, si legge.</p></header>' +
      '<div class="inc-comp-grid">' + COMPS.map(function (c) {
        return '<a class="inc-comp-card" href="' + compHref(c[0]) + '"><span class="inc-comp-vial">' + ico(c[2], 30) + "</span><b>" + c[1] + "</b><em>" + line[c[0]] + '</em><small data-k="' + c[0] + '">' + lab[c[0]] + "</small></a>";
      }).join("") + "</div>";
    needData().then(function (D) {
      qa("[data-k]", p).forEach(function (s) {
        var x = D[s.getAttribute("data-k")] || {}, n = x.items ? x.items.length : x.groups ? x.groups.reduce(function (a, g) { return a + g.items.length; }, 0) : x.shops ? x.shops.length : 0;
        if (n) s.textContent = n + " " + s.textContent;
      });
    });
  }
  function page() {
    var p = q("#inc-page");
    if (!p || p.getAttribute("data-inc")) return;
    p.setAttribute("data-inc", "1");
    var k = p.getAttribute("data-page") || "";
    d.body.classList.add("inc-pag", "inc-pag-" + k);
    if (k === "compendio") compIndex(p);
    else if (COMPDEF[k] || k === "razze" || k === "mercato") render(k, p);
  }
  I.comp = { render: render, page: page };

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
    var nav = q(".inc-nav", mw);
    var fb = '<button type="button" class="inc-mb-find" data-x="find" title="Cerca nell’archivio (tasto /)">' + ico("search", 17) + "</button>";
    if (nav) nav.insertAdjacentHTML("afterend", fb);
    else mw.insertAdjacentHTML("afterbegin", fb);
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
    if (I.PZ || e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target;
    if (t && (/^(input|textarea|select)$/i.test(t.tagName) || t.isContentEditable)) return;
    e.preventDefault();
    xFind();
  });

  /* ---------- i segnalibri: le linguette sul bordo destro della gazzetta ---------- */
  function xRail() {
    if (q(".inc-rail") || !q(".menuwrap:not(.Ghost)")) return;
    var f = fid(), cp = d.body.classList.contains("inc-cp-page");
    function inS(x) { return !!f && (f === x || PARENT[f] === x); }
    var area = areaOf(f) || (PARENT[f] ? areaOf(PARENT[f]) : "");
    var items = [
      ["/", ico("castle", 17), "Prima pagina", d.body.id === "board"],
      ["/?f=" + S.bacheca, ico("scroll", 17), "Bacheca", inS(S.bacheca)],
      ["/?f=" + S.manuale, ico("book", 17), "Il Manuale", inS(S.manuale) && !cp],
      ["/?pag=compendio", ico("wand", 17), "Il Compendio", d.body.id === "page"],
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
      '<div class="inc-bul-band">' + nums.map(function (n) { return "<div><b>" + esc(n[0]) + "</b><span>" + n[1] + "</span></div>"; }).join('<i aria-hidden="true">·</i>') + "</div>" +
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
    safe(xFindHook, "archivio");
    safe(xLive, "foto");
    safe(xProfile, "tessera");
    safe(xLists, "albo");
    safe(xPost, "posta");
    safe(xTopicTurn, "giro");
    safe(xSearchPage, "ricerca");
    safe(function () { xIcons(d); }, "icone");
  }
  I.x = { find: xFind, notebook: xNotebook, turns: xTurns, members: xMembers };
  /* =====================================================================
     v10 · IL CASTELLO VIVO
     la scena del castello sul lago, il tempo che fa, la luce della
     bacchetta, la mappa dei luoghi, la galleria dei ritratti, la libreria,
     le porte delle sezioni e le scene di gioco
     ===================================================================== */
  ICO.wave = '<path d="M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>';
  ICO.list = '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>';
  ICO.cards = '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>';
  var MOTION = !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  var FINE = !!(window.matchMedia && matchMedia("(pointer: fine)").matches);
  function rng(seed) { var s = seed >>> 0 || 1; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function isLum() { return H.classList.contains("inc-lumos"); }
  function n1(v) { return Math.round(v * 10) / 10; }
  function famOf(f) { var out = [f]; Object.keys(PARENT).forEach(function (s) { if (PARENT[s] === f) out.push(s); }); return out; }
  function areaFs(a) { var out = []; TREE[a].forEach(function (p) { out.push(p[0]); out = out.concat(p[1]); }); return out; }
  function phUrl(p, w) { return !p ? "" : /^\d{9,}-/.test(p) ? PH(p, w || 160) : p; }

  /* ---------- quanto si gioca, luogo per luogo ---------- */
  var ACT = null;
  function activity() {
    if (ACT) return ACT;
    ACT = xGameTopics().then(function (list) {
      var m = {}, now = Date.now();
      list.forEach(function (tp) {
        var x = m[tp.f] || (m[tp.f] = { n: 0, last: 0, title: "", t: "", total: 0 });
        x.total++;
        if (tp.status !== "closed" && now - tp.last < 21 * 864e5) x.n++;
        if (tp.last > x.last) { x.last = tp.last; x.title = tp.title; x.t = tp.t; }
      });
      return m;
    }).catch(function () { return {}; });
    return ACT;
  }
  function actOf(m, fs) {
    var o = { n: 0, last: 0, title: "", t: "", f: "" };
    fs.forEach(function (f) { var x = m[f]; if (!x) return; o.n += x.n; if (x.last > o.last) { o.last = x.last; o.title = x.title; o.t = x.t; o.f = f; } });
    return o;
  }
  /* chi c'e': i ritratti delle scene recenti di un luogo */
  function presence(fs, max) {
    var key = "pr:" + fs[0] + ":" + fs.length;
    var hit = ls(key);
    if (hit && hit.list && Date.now() - hit.at < 10 * 60e3) return Promise.resolve(hit.list);
    return Promise.all([xGameTopics(), xByT()]).then(function (r) {
      var now = Date.now();
      var tps = r[0].filter(function (tp) { return fs.indexOf(tp.f) > -1 && now - tp.last < 60 * 864e5; }).sort(function (a, b) { return b.last - a.last; }).slice(0, 5);
      return xPool(tps, 3, function (tp) { return xTurn(tp, r[1]); }).then(function (res) {
        var seen = {}, list = [];
        res.forEach(function (tr, i) {
          if (!tr) return;
          tr.order.forEach(function (k) {
            if (seen[k] || list.length >= (max || 8)) return;
            seen[k] = 1;
            list.push({ k: k, n: tr.names[k] || "", p: tr.pics[k] || "", t: k.indexOf("pg:") === 0 ? k.slice(3) : "", f: tps[i].f, scene: tps[i].title });
          });
        });
        ls(key, { at: Date.now(), list: list });
        return list;
      });
    }).catch(function () { return []; });
  }
  function faces(list, cls) {
    return list.map(function (p) {
      var u = phUrl(p.p, 160);
      return '<a class="inc-face' + (cls ? " " + cls : "") + '" href="' + (p.t ? "/?t=" + p.t : "#") + '" title="' + esc(p.n + (p.scene ? " · " + p.scene : "")) + '">' +
        (u ? '<img src="' + esc(u) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">' : "<b>" + esc((p.n || "?").charAt(0)) + "</b>") + "</a>";
    }).join("");
  }

  /* ---------- il tempo che fa: neve, pioggia, polvere, braci, nebbia ---------- */
  var WXK = {
    dust: ["65123338", "65123518", "65123519", "65123520", "65123521", "65123522", "65123343", "65123534", "65123346", "65123536", "65123537", "65123538", "65123347", "65123530", "65123531", "65123540", "65123524", "65123525"],
    embers: ["65123339", "65123523"],
    mist: ["65123341", "65123539", "65123526", "65123533"],
    rain: ["65123344", "65123535", "65123345", "65123350", "65123351", "65123352"]
  };
  var WXN = { dust: "Pulviscolo alla luce delle candele", embers: "Il fuoco scoppietta nel camino", mist: "Nebbia bassa", rain: "Pioggia fine", snow: "Neve di dicembre" };
  function wxOf(f) {
    var k = "snow";
    Object.keys(WXK).forEach(function (x) { if (WXK[x].indexOf(String(f)) > -1) k = x; });
    return k;
  }
  function fx(host, kind, opt) {
    if (!MOTION || !host || !kind || !window.IntersectionObserver) return;
    opt = opt || {};
    if (kind === "mist") { host.insertAdjacentHTML("beforeend", '<div class="inc-mist" aria-hidden="true"><i></i><i></i><i></i></div>'); return; }
    var cv = el("canvas", "inc-fx inc-fx-" + kind);
    cv.setAttribute("aria-hidden", "true");
    host.appendChild(cv);
    var ctx = cv.getContext("2d"), W = 0, Hh = 0, dpr = Math.min(1.5, window.devicePixelRatio || 1), P = [], run = false, raf = 0;
    var dens = { rain: 7000, dust: 24000, embers: 26000, snow: 9000 }[kind] || 10000;
    function make(any) {
      var z = Math.random();
      return {
        x: Math.random() * W, y: any ? Math.random() * Hh : kind === "embers" ? Hh + 8 : -10, z: z,
        r: kind === "rain" ? 1 : kind === "dust" ? .5 + z * 1.5 : kind === "embers" ? .7 + z * 1.5 : .6 + z * 2.3,
        s: kind === "rain" ? 9 + z * 10 : kind === "dust" ? .06 + z * .18 : kind === "embers" ? .35 + z * .9 : .3 + z * 1.05,
        ph: Math.random() * 6.283, a: kind === "dust" ? .14 + z * .4 : .3 + z * .6
      };
    }
    function size() {
      W = host.clientWidth; Hh = host.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(Hh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.min(260, Math.round((W * Hh) / dens * (opt.density || 1)));
      P = [];
      for (var i = 0; i < n; i++) P.push(make(true));
    }
    function step(t) {
      ctx.clearRect(0, 0, W, Hh);
      var wind = Math.sin(t / 4200) * .7;
      var col = opt.color || (kind === "embers" ? "255,168,88" : kind === "dust" ? "255,224,168" : kind === "rain" ? (isLum() ? "90,80,70" : "220,214,204") : "255,252,246");
      for (var i = 0; i < P.length; i++) {
        var p = P[i];
        if (kind === "rain") {
          p.y += p.s; p.x += 1.6;
          ctx.strokeStyle = "rgba(" + col + "," + n1(p.a * .45) + ")";
          ctx.lineWidth = .8;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - 2.2, p.y - 9 - p.z * 9); ctx.stroke();
        } else {
          var a = p.a;
          if (kind === "snow") { p.y += p.s; p.x += wind * (p.z + .3) + Math.sin(t / 1500 + p.ph) * .3; }
          else if (kind === "dust") { p.y += Math.sin(t / 3000 + p.ph) * .14 - .03; p.x += p.s * Math.cos(t / 5000 + p.ph); a = p.a * (.45 + .55 * Math.sin(t / 900 + p.ph)); }
          else { p.y -= p.s; p.x += Math.sin(t / 650 + p.ph) * .5; a = p.a * Math.max(0, Math.min(1, p.y / Hh * 1.4)); }
          ctx.fillStyle = "rgba(" + col + "," + n1(Math.max(0, a)) + ")";
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
        }
        if (p.y > Hh + 14 || p.y < -16 || p.x > W + 14 || p.x < -14) {
          var nw = make(false);
          if (kind === "dust") { nw.y = Math.random() * Hh; nw.x = Math.random() < .5 ? -6 : W + 6; }
          else if (kind !== "embers") nw.x = Math.random() * (W + 80) - 40;
          P[i] = nw;
        }
      }
      if (run) raf = requestAnimationFrame(step);
    }
    size();
    if (window.ResizeObserver) new ResizeObserver(function () { if (Math.abs(host.clientWidth - W) > 4 || Math.abs(host.clientHeight - Hh) > 4) size(); }).observe(host);
    var vis = false;
    function sync() { var go = vis && !d.hidden; if (go && !run) { run = true; raf = requestAnimationFrame(step); } else if (!go && run) { run = false; cancelAnimationFrame(raf); } }
    new IntersectionObserver(function (en) { vis = en[0].isIntersecting; sync(); }).observe(host);
    d.addEventListener("visibilitychange", sync);
  }

  /* ---------- la luce della bacchetta e la profondita' ---------- */
  function wand(host) {
    if (!host || host.getAttribute("data-wand")) return;
    host.setAttribute("data-wand", "1");
    host.classList.add("inc-wandable");
    if (!FINE) return;
    host.insertAdjacentHTML("beforeend", '<i class="inc-wl" aria-hidden="true"></i>');
    var raf = 0, ex = 0, ey = 0;
    host.addEventListener("pointermove", function (e) {
      ex = e.clientX; ey = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        var r = host.getBoundingClientRect();
        host.style.setProperty("--lx", Math.round(ex - r.left) + "px");
        host.style.setProperty("--ly", Math.round(ey - r.top) + "px");
        host.style.setProperty("--mx", (((ex - r.left) / r.width) * 2 - 1).toFixed(3));
        host.style.setProperty("--my", (((ey - r.top) / r.height) * 2 - 1).toFixed(3));
        host.classList.add("is-lit");
      });
    });
    host.addEventListener("pointerleave", function () { host.classList.remove("is-lit"); host.style.setProperty("--mx", "0"); host.style.setProperty("--my", "0"); });
    if (MOTION) host.addEventListener("click", function (e) {
      if (e.target.closest("a, button, input, textarea, select, label")) return;
      var r = host.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      for (var i = 0; i < 16; i++) {
        var s = el("i", "inc-spark"), a = Math.random() * 6.283, dd = 26 + Math.random() * 80;
        s.style.cssText = "left:" + x + "px;top:" + y + "px;--dx:" + Math.round(Math.cos(a) * dd) + "px;--dy:" + Math.round(Math.sin(a) * dd - 20) + "px;animation-delay:" + Math.round(Math.random() * 90) + "ms";
        host.appendChild(s);
        setTimeout(function (n) { return function () { if (n.parentNode) n.parentNode.removeChild(n); }; }(s), 1200);
      }
    });
  }

  /* ---------- la scena: il castello sul lago, di notte o sotto la neve ---------- */
  var TOWERS = [[612, 30, 170, "cone", 70], [660, 70, 118, "crenel"], [712, 26, 232, "cone", 92], [772, 108, 150, "hall", 58], [842, 34, 304, "spire", 150], [900, 80, 192, "crenel"], [956, 40, 252, "cone", 104], [1012, 116, 136, "hall", 54], [1084, 30, 212, "cone", 80], [1130, 70, 162, "crenel"], [1180, 26, 262, "cone", 112], [1226, 60, 112, "crenel"], [1268, 22, 182, "cone", 72]];
  var CASTLE_F = ["65123338", "65123521", "65123518", "65123520", "65123339", "65123519", "65123523", "65123522", "65123525", "65123524", "65123526"];
  function ridge(R, y0, amp, step, x0, x1) {
    var p = "M" + x0 + " 900V" + y0;
    for (var x = x0; x <= x1; x += step) p += "L" + x + " " + n1(y0 - Math.abs(Math.sin(x / 170 + R() * 2)) * amp - R() * amp * .35);
    return p + "V900Z";
  }
  function pine(x, base, h) {
    var w = h * .34, t = "";
    for (var i = 0; i < 4; i++) {
      var ty = base - h * (.22 + i * .2), tw = w * (1 - i * .2);
      t += "M" + n1(x - tw) + " " + n1(ty + h * .2) + "L" + x + " " + n1(ty - h * .12) + "L" + n1(x + tw) + " " + n1(ty + h * .2) + "Z";
    }
    return t + "M" + n1(x - 2) + " " + base + "V" + n1(base - h * .2) + "H" + n1(x + 2) + "V" + base + "Z";
  }
  function castleSvg() {
    var R = rng(1986), B = 640, sh = [], snow = [], wins = [], hot = "";
    sh.push('<path d="M518 704L546 664L566 642H1300L1330 662L1376 704Z"/>');
    sh.push('<rect x="586" y="552" width="708" height="92"/>');
    for (var mx = 588; mx < 1290; mx += 11) sh.push('<rect x="' + mx + '" y="545" width="6" height="8"/>');
    sh.push('<rect x="420" y="596" width="172" height="8"/>');
    for (var vx = 428; vx < 590; vx += 28) sh.push('<path d="M' + vx + " 604h7v96h-7z" + '"/>');
    snow.push('<rect x="420" y="594.5" width="172" height="2"/>');
    TOWERS.forEach(function (T) {
      var cx = T[0], w = T[1], h = T[2], top = B - h, x0 = cx - w / 2, kind = T[3];
      sh.push('<rect x="' + x0 + '" y="' + top + '" width="' + w + '" height="' + h + '"/>');
      if (kind === "cone" || kind === "spire") {
        var o = kind === "spire" ? 3 : 5, rh = T[4], tp = top;
        if (kind === "spire") { sh.push('<rect x="' + (x0 - 5) + '" y="' + (top - 7) + '" width="' + (w + 10) + '" height="7"/>'); tp = top - 7; }
        sh.push('<path d="M' + (x0 - o) + " " + tp + "L" + cx + " " + (tp - rh) + "L" + (x0 + w + o) + " " + tp + 'Z"/>');
        sh.push('<path class="sc-fin" d="M' + cx + " " + (tp - rh) + "V" + (tp - rh - 16) + '"/>');
        snow.push('<path d="M' + (x0 - o) + " " + tp + "L" + cx + " " + (tp - rh) + "L" + (x0 + w + o) + " " + tp + "L" + (x0 + w + o - 3) + " " + (tp - 2.5) + "L" + cx + " " + (tp - rh + 10) + "L" + (x0 - o + 3) + " " + (tp - 2.5) + 'Z"/>');
      } else if (kind === "hall") {
        var rh2 = T[4];
        sh.push('<path d="M' + x0 + " " + top + "L" + (x0 + 14) + " " + (top - rh2) + "H" + (x0 + w - 14) + "L" + (x0 + w) + " " + top + 'Z"/>');
        snow.push('<path d="M' + (x0 + 13) + " " + (top - rh2) + "H" + (x0 + w - 13) + "L" + (x0 + w - 10) + " " + (top - rh2 + 5) + "H" + (x0 + 10) + 'Z"/>');
        for (var px = x0 + 24; px < x0 + w - 18; px += 22) sh.push('<path d="M' + (px - 4) + " " + (top - rh2) + "L" + px + " " + (top - rh2 - 17) + "L" + (px + 4) + " " + (top - rh2) + 'Z"/>');
      } else {
        for (var m = x0; m < x0 + w - 3; m += 10) { sh.push('<rect x="' + m + '" y="' + (top - 8) + '" width="6" height="8"/>'); snow.push('<rect x="' + m + '" y="' + (top - 9.5) + '" width="6" height="2"/>'); }
      }
      var hall = kind === "hall", cols = w < 40 ? 1 : Math.max(2, Math.floor((w - 8) / 17)), st = w / cols;
      for (var y = top + (hall ? 24 : 18); y < B - (hall ? 34 : 22); y += hall ? 44 : 28) {
        for (var c = 0; c < cols; c++) {
          if (R() < .36) continue;
          var ww = hall ? 7 : 5, wh = hall ? 22 : 10;
          wins.push({ x: n1(x0 + st * (c + .5) - ww / 2), y: y, w: ww, h: wh, lit: R() < .22 });
        }
      }
    });
    var map = {};
    CASTLE_F.forEach(function (f, k) { map[Math.floor((k + .5) * wins.length / CASTLE_F.length)] = f; });
    var wsvg = wins.map(function (wn, i) {
      var r = '<rect class="sc-w' + (wn.lit ? " is-amb" : "") + '" x="' + wn.x + '" y="' + wn.y + '" width="' + wn.w + '" height="' + wn.h + '" rx="' + wn.w / 2 + '"/>';
      if (!map[i]) return r;
      return '<a class="sc-hot is-win" href="/?f=' + map[i] + '" data-f="' + map[i] + '" aria-label="' + esc(NAMES[map[i]] || "") + '"><circle class="sc-hit" cx="' + (wn.x + wn.w / 2) + '" cy="' + (wn.y + wn.h / 2) + '" r="14"/>' + r.replace('class="sc-w', 'class="sc-w sc-wk') + "</a>";
    }).join("");
    /* Hogsmeade sulla collina, la capanna, le serre, gli anelli, la barca, gli occhi nel bosco */
    var vil = "";
    [[176, 616, 16], [196, 610, 12], [214, 618, 14], [236, 612, 18], [258, 620, 12], [278, 614, 15], [150, 622, 12]].forEach(function (h0) {
      vil += '<path d="M' + (h0[0] - h0[2] / 2) + " " + h0[1] + "h" + h0[2] + "v" + 12 + "h-" + h0[2] + "zM" + (h0[0] - h0[2] / 2 - 2) + " " + h0[1] + "L" + h0[0] + " " + (h0[1] - 9) + "L" + (h0[0] + h0[2] / 2 + 2) + " " + h0[1] + 'z"/>';
    });
    var vilLights = [[172, 620], [194, 614], [212, 622], [234, 616], [242, 616], [256, 624], [276, 618], [148, 626]].map(function (p) { return '<rect class="sc-w sc-wk" x="' + p[0] + '" y="' + p[1] + '" width="3" height="4"/>'; }).join("");
    hot += '<a class="sc-hot" href="/?f=65123342" data-f="65123342" data-fam="1" aria-label="Hogsmeade"><g class="sc-vil">' + vil + "</g>" + vilLights + '<circle class="sc-hit" cx="214" cy="616" r="62"/></a>';
    hot += '<a class="sc-hot" href="/?f=65123529" data-f="65123529" aria-label="' + esc(NAMES["65123529"] || "") + '"><path class="sc-hut" d="M452 722h26v-14l-13-10-13 10zM470 700v-10h4v13"/><rect class="sc-w sc-wk" x="458" y="712" width="5" height="5"/><circle class="sc-smoke" cx="472" cy="684" r="5"/><circle class="sc-smoke is-2" cx="474" cy="676" r="6"/><circle class="sc-hit" cx="465" cy="708" r="26"/></a>';
    hot += '<a class="sc-hot" href="/?f=65123528" data-f="65123528" aria-label="' + esc(NAMES["65123528"] || "") + '"><path class="sc-glass" d="M1336 664h54v-12l-27-12-27 12zM1396 664h30v-9l-15-8-15 8z"/><rect class="sc-w sc-wk" x="1346" y="654" width="34" height="6"/><rect class="sc-w sc-wk" x="1402" y="656" width="18" height="5"/><circle class="sc-hit" cx="1378" cy="654" r="34"/></a>';
    hot += '<a class="sc-hot" href="/?f=65123527" data-f="65123527" aria-label="' + esc(NAMES["65123527"] || "") + '"><g class="sc-hoops"><path d="M1528 612V550M1546 612V532M1564 612V554"/><circle cx="1528" cy="542" r="7"/><circle cx="1546" cy="523" r="8"/><circle cx="1564" cy="546" r="7"/></g><circle class="sc-hit" cx="1546" cy="568" r="40"/></a>';
    hot += '<a class="sc-hot" href="/?f=65123340" data-f="65123340" aria-label="' + esc(NAMES["65123340"] || "") + '"><g class="sc-boat"><path d="M886 786c10 8 44 8 56 0z"/><path class="sc-fin" d="M926 786v-20"/><circle class="sc-lamp" cx="926" cy="764" r="3.2"/></g><circle class="sc-hit" cx="914" cy="778" r="34"/></a>';
    hot += '<a class="sc-hot" href="/?f=65123341" data-f="65123341" aria-label="' + esc(NAMES["65123341"] || "") + '"><g class="sc-eyes"><circle cx="300" cy="798" r="2.4"/><circle cx="312" cy="798" r="2.4"/></g><circle class="sc-hit" cx="300" cy="800" r="46"/></a>';
    var stars = "";
    for (var i = 0; i < 150; i++) stars += '<circle cx="' + Math.round(R() * 1600) + '" cy="' + Math.round(R() * 470) + '" r="' + n1(.35 + R() * 1.05) + '"' + (R() < .3 ? ' class="tw" style="animation-delay:-' + n1(R() * 6) + 's"' : "") + "/>";
    var mo = moon(icDate().d), fr = mo.frac, k = Math.cos(fr * 2 * Math.PI), wax = fr < .5, rx = n1(Math.abs(k) * 40);
    var lit = fr < .03 || fr > .97 ? "" : '<path class="sc-moon-l" d="M0,-40 A40,40 0 0 ' + (wax ? 1 : 0) + " 0,40 A" + rx + ",40 0 0 " + ((k > 0) === wax ? 0 : 1) + ' 0,-40Z"/>';
    var clouds = [[260, 150, 1], [760, 90, .8], [1080, 250, 1.2], [1420, 120, .9], [520, 320, .7]].map(function (c, j) {
      return '<g class="sc-cloud c' + j + '"><ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="' + 190 * c[2] + '" ry="' + 34 * c[2] + '"/><ellipse cx="' + (c[0] + 90 * c[2]) + '" cy="' + (c[1] - 16 * c[2]) + '" rx="' + 120 * c[2] + '" ry="' + 30 * c[2] + '"/><ellipse cx="' + (c[0] - 110 * c[2]) + '" cy="' + (c[1] + 8 * c[2]) + '" rx="' + 110 * c[2] + '" ry="' + 22 * c[2] + '"/></g>';
    }).join("");
    var fore = "";
    [[40, 330], [96, 290], [150, 250], [206, 300], [252, 220], [330, 190], [380, 160], [14, 260]].forEach(function (p) { fore += pine(p[0], 900 - (p[0] > 300 ? 60 : 30), p[1]); });
    [[1440, 210], [1490, 250], [1540, 200], [1590, 260], [1380, 170]].forEach(function (p) { fore += pine(p[0], 900 - (p[0] < 1420 ? 70 : 30), p[1]); });
    var glint = "";
    for (var g = 0; g < 9; g++) glint += '<ellipse cx="' + (1460 + (R() - .5) * 26) + '" cy="' + (712 + g * 20) + '" rx="' + n1(30 - g * 2.6) + '" ry="1.4" style="animation-delay:-' + n1(R() * 4) + 's"/>';
    return '<svg class="inc-castle" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="false" role="img" aria-label="Il castello sul lago, di notte">' +
      "<defs>" +
      '<linearGradient id="sc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sk1)"/><stop offset=".62" style="stop-color:var(--sk2)"/><stop offset="1" style="stop-color:var(--sk3)"/></linearGradient>' +
      '<linearGradient id="sc-lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--lk1)"/><stop offset="1" style="stop-color:var(--lk2)"/></linearGradient>' +
      '<radialGradient id="sc-glow"><stop offset="0" style="stop-color:var(--mglow);stop-opacity:.55"/><stop offset=".35" style="stop-color:var(--mglow);stop-opacity:.14"/><stop offset="1" style="stop-color:var(--mglow);stop-opacity:0"/></radialGradient>' +
      '<radialGradient id="sc-cl"><stop offset="0" style="stop-color:var(--cl);stop-opacity:.55"/><stop offset="1" style="stop-color:var(--cl);stop-opacity:0"/></radialGradient>' +
      '<linearGradient id="sc-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
      '<mask id="sc-rm" maskUnits="userSpaceOnUse" x="0" y="690" width="1600" height="210"><rect x="0" y="690" width="1600" height="210" fill="url(#sc-fade)"/></mask>' +
      "</defs>" +
      '<rect width="1600" height="900" fill="url(#sc-sky)"/>' +
      '<g class="sc-l sc-l0"><g class="sc-stars">' + stars + '</g><path class="sc-shoot" d="M380 120l-90 40"/>' +
      '<g class="sc-moon" transform="translate(1460 140)"><circle r="180" fill="url(#sc-glow)"/><circle class="sc-moon-d" r="40"/>' + lit + '<circle class="sc-sun" r="46"/></g>' +
      '<g class="sc-owl"><path d="M0 0c6-6 12-6 16 0 4-6 10-6 16 0-6-2-11 0-16 5-5-5-10-7-16-5z"/></g>' +
      '<g class="sc-clouds">' + clouds + "</g></g>" +
      '<g class="sc-l sc-l1"><path class="sc-m1" d="' + ridge(R, 520, 70, 40, -40, 1640) + '"/></g>' +
      '<g class="sc-l sc-l2"><path class="sc-m2" d="' + ridge(R, 610, 36, 30, -40, 1640) + '"/></g>' +
      '<rect class="sc-lake" x="0" y="690" width="1600" height="210" fill="url(#sc-lake)"/>' +
      '<g mask="url(#sc-rm)"><g class="sc-refl" transform="matrix(1 0 0 -1 0 1388)"><use href="#sc-cs"/></g></g>' +
      '<g class="sc-glint">' + glint + "</g>" +
      '<g class="sc-l sc-l3"><g id="sc-cs" class="sc-castle" transform="translate(130 0)">' + sh.join("") + '</g><g class="sc-snow" transform="translate(130 0)">' + snow.join("") + '</g><g class="sc-wins" transform="translate(130 0)">' + wsvg + "</g>" + hot + "</g>" +
      '<g class="sc-l sc-l4"><path class="sc-bank" d="M0 900V706C130 720 270 760 420 802C520 830 600 872 650 900Z"/><path class="sc-bank" d="M1600 900V716C1500 740 1420 786 1360 826C1318 856 1292 884 1282 900Z"/><path class="sc-pines" d="' + fore + '"/></g>' +
      "</svg>";
  }
  function sceneTip(host) {
    var tip = q(".inc-sc-tip", host);
    var show = function (a, e) {
      var f = a.getAttribute("data-f"), info = a.__act;
      tip.innerHTML = "<small>" + esc(AREAS[areaOf(f)] ? AREAS[areaOf(f)].n : "") + "</small><b>" + esc(NAMES[f] || "") + "</b>" + (PLACES[f] ? "<em>" + esc(PLACES[f][2]) + "</em>" : "") +
        (info ? '<span class="' + (info.n ? "is-on" : "") + '">' + (info.n ? info.n + (info.n === 1 ? " scena accesa" : " scene accese") + " · " + esc(info.title) + " · " + esc(ago(info.last)) : info.last ? "Spento da " + esc(ago(info.last)).replace(/^\s*/, "") : "Nessuno ci ha ancora messo piede") + "</span>" : "");
      var r = host.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      tip.style.left = Math.min(r.width - 300, Math.max(16, x + 18)) + "px";
      tip.style.top = Math.max(16, y - 20) + "px";
      tip.hidden = false;
    };
    qa(".sc-hot", host).forEach(function (a) {
      a.addEventListener("pointerenter", function (e) { show(a, e); });
      a.addEventListener("pointermove", function (e) { show(a, e); });
      a.addEventListener("pointerleave", function () { tip.hidden = true; });
      a.addEventListener("focus", function () { var b = a.getBoundingClientRect(); show(a, { clientX: b.left + b.width / 2, clientY: b.top }); });
      a.addEventListener("blur", function () { tip.hidden = true; });
    });
  }
  function castleScene(cfg) {
    var t = icDate(), mo = moon(t.d), h = cfg.head || {};
    var s = el("section", "inc-scene");
    s.innerHTML = '<div class="inc-scene-art">' + castleSvg() + '</div><div class="inc-scene-veil" aria-hidden="true"></div>' +
      '<div class="inc-scene-in"><div class="inc-scene-t"><p class="inc-kicker">Gran Bretagna magica · ' + esc(term(t.d)) + " · anno scolastico " + schoolYear(t.d) + "</p>" +
      '<h1 class="inc-scene-title">Incantatio</h1><p class="inc-scene-script">dove il 1986 non è mai finito</p>' +
      '<p class="inc-scene-lede">Gioco di ruolo per forum nella Gran Bretagna magica, cinque anni dopo la caduta di Tu-Sai-Chi. Personaggi originali, finestre accese, storie che si scrivono a turno.</p>' +
      '<div class="inc-scene-acts"><a class="inc-btn" href="/?f=' + S.manuale + '">' + ico("book", 16) + 'Leggi il Manuale</a><a class="inc-btn inc-btn-ghost" href="/?f=' + S.schedario + '">' + ico("seal", 16) + 'Consegna una scheda</a><a class="inc-btn inc-btn-ghost" href="#inc-atlas">' + ico("map", 16) + "La mappa</a></div>" +
      '<p class="inc-alm">' + moonSvg(mo.frac, 20) + '<span><b>' + esc(xDay(t)) + '</b> · ' + esc(mo.name) + (mo.full ? ', piena tra ' + mo.full + (mo.full === 1 ? ' giorno' : ' giorni') : '') + '</span>' +
      '<span data-inc-wx>Highlands: il tempo arriva via gufo…</span><span class="is-lit"><i></i><span data-inc-lit>si contano le finestre accese…</span></span>' +
      (h.title ? '<span>' + esc(h.kicker || 'Prima pagina') + ': ' + (h.href ? '<a href="' + esc(h.href) + '">' + esc(h.title) + '</a>' : esc(h.title)) + '</span>' : '') +
      '<span class="inc-alm-hint">Passa sulle finestre del castello: quelle accese hanno una scena in corso. Clicca nel cielo per un po’ di Lumos.</span></p></div></div>' +
      '<div class="inc-sc-tip" hidden></div><a class="inc-scene-down" href="#inc-trio" aria-label="Scendi">' + ico("chev", 20) + "</a>";
    fx(s, "snow", { density: .9 });
    wand(s);
    sceneTip(s);
    idle(function () {
      activity().then(function (m) {
        var on = 0;
        qa(".sc-hot", s).forEach(function (a) {
          var f = a.getAttribute("data-f"), fs = a.getAttribute("data-fam") ? famOf(f) : [f];
          var x = actOf(m, fs);
          a.__act = x;
          if (x.n) { a.classList.add("is-on"); on++; }
        });
        var b = q("[data-inc-lit]", s);
        if (b) b.innerHTML = on ? "<b>" + on + "</b> " + (on === 1 ? "finestra accesa" : "finestre accese") : "Tutte le finestre spente, per ora";
      });
    });
    return s;
  }

  /* ---------- la mappa dei luoghi ---------- */
  var ATLAS = { hogwarts: [330, 330, 118], britannia: [700, 168, 78], londra: [812, 452, 92], babbano: [1072, 214, 70], estero: [1080, 520, 70] };
  var ROUTES = [["hogwarts", "britannia", -50, "l’Espresso per Hogwarts"], ["britannia", "londra", 46, ""], ["hogwarts", "londra", 90, "rete della Metropolvere"], ["londra", "babbano", -56, ""], ["londra", "estero", 40, "Passaporta"], ["britannia", "babbano", -30, ""]];
  function atlasSvg() {
    var defs = "", routes = "", nodes = "";
    ROUTES.forEach(function (r, i) {
      var A = ATLAS[r[0]], B = ATLAS[r[1]], dx = B[0] - A[0], dy = B[1] - A[1], L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L;
      var ax = A[0] + ux * (A[2] + 18), ay = A[1] + uy * (A[2] + 18), bx = B[0] - ux * (B[2] + 18), by = B[1] - uy * (B[2] + 18);
      var mx = (ax + bx) / 2 - uy * r[2], my = (ay + by) / 2 + ux * r[2];
      var dpath = "M" + n1(ax) + " " + n1(ay) + "Q" + n1(mx) + " " + n1(my) + " " + n1(bx) + " " + n1(by);
      defs += '<path id="at-r' + i + '" d="' + dpath + '"/>';
      routes += '<use href="#at-r' + i + '" class="at-route"/>';
      if (r[3]) routes += '<text class="at-rlab"><textPath href="#at-r' + i + '" startOffset="50%" text-anchor="middle">' + esc(r[3]) + "</textPath></text>";
      if (MOTION && i < 4) {
        var dur = 14 + i * 3;
        routes += '<g class="at-fp"><path d="M-4 -3.5c2-2.4 4.4-1.6 4 .8s-2 3.4-3.6 2.6S-5.6-1.6-4-3.5z"/><path d="M3 1.5c2-2.4 4.4-1.6 4 .8s-2 3.4-3.6 2.6S1.4 3.4 3 1.5z"/>' +
          '<animateMotion dur="' + dur + 's" repeatCount="indefinite" rotate="auto" begin="-' + i * 2 + 's"><mpath href="#at-r' + i + '"/></animateMotion>' +
          '<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.85;1" dur="' + dur + 's" repeatCount="indefinite" begin="-' + i * 2 + 's"/></g>';
      }
    });
    Object.keys(ATLAS).forEach(function (a) {
      var P = ATLAS[a], A = AREAS[a], r = P[2], places = TREE[a];
      defs += '<clipPath id="at-c-' + a + '"><circle r="' + r + '"/></clipPath>';
      var pins = places.map(function (p, j) {
        var ang = (200 + (j + .5) * (140 / places.length)) * Math.PI / 180, R2 = r + 30;
        if (a === "hogwarts") ang = (140 + (j + .5) * (260 / places.length)) * Math.PI / 180;
        var x = n1(Math.cos(ang) * R2), y = n1(Math.sin(ang) * R2);
        return '<a class="at-pin" href="/?f=' + p[0] + '" data-f="' + p[0] + '" transform="translate(' + x + " " + y + ')"><title>' + esc(NAMES[p[0]] || "") + '</title><circle class="at-pin-h" r="11"/><circle class="at-pin-o" r="6.5"/><circle class="at-pin-c" r="2.4"/></a>';
      }).join("");
      nodes += '<g class="at-node" data-a="' + a + '" tabindex="0" role="button" aria-label="' + esc(A.n) + '" transform="translate(' + P[0] + " " + P[1] + ')">' +
        '<circle class="at-halo" r="' + (r + 18) + '"/><circle class="at-ring2" r="' + (r + 8) + '"/>' +
        '<image href="' + esc(PH(A.img, 500)) + '" x="' + -r + '" y="' + -r + '" width="' + 2 * r + '" height="' + 2 * r + '" preserveAspectRatio="xMidYMid slice" clip-path="url(#at-c-' + a + ')" class="at-ph"/>' +
        '<circle class="at-shade" r="' + r + '"/><circle class="at-ring" r="' + r + '"/>' +
        '<g class="at-num" transform="translate(0 ' + (-r - 8) + ')"><circle r="15"/><text y="5">' + A.num + "</text></g>" +
        '<g class="at-lab" transform="translate(0 ' + (r + 34) + ')"><path d="M-92 -15H92L82 0 92 15H-92L-82 0Z"/><text y="5">' + esc(A.n) + "</text></g>" + pins + "</g>";
    });
    var rose = '<g class="at-rose" transform="translate(120 560)"><circle r="46"/><circle r="38"/><path d="M0-58L7-7 58 0 7 7 0 58-7 7-58 0-7-7Z"/><path class="at-rose-f" d="M0-58L7-7 0 0ZM58 0L7 7 0 0ZM0 58L-7 7 0 0ZM-58 0L-7-7 0 0Z"/><path d="M-28-28L0-5 28-28 5 0 28 28 0 5-28 28-5 0Z" class="at-rose-s"/><text y="-64">N</text></g>';
    var grid = '<g class="at-grid"><path d="M0 120Q600 60 1200 120M0 260Q600 200 1200 260M0 400Q600 340 1200 400M0 540Q600 480 1200 540M200 0Q150 320 200 640M480 0Q430 320 480 640M760 0Q710 320 760 640M1040 0Q990 320 1040 640"/></g>';
    var cart = '<g class="at-cart" transform="translate(40 40)"><rect width="300" height="74" rx="4"/><rect x="5" y="5" width="290" height="64" rx="2"/><text class="at-cart-t" x="150" y="34">Mappa dei luoghi</text><text class="at-cart-s" x="150" y="56">Gran Bretagna magica e dintorni · MCMLXXXVI</text></g>';
    return '<svg class="inc-atlas-svg" viewBox="0 0 1200 660" role="group" aria-label="Mappa dei luoghi di gioco"><defs>' + defs + "</defs>" + grid +
      '<text class="at-note" x="1170" y="44" text-anchor="end">oltre questo punto, solo gufi</text><text class="at-note" x="560" y="640" text-anchor="middle">Mare del Nord, più o meno</text>' +
      cart + rose + routes + nodes + "</svg>";
  }
  function atlas() {
    var s = el("section", "inc-atlas");
    s.id = "inc-atlas";
    s.innerHTML = '<header class="inc-sec-h"><small class="inc-kicker">Dove si gioca</small><h2>La mappa dei luoghi</h2><p>Segui le orme: ogni luogo mostra chi ci sta giocando adesso. Tocca un cerchio per aprirlo.</p></header>' +
      '<div class="inc-atlas-b"><div class="inc-atlas-map">' + atlasSvg() + Object.keys(ATLAS).map(function (a) {
        var P = ATLAS[a];
        return '<div class="inc-atlas-faces" data-a="' + a + '" style="left:' + n1((P[0] + P[2] * .62) / 12) + "%;top:" + n1((P[1] + P[2] * .62) / 6.6) + '%"></div>';
      }).join("") + '</div><aside class="inc-atlas-card" aria-live="polite"></aside></div>';
    var card = q(".inc-atlas-card", s), M = {}, PR = {};
    function fill(a) {
      var A = AREAS[a];
      qa(".at-node", s).forEach(function (n) { n.classList.toggle("is-sel", n.getAttribute("data-a") === a); });
      card.innerHTML = '<div class="inc-atlas-ph">' + photo(A.img, "", A.n) + '<span class="inc-atlas-num">' + A.num + "</span></div>" +
        '<div class="inc-atlas-in"><small class="inc-kicker">' + esc(A.s) + "</small><h3><a href=\"/?f=" + TREE[a][0][0] + '">' + esc(A.n) + "</a></h3>" +
        '<div class="inc-atlas-who">' + (PR[a] && PR[a].length ? "<small>Qui adesso</small><span>" + faces(PR[a].slice(0, 7)) + "</span>" : "<small>Nessuno in scena, per ora</small>") + "</div>" +
        "<ul>" + TREE[a].map(function (p) {
          var x = actOf(M, famOf(p[0]));
          return '<li class="' + (x.n ? "is-on" : "") + '"><a href="/?f=' + p[0] + '"><i></i><b>' + esc(NAMES[p[0]] || "") + "</b>" + (x.last ? "<em>" + esc(x.title) + " · " + esc(ago(x.last)) + "</em>" : "<em>" + (p[1].length ? p[1].length + " luoghi dentro" : "ancora deserto") + "</em>") + "</a></li>";
        }).join("") + "</ul></div>";
    }
    s.addEventListener("pointerover", function (e) { var n = e.target.closest && e.target.closest(".at-node"); if (n && !n.classList.contains("is-sel")) fill(n.getAttribute("data-a")); });
    s.addEventListener("focusin", function (e) { var n = e.target.closest && e.target.closest(".at-node"); if (n) fill(n.getAttribute("data-a")); });
    s.addEventListener("click", function (e) {
      var n = e.target.closest(".at-node");
      if (!n || e.target.closest(".at-pin")) return;
      var a = n.getAttribute("data-a");
      if (n.classList.contains("is-sel") && FINE) location.href = "/?f=" + TREE[a][0][0];
      else fill(a);
    });
    s.addEventListener("keydown", function (e) { var n = e.target.closest && e.target.closest(".at-node"); if (n && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); location.href = "/?f=" + TREE[n.getAttribute("data-a")][0][0]; } });
    fill("hogwarts");
    idle(function () {
      activity().then(function (m) {
        M = m;
        qa(".at-pin", s).forEach(function (p) { var x = actOf(m, famOf(p.getAttribute("data-f"))); if (x.n) p.classList.add("is-on"); });
        Object.keys(ATLAS).forEach(function (a) { var x = actOf(m, areaFs(a)); if (x.n) q('.at-node[data-a="' + a + '"]', s).classList.add("is-on"); });
        var sel = q(".at-node.is-sel", s);
        if (sel) fill(sel.getAttribute("data-a"));
        return xPool(Object.keys(ATLAS), 2, function (a) {
          return presence(areaFs(a), 7).then(function (l) {
            PR[a] = l;
            var box = q('.inc-atlas-faces[data-a="' + a + '"]', s);
            if (box) box.innerHTML = faces(l.slice(0, 4), "is-s");
          });
        }).then(function () { var sel2 = q(".at-node.is-sel", s); if (sel2) fill(sel2.getAttribute("data-a")); });
      });
    });
    return s;
  }

  /* ---------- la galleria dei ritratti e le clessidre ---------- */
  var HANG = [["oval", "l"], ["arch", "m"], ["rect", "m"], ["oval", "s"], ["arch", "l"], ["rect", "s"]];
  var GEM = { grifondoro: "#9b2f25", tassorosso: "#c49a35", corvonero: "#3a5288", serpeverde: "#2f6a4b" };
  function hourglass(k, pct) {
    var p = Math.max(0, Math.min(1, pct)), top = 46 * (1 - p) * .92, bot = 46 * p * .92;
    return '<svg class="inc-hg2-svg" viewBox="0 0 64 128" aria-hidden="true"><defs><clipPath id="hg-' + k + '"><path d="M14 12C14 42 30 54 30 62v4C30 74 14 86 14 116H50C50 86 34 74 34 66v-4C34 54 50 42 50 12Z"/></clipPath>' +
      '<pattern id="hgp-' + k + '" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#fff" opacity=".28"/><circle cx="5" cy="5" r=".8" fill="#000" opacity=".25"/></pattern></defs>' +
      '<g clip-path="url(#hg-' + k + ')"><rect x="10" y="' + n1(60 - top) + '" width="44" height="' + n1(top) + '" fill="' + GEM[k] + '"/><rect x="10" y="' + n1(60 - top) + '" width="44" height="' + n1(top) + '" fill="url(#hgp-' + k + ')"/>' +
      '<rect x="10" y="' + n1(116 - bot) + '" width="44" height="' + n1(bot) + '" fill="' + GEM[k] + '"/><rect x="10" y="' + n1(116 - bot) + '" width="44" height="' + n1(bot) + '" fill="url(#hgp-' + k + ')"/>' +
      (p > 0 && p < 1 ? '<path class="hg-fall" d="M32 62V' + n1(116 - bot) + '" stroke="' + GEM[k] + '"/>' : "") + "</g>" +
      '<path class="hg-glass" d="M14 12C14 42 30 54 30 62v4C30 74 14 86 14 116H50C50 86 34 74 34 66v-4C34 54 50 42 50 12Z"/>' +
      '<path class="hg-wood" d="M6 4h52v8H6zM6 116h52v8H6zM9 12v104M55 12v104"/></svg>';
  }
  function gallery(cfg) {
    var s = el("section", "inc-gal");
    var cup = cfg.cup, pts = {};
    if (cup) String(cup.pts || "").split(",").forEach(function (p) { var m = p.split(":"); if (m.length === 2) pts[houseKey(m[0])] = +m[1] || 0; });
    var max = Math.max.apply(null, Object.keys(pts).map(function (k) { return pts[k]; }).concat([1]));
    var lead = Object.keys(pts).sort(function (a, b) { return pts[b] - pts[a]; })[0];
    var por = cfg.awards.map(function (a, i) {
      var hg = HANG[i % HANG.length];
      return '<figure class="inc-por is-' + hg[0] + " is-" + hg[1] + '" data-pg="' + esc(a.pg) + '" style="--d:-' + n1(i * 1.7) + 's" tabindex="0">' +
        '<div class="inc-por-fr"><div class="inc-por-in"><span class="inc-mono">' + esc((a.pg || "?").charAt(0)) + "</span></div></div>" +
        (a.note ? '<blockquote class="inc-por-say">' + a.note + "</blockquote>" : "") +
        '<figcaption class="inc-por-plate"><small>' + esc(a.award) + "</small><b>" + (a.href ? '<a href="' + esc(a.href) + '">' + esc(a.pg) + "</a>" : '<span class="inc-pg-n">' + esc(a.pg) + "</span>") + "</b>" + (a.player ? "<em>" + esc(a.player) + "</em>" : "") + "</figcaption></figure>";
    }).join("");
    var hgs = ["grifondoro", "tassorosso", "corvonero", "serpeverde"].map(function (k) {
      var v = pts[k] || 0;
      return '<div class="inc-hg2' + (k === lead && v ? " is-lead" : "") + '">' + hourglass(k, v / max) + "<b>" + v + "</b><span>" + HOUSES[k].n + "</span></div>";
    }).join("");
    s.innerHTML = '<header class="inc-sec-h"><small class="inc-kicker">Le pareti parlano</small><h2>La galleria dei ritratti</h2><p>Chi si è distinto questo mese. Passa sopra un ritratto: risponde.</p></header>' +
      '<div class="inc-gal-b"><div class="inc-wall">' + (por || '<p class="inc-empty">Le cornici aspettano i loro ritratti.</p>') + "</div>" +
      (cup ? '<aside class="inc-cup2"><small class="inc-kicker">Anno ' + schoolYear(icDate().d) + '</small><h3>La Coppa delle Case</h3><div class="inc-hg2s">' + hgs + "</div>" + (cup.note ? '<p class="inc-cup-note">' + cup.note + "</p>" : "") + "</aside>" : "") + "</div>";
    I.d.chars().then(function () {
      qa(".inc-por[data-pg]", s).forEach(function (p) {
        I.d.byName(p.getAttribute("data-pg")).then(function (c) {
          if (!c) return;
          if (c.ritratto) q(".inc-por-in", p).innerHTML = photo(c.ritratto, "inc-ph-portrait", c.nome);
          var n = q(".inc-pg-n", p);
          if (n) n.outerHTML = '<a href="/?t=' + c.t + '">' + esc(c.nome) + "</a>";
          if (!q(".inc-por-plate em", p)) q(".inc-por-plate", p).insertAdjacentHTML("beforeend", "<em>" + esc(subOf(c)) + "</em>");
          var hk = houseKey(c.casa);
          if (hk) p.classList.add("h-" + hk);
        });
      });
    });
    return s;
  }

  /* ---------- la libreria: le sezioni fuori dal gioco come libri ---------- */
  function xShelf() {
    if (d.body.id !== "board" || q(".inc-shelf")) return;
    var board = q(".board");
    if (!board) return;
    var cats = qa(":scope > li.skin_tbl", board).filter(function (li) { return !li.classList.contains("inc-cat-game") && q(".big_list > li", li); });
    if (!cats.length) return;
    var books = [], R = rng(7);
    cats.forEach(function (cat) {
      var cname = txt(q("h2", cat));
      qa(".big_list > li", cat).forEach(function (r) {
        var a = q(".bb h3 a", r);
        if (!a) return;
        var f = ((a.getAttribute("href") || "").match(/f=(\d+)/) || [])[1] || "";
        var lw = q(".zz .where a", r), lu = q(".zz .who a", r);
        books.push({
          f: f, cat: cname, name: txt(a), desc: txt(q(".desc", r)), off: OFF[f], subs: qa(".subs dd a", r).map(function (x) { return [x.getAttribute("href"), txt(x)]; }),
          tp: txt(q(".topics em", r)) || "0", rp: txt(q(".replies em", r)) || "0", lw: lw ? [lw.getAttribute("href"), txt(lw)] : null, lu: txt(lu), lt: txt(q(".zz .when", r)).replace(/,.*$/, ""), unread: /(^|\s)on(\s|$)/.test(r.className)
        });
      });
    });
    var last = "";
    var spines = books.map(function (b, i) {
      var sep = b.cat !== last ? '<span class="inc-bookend"><b>' + esc(b.cat) + "</b></span>" : "";
      last = b.cat;
      return sep + '<button type="button" class="inc-book t' + (i % 5) + (b.unread ? " is-new" : "") + '" data-i="' + i + '" style="--h:' + Math.round(80 + R() * 20) + "%;--w:" + Math.round(44 + R() * 16) + 'px"><i class="inc-book-band"></i><span class="inc-book-t">' + esc(b.name) + '</span><i class="inc-book-band is-b"></i><small>' + roman(i + 1) + "</small></button>";
    }).join("");
    var sec = el("section", "inc-shelf", '<header class="inc-sec-h"><small class="inc-kicker">Fuori dal gioco</small><h2>La libreria</h2><p>Annunci, regole, schede e legami: ogni sezione è un volume. Sfilalo dallo scaffale.</p></header>' +
      '<div class="inc-shelf-b"><div class="inc-shelf-wood"><div class="inc-shelf-row">' + spines + '</div><i class="inc-shelf-ledge"></i></div><article class="inc-tome" aria-live="polite"></article></div>');
    var tome = q(".inc-tome", sec);
    function open(i) {
      var b = books[i];
      if (!b) return;
      qa(".inc-book", sec).forEach(function (x) { x.classList.toggle("is-out", +x.getAttribute("data-i") === i); });
      tome.innerHTML = '<div class="inc-tome-ph">' + (b.off ? photo(b.off[0], "", b.name) : "") + '<span class="inc-tome-n">vol. ' + roman(i + 1) + "</span></div>" +
        '<div class="inc-tome-in"><small class="inc-kicker">' + esc(b.cat) + "</small><h3><a href=\"/?f=" + b.f + '">' + esc(b.name) + "</a>" + (b.unread ? '<i class="inc-idx-new">Novità</i>' : "") + "</h3>" +
        (b.off ? '<p class="inc-tome-line">' + esc(b.off[1]) + "</p>" : "") + (b.desc ? '<p class="inc-tome-desc">' + esc(b.desc) + "</p>" : "") +
        (b.subs.length ? '<p class="inc-tome-subs">' + b.subs.map(function (x) { return '<a href="' + esc(x[0]) + '">' + esc(x[1]) + "</a>"; }).join("") + "</p>" : "") +
        '<dl class="inc-tome-st"><div><dt>Discussioni</dt><dd>' + esc(b.tp) + "</dd></div><div><dt>Risposte</dt><dd>" + esc(b.rp) + "</dd></div></dl>" +
        (b.lw ? '<p class="inc-tome-last">' + ico("quill", 14) + '<a href="' + esc(b.lw[0]) + '">' + esc(b.lw[1]) + "</a><small>" + esc(b.lt) + (b.lu ? " · " + esc(b.lu) : "") + "</small></p>" : '<p class="inc-tome-last"><small>Pagine ancora bianche</small></p>') +
        '<a class="inc-btn" href="/?f=' + b.f + '">' + ico("book", 15) + "Apri il volume</a></div>";
    }
    sec.addEventListener("pointerover", function (e) { var b = e.target.closest && e.target.closest(".inc-book"); if (b && !b.classList.contains("is-out")) open(+b.getAttribute("data-i")); });
    sec.addEventListener("focusin", function (e) { var b = e.target.closest && e.target.closest(".inc-book"); if (b) open(+b.getAttribute("data-i")); });
    sec.addEventListener("click", function (e) {
      var b = e.target.closest(".inc-book");
      if (!b) return;
      if (b.classList.contains("is-out")) location.href = "/?f=" + books[+b.getAttribute("data-i")].f;
      else open(+b.getAttribute("data-i"));
    });
    open(0);
    var oldH = q(".inc-index-h");
    if (oldH) oldH.parentNode.removeChild(oldH);
    var home = q(".inc-home");
    if (home) home.appendChild(sec);
    else board.parentNode.insertBefore(sec, board);
    cats.forEach(function (c) { c.classList.add("inc-ff-off"); });
    board.classList.add("inc-board-off");
  }

  /* ---------- sezioni di gioco: scena, chi c'e', porte, scene a carte ---------- */
  function sectionScene(f, h) {
    if (!h) return;
    var k = wxOf(f);
    h.classList.add("inc-sh-scene", "wx-" + k);
    fx(h, k, { density: k === "snow" ? .8 : 1 });
    wand(h);
    var t = icDate();
    var bar = el("div", "inc-here", '<span class="inc-here-wx">' + ico(k === "rain" ? "wave" : k === "embers" ? "fire" : k === "dust" ? "star" : k === "mist" ? "eye" : "moon", 15) + esc(WXN[k]) + " · " + esc(t.n + " " + t.m + " " + t.y) + '</span><span class="inc-here-who"><small>Qui adesso</small><span class="inc-here-faces"><i class="inc-here-wait">si guarda intorno…</i></span></span>');
    q(".inc-sh-t", h).appendChild(bar);
    idle(function () {
      presence(famOf(f), 9).then(function (l) {
        q(".inc-here-faces", bar).innerHTML = l.length ? faces(l) : '<i class="inc-here-wait">nessuno, per ora: entra tu per primo</i>';
      });
    });
  }
  function doors() {
    qa("li.inc-sub").forEach(function (li) {
      if (q(".inc-door", li)) return;
      li.classList.add("inc-doorway");
      li.insertAdjacentHTML("afterbegin", '<span class="inc-door" aria-hidden="true"><i class="inc-door-l"></i><i class="inc-door-r"></i></span>');
      var a = q(".bb h3 a", li);
      if (a) li.addEventListener("click", function (e) { if (!e.target.closest("a")) location.href = a.getAttribute("href"); });
    });
  }
  function sceneCards(f) {
    var main = q(".forum"), list = main && q("ol.big_list", main);
    if (!list || q(".inc-scenes")) return;
    var rows = qa(":scope > li", list).filter(function (li) { return q(".bb h3 a", li); });
    if (!rows.length) return;
    var cards = rows.map(function (li) {
      var a = q(".bb h3 a", li), href = a.getAttribute("href") || "", t = (href.match(/t=(\d+)/) || [])[1] || ((li.className.match(/\bt(\d+)/) || [])[1]) || "";
      var desc = txt(q(".bb .desc", li)), au = txt(q(".xx a", li)), rp = txt(q(".yy .replies em", li)) || "0", vw = txt(q(".yy .views em", li)) || "0";
      var when = txt(q(".zz .when", li)), wt = parseWhen(when);
      var closed = /(^|\s)(closed|lock|locked)(\s|$)/.test(li.className) || !!q('.aa img[src*="lock"], .aa img[alt*="hius"], .aa img[title*="hius"]', li);
      return '<article class="inc-scard' + (/(^|\s)on(\s|$)/.test(li.className) ? " is-new" : "") + '" data-t="' + t + '" data-st="' + (closed ? "closed" : "open") + '" data-mine="0" data-when="' + esc(when) + '">' +
        '<a class="inc-scard-lnk" href="/?t=' + t + '&amp;view=getlastpost" aria-label="' + esc(txt(a)) + '"></a>' +
        '<div class="inc-scard-top"><span class="inc-scard-st">' + (closed ? "Chiusa" : "In corso") + '</span><time>' + esc(wt ? ago(wt) : when) + "</time></div>" +
        '<h3><a href="/?t=' + t + '">' + esc(txt(a)) + "</a></h3>" + (desc ? '<p class="inc-scard-d">' + ico("pin", 13) + esc(desc) + "</p>" : "") +
        '<div class="inc-scard-cast"><span class="inc-scard-faces"><i class="inc-scard-wait"></i><i class="inc-scard-wait"></i></span><span class="inc-scard-turn">Si contano i turni…</span></div>' +
        '<footer><span><b>' + esc(rp) + "</b> " + (rp === "1" ? "risposta" : "risposte") + "</span><span><b>" + esc(vw) + "</b> visite</span><span>aperta da <b>" + esc(au) + "</b></span></footer></article>";
    }).join("");
    var wrap = el("section", "inc-scenes", '<header class="inc-scenes-h"><div><small class="inc-kicker">Le scene di questo luogo</small><h2>Cosa succede qui</h2></div>' +
      '<nav class="inc-scenes-f">' + [["all", "Tutte"], ["mine", "Tocca a me"], ["open", "In corso"], ["closed", "Chiuse"]].map(function (x, i) { return '<button type="button" data-fl="' + x[0] + '"' + (i ? "" : ' class="on"') + ">" + x[1] + (x[0] === "mine" ? ' <i data-inc-minec></i>' : "") + "</button>"; }).join("") + "</nav>" +
      '<button type="button" class="inc-scenes-v" data-v="list" title="Vista elenco">' + ico("list", 16) + "<span>Elenco</span></button></header>" +
      '<div class="inc-scenes-g" data-fl="all">' + cards + '</div><p class="inc-scenes-none">Nessuna scena qui con questo filtro.</p>');
    var top = q(".navsub.top");
    main.parentNode.insertBefore(wrap, top && top.parentNode === main.parentNode ? top : main);
    main.classList.add("inc-folded");
    wrap.addEventListener("click", function (e) {
      var b = e.target.closest("[data-fl]");
      if (b && b.tagName === "BUTTON") {
        qa(".inc-scenes-f button", wrap).forEach(function (x) { x.classList.toggle("on", x === b); });
        var g = q(".inc-scenes-g", wrap), fl = b.getAttribute("data-fl");
        g.setAttribute("data-fl", fl);
        var any = qa(".inc-scard", g).some(function (c) { return fl === "all" || (fl === "mine" ? c.getAttribute("data-mine") === "1" : c.getAttribute("data-st") === fl); });
        wrap.classList.toggle("is-none", !any);
        return;
      }
      var v = e.target.closest(".inc-scenes-v");
      if (v) {
        var lst = !wrap.classList.contains("is-list");
        wrap.classList.toggle("is-list", lst);
        main.classList.toggle("inc-folded", !lst);
        v.innerHTML = ico(lst ? "cards" : "list", 16) + "<span>" + (lst ? "Scene" : "Elenco") + "</span>";
        ss("scenes-list", lst ? "1" : null);
      }
    });
    if (ss("scenes-list")) q(".inc-scenes-v", wrap).click();
    var me = myId();
    Promise.all([xByT(), me ? I.d.mine() : Promise.resolve([])]).then(function (r) {
      var keys = {};
      r[1].forEach(function (c) { keys["pg:" + c.t] = 1; });
      if (me) keys["m:" + me] = 1;
      var mineN = 0;
      return xPool(qa(".inc-scard", wrap), 4, function (c) {
        var t = c.getAttribute("data-t"), wh = c.getAttribute("data-when"), hit = ls("sc:" + t);
        var p = hit && hit.w === wh && hit.tr ? Promise.resolve(hit.tr) : xTurn({ t: t }, r[0]).then(function (tr) { if (tr) ls("sc:" + t, { w: wh, tr: { order: tr.order, names: tr.names, pics: tr.pics, next: tr.next, last: tr.last } }); return tr; });
        return p.then(function (tr) {
          var fc = q(".inc-scard-faces", c), tn = q(".inc-scard-turn", c);
          if (!tr || !tr.order.length) { fc.innerHTML = ""; tn.textContent = ""; return; }
          fc.innerHTML = faces(tr.order.slice(0, 6).map(function (k) { return { k: k, n: tr.names[k], p: tr.pics[k], t: k.indexOf("pg:") === 0 ? k.slice(3) : "" }; }), "is-s") + (tr.order.length > 6 ? "<em>+" + (tr.order.length - 6) + "</em>" : "");
          if (c.getAttribute("data-st") === "closed") { tn.textContent = "Scena chiusa"; return; }
          if (tr.order.length < 2) { tn.innerHTML = "<span>Aspetta un compagno di scena</span>"; return; }
          var mine = keys[tr.next];
          if (mine) { c.setAttribute("data-mine", "1"); c.classList.add("is-mine"); mineN++; }
          tn.innerHTML = '<i class="inc-scard-dot"></i><span>' + (mine ? "Tocca a te, come <b>" + esc(tr.names[tr.next] || "") + "</b>" : "Tocca a <b>" + esc(tr.names[tr.next] || "") + "</b>") + "</span>";
        });
      }).then(function () { var n = q("[data-inc-minec]", wrap); if (n) n.textContent = mineN ? String(mineN) : ""; });
    });
  }
  function topicScene() {
    var f = fid(), h = q(".inc-th");
    if (!h || !isGame(f) || h.getAttribute("data-wand")) return;
    var k = wxOf(f);
    h.classList.add("inc-sh-scene", "wx-" + k);
    fx(h, k, { density: k === "snow" ? .7 : .9 });
    wand(h);
  }
  function castle() {
    var id = d.body.id, f = fid();
    if (id === "forum" && isGame(f)) {
      sectionScene(f, q(".inc-sh"));
      doors();
      sceneCards(f);
    } else if (id === "forum") {
      var h = q(".inc-sh");
      if (h) wand(h);
    }
    if (id === "topic") topicScene();
  }
  I.castle = { scene: castleScene, atlas: atlas, gallery: gallery, fx: fx, wand: wand, activity: activity, presence: presence };
  /* =====================================================================
     v11 · IL PENSATOIO - il ponte tra il motore del forum e l'app
     L'app del prototipo legge window.INC.c (gli attrezzi) e window.INCP (i dati):
     qui li riempiamo con i dati veri del forum.
     ===================================================================== */
  function pzSplit(v) { return String(v || "").split(/\s*[,;]\s*/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function pzSec(c, keys) {
    var s = c.secs || {};
    keys = [].concat(keys);
    for (var i = 0; i < keys.length; i++) if (s[keys[i]]) return String(s[keys[i]]).replace(/\[\/?[a-z]+[^\]]*\]/gi, "").trim();
    return "";
  }
  function pzImgUrl(id, w, h, faces) {
    if (!id) return "";
    if (/^\d{9,}-[a-z0-9]+$/i.test(id)) return "https://images.unsplash.com/photo-" + id + "?w=" + (w || 600) + (h ? "&h=" + h : "") + "&fit=crop" + (faces ? "&crop=faces" : "") + "&q=62&auto=format";
    return id;
  }
  var PZ = (window.INCP = window.INCP || {});
  PZ.F = function (id, w, h) { return pzImgUrl(id, w, h, true); };
  PZ.P = function (id, w, h) { return pzImgUrl(id, w || 1400, h, false); };
  PZ.PGS = {}; PZ.ME = ""; PZ.MINE = []; PZ.OWLS = []; PZ.OWL_NEW = []; PZ.FIRE = []; PZ.LATEST = []; PZ.AWARDS = [];
  PZ.CUP = { grifondoro: 0, tassorosso: 0, corvonero: 0, serpeverde: 0 }; PZ.ADS = []; PZ.ACT = {}; PZ.PRS = {}; PZ.STATS = {};
  PZ.GAZ = { kicker: "Prima pagina", head: "Il castello aspetta le sue storie", img: "1660991001601-6d89b1ec3bf2", body: [], sk: [] };

  var ACTS = ["studiare", "scrutare", "rintracciare", "preparare", "duellare", "sgattaiolare", "destreggiarsi", "scardinare", "percepire", "imporsi", "frequentare", "convincere"];
  function pzAct(c) {
    var o = {};
    ACTS.forEach(function (k) { var v = I.d.num(c[k]); o[k] = v == null ? 0 : Math.max(0, Math.min(4, v)); });
    return o;
  }
  function pzPg(c) {
    var hk = houseKey(c.casa) || "", stud = /stud/.test(fold(c.ruolo));
    var anno = c.anno ? (/^\d+$/.test(c.anno) ? roman(+c.anno) + " anno" : c.anno) : "";
    var ruolo = [c.ruolo || "", stud ? anno : c.occupazione || ""].filter(Boolean).join(" · ");
    var w = String(c.bacchetta || "").split(/\s*,\s*/);
    var ab = {};
    [["FOR", "forza"], ["DES", "destrezza"], ["COS", "costituzione"], ["INT", "intelligenza"], ["SAG", "saggezza"], ["CAR", "carisma"]].forEach(function (x) {
      var v = I.d.num(c[x[1]]);
      ab[x[0]] = v == null ? 10 : v;
    });
    var bors = (String(c.borsellino || "").match(/\d+/g) || []).map(Number);
    while (bors.length < 3) bors.push(0);
    var leg = String((c.secs || {}).legami || "").split("\n").filter(function (l) { return l.trim(); }).map(function (l) {
      var p = l.replace(/\[\/?[a-z]+[^\]]*\]/gi, "").split("|");
      return [p[0].trim(), (p.slice(1).join("|") || "").trim()];
    });
    return {
      t: String(c.t), n: c.nome || "Senza nome", nick: c.alias ? "detto “" + c.alias + "”" : "", casa: hk, ruolo: ruolo || "Strega o mago",
      img: c.ritratto || "", sangue: c.sangue || "—", eta: c.eta || "—", nascita: c.nascita || "—", res: c.residenza || "—", occ: c.occupazione || "",
      bac: [w[0] || "—", w[1] || "—", w[2] || "—", w.slice(3).join(", ") || "—"],
      patr: [c.patronus || "Non ancora evocato", ""], moll: [c.molliccio || "L’armadio, per ora, è vuoto.", c.molliccio ? "Riddikulus!" : "Niente da ridicolizzare."],
      amo: c.amortentia ? pzSplit(c.amortentia) : null, cit: String(c.citazione || "").replace(/^["“«]|["”»]$/g, ""),
      liv: I.d.num(c.livello) || 1, pf: c.pf || "—", ca: c.ca || "—", ab: ab, comp: pzSplit(c.competenze), tal: pzSplit(c.talenti),
      dons: c.doni || "Nessuno", corr: Math.max(0, Math.min(2, I.d.num(c.corruzione) || 0)), bors: bors.slice(0, 3),
      inv: pzSplit(c.inventario), asp: pzSec(c, "aspetto"), car: pzSec(c, "carattere"), sto: pzSec(c, "storia"), mag: pzSec(c, ["magia", "poteri"]),
      leg: leg, player: c.player || "", mid: c.mid || "", status: c.status || "", sec: c.sec || "", raw: c,
      disc: c.disciplina || c.classe || c.vocazione || "", act: pzAct(c), stress: Math.max(0, Math.min(9, I.d.num(c.stress) || 0)),
      traumi: pzSplit(c.traumi), doti: pzSplit(c.doti || c.talenti), ferite: pzSplit(c.ferite), gal: c.galeoni || c.borsellino || ""
    };
  }
  function pzChars(list) {
    var pgs = {};
    (list || []).forEach(function (c) { if (c && c.t) pgs[String(c.t)] = pzPg(c); });
    PZ.PGS = pgs;
    var me = myId();
    PZ.MINE = Object.keys(pgs).filter(function (k) { var p = pgs[k]; return me && p.mid === me && (p.status === "approvata" || p.status === "png"); });
    var cur = I.d.current();
    PZ.ME = cur && pgs[cur] ? cur : PZ.MINE[0] || "";
    /* i legami: dal nome alla chiave */
    Object.keys(pgs).forEach(function (k) {
      pgs[k].leg = pgs[k].leg.map(function (l) { return [pzByName(l[0]) || l[0], l[1]]; });
    });
  }
  function pzByName(n) {
    var f = fold(n);
    if (!f) return "";
    var ks = Object.keys(PZ.PGS);
    for (var i = 0; i < ks.length; i++) if (fold(PZ.PGS[ks[i]].n) === f) return ks[i];
    for (i = 0; i < ks.length; i++) if (fold(PZ.PGS[ks[i]].n).indexOf(f) === 0) return ks[i];
    return "";
  }
  /* il primo personaggio di un giocatore, per dare un volto all'ultimo messaggio */
  function pzByMid(mid) {
    var ks = Object.keys(PZ.PGS);
    for (var i = 0; i < ks.length; i++) if (PZ.PGS[ks[i]].mid === String(mid) && PZ.PGS[ks[i]].status !== "cimitero") return ks[i];
    return "";
  }
  /* la prima pagina: gufi, premi, coppa e gazzetta scritti nel riquadro "homepage" */
  function pzCfg() {
    var cfg = homeCfg();
    if (!cfg) return;
    PZ.OWLS = (cfg.owls || []).map(function (o) { return { d: o.date || "", t: o.title || "", x: o.text || "", go: o.href || "/?f=" + S.bacheca }; });
    PZ.OWL_NEW = PZ.OWLS.length > 3 ? PZ.OWLS.slice(3) : [];
    PZ.OWLS = PZ.OWLS.slice(0, 3);
    PZ.AWARDS = (cfg.awards || []).map(function (a) { return { pg: pzByName(a.pg) || a.pg, name: a.pg, a: a.award, say: String(a.note || "").replace(/<[^>]+>/g, "") }; });
    if (cfg.cup) String(cfg.cup.pts || "").split(",").forEach(function (p) { var m = p.split(":"); if (m.length === 2 && houseKey(m[0])) PZ.CUP[houseKey(m[0])] = +m[1] || 0; });
    if (cfg.cup && cfg.cup.note) PZ.CUP_NOTE = cfg.cup.note;
    var h = cfg.head || {};
    if (h.title) {
      PZ.GAZ.kicker = h.kicker || PZ.GAZ.kicker; PZ.GAZ.head = h.title; PZ.GAZ.href = h.href || "";
      if (h.img) PZ.GAZ.img = h.img;
      var tmp = el("div", "", h.text || "");
      PZ.GAZ.body = qa("p", tmp).map(txt).filter(Boolean);
      if (!PZ.GAZ.body.length && txt(tmp)) PZ.GAZ.body = [txt(tmp)];
      PZ.GAZ.sk = String(h.sk || "").split(";").map(function (x) { return x.split("|"); }).filter(function (x) { return x.length === 2 && x[0].trim(); }).map(function (x) { return [x[0].trim(), x[1].trim()]; });
    }
  }
  /* le ultime attivita' dalla prima pagina del forum */
  function pzLatest() {
    PZ.LATEST = recentRows().slice(0, 6).map(function (r) {
      var mid = ((r.whoHref || "").match(/MID=(\d+)/i) || [])[1] || "";
      return { t: r.topic, href: r.href, where: r.sec, when: r.t ? ago(r.t) : r.when, who: r.who, mid: mid, f: r.f, game: r.game };
    });
  }
  /* quanto si gioca: ACT[f] = [titolo, minuti fa, t] */
  function pzActivity() {
    return activity().then(function (m) {
      var out = {}, now = Date.now();
      Object.keys(m).forEach(function (f) { if (m[f].n) out[f] = [m[f].title, Math.max(1, Math.round((now - m[f].last) / 60000)), m[f].t]; });
      PZ.ACT = out;
      ls("pz-act", { at: now, act: out });
      return out;
    });
  }
  (function () { var c = ls("pz-act"); if (c && c.act) PZ.ACT = c.act; })();
  /* l'ultima scena accesa, per l'ampolla V */
  function pzLastScene() {
    var best = null;
    Object.keys(PZ.ACT).forEach(function (f) { var a = PZ.ACT[f]; if (!best || a[1] < best[1]) best = [a[0], a[1], a[2], f]; });
    return best;
  }
  PZ.load = function () {
    var c = ls("chars");
    if (c && c.list) pzChars(c.list);
    pzCfg();
    return I.d.chars().then(function (l) { pzChars(l); pzCfg(); return PZ; });
  };
  PZ.lastScene = pzLastScene;
  PZ.pg = pzPg;
  PZ.activity = pzActivity;
  PZ.latest = pzLatest;
  PZ.byName = pzByName;
  PZ.byMid = pzByMid;
  PZ.presence = presence;

  I.c = {
    q: q, qa: qa, esc: esc, el: el, fold: fold, ago: ago, areaOf: areaOf, houseKey: houseKey, roman: roman, icDate: icDate, term: term, schoolYear: schoolYear,
    moon: moon, moonSvg: moonSvg, ico: ico, ICO: ICO, photo: photo, PH: PH, PLACES: PLACES, AREAS: AREAS, OFF: OFF, HOUSES: HOUSES, S: S, NAMES: NAMES, TREE: TREE,
    PARENT: PARENT, famOf: famOf, areaFs: areaFs, wxOf: wxOf, WXN: WXN, fx: fx, wand: wand, castleSvg: castleSvg, atlasSvg: atlasSvg, ATLAS: ATLAS,
    hourglass: hourglass, GEM: GEM, xDay: xDay, n1: n1, rng: rng, MOTION: MOTION, FINE: FINE,
    ls: ls, ss: ss, api: api, myId: myId, isStaff: isStaff, fid: fid, tid: tid, isGame: isGame, param: param, txt: txt, SHEETS: SHEETS, CERCASI: CERCASI,
    xFind: xFind, xNotebook: xNotebook, xGameTopics: xGameTopics, xTurn: xTurn, xByT: xByT, xPool: xPool, xThreads: xThreads,
    idle: idle, parseWhen: parseWhen
  };
/* ---------- Incantatio · il sistema (Forged in the Dark, riscritto per il 1986) ---------- */
(function () {
  var ATTR = [
    { k: "ingegno", n: "Ingegno", s: "la testa: capire, cercare, preparare", c: "#d9d9d9", act: [
      ["studiare", "Studiare", "Leggere, ricordare, confrontare. Libri, rune, appunti, una scena del crimine."],
      ["scrutare", "Scrutare", "Guardarsi intorno e capire cosa sta per succedere: un’uscita, un tranello, una bugia nell’aria."],
      ["rintracciare", "Rintracciare", "Seguire una pista: orme, gufi, voci di corridoio, l’odore di un incantesimo appena lanciato."],
      ["preparare", "Preparare", "Pozioni, amuleti, trappole, piani. Tutto quello che si fa prima, con calma e con le mani."]
    ] },
    { k: "polso", n: "Polso", s: "il corpo e la bacchetta sotto pressione", c: "#d9d9d9", act: [
      ["duellare", "Duellare", "Incantesimi contro qualcuno che risponde. Scudi, disarmi, Schiantesimi, una ritirata ordinata."],
      ["sgattaiolare", "Sgattaiolare", "Passare senza farsi vedere: corridoi dopo il coprifuoco, l’Ufficio Misteri, il dormitorio sbagliato."],
      ["destreggiarsi", "Destreggiarsi", "Mani veloci e piedi leggeri: una scopa, una tasca altrui, una Pluffa, una scala che si muove."],
      ["scardinare", "Scardinare", "Rompere, forzare, far saltare. Porte, protezioni, muri, e qualche volta le regole."]
    ] },
    { k: "cuore", n: "Cuore", s: "la magia sottile e le persone", c: "#d9d9d9", act: [
      ["percepire", "Percepire", "Sentire la magia: un incantesimo nascosto, un ritratto che finge di dormire, una presenza nella stanza."],
      ["imporsi", "Imporsi", "Farsi obbedire: da un elfo, da un Prefetto, da una creatura, dalla propria paura."],
      ["frequentare", "Frequentare", "Conoscere la gente giusta: un barista dei Tre Manici, un impiegato del Ministero, il tuo vecchio compagno di dormitorio."],
      ["convincere", "Convincere", "Parole, sorrisi, mezze verità. Il modo più antico di far cambiare idea a qualcuno."]
    ] }
  ];
  var DISC = [
    { k: "incantatore", n: "Incantatore", c: "#ffcc5c", c2: "#fff1c4", motto: "Una bacchetta, una parola, ed è fatta.",
      s: "incanti, scudi, duello",
      d: "Chi ha la mano ferma e la pronuncia perfetta. A Hogwarts è il primo a imparare un incanto nuovo; fuori, è quello che si mette davanti agli altri quando la situazione si scalda.",
      start: ["Duellare", "Percepire"],
      dote: ["Bacchetta pronta", "Quando lanci un incanto di grado I o II con l’azione Duellare, il primo tiro della scena ha +1 dado."],
      abil: [
        ["Protego Maxima", "Puoi resistere per un alleato vicino a te, anche se il colpo non era diretto a te."],
        ["Non verbale", "Lanci incantesimi senza parlare: niente rumore, nessuno capisce cosa hai fatto finché non è troppo tardi."],
        ["Duellante da club", "Contro un solo avversario in duello, la tua posizione migliora di un gradino."],
        ["Pioggia di scintille", "Quando spingi un incantesimo, puoi colpire fino a tre bersagli invece di uno."],
        ["Mano sicura", "Una volta per scena, ritira un dado di un tiro di Duellare o Destreggiarsi."],
        ["Contro-maledizione", "Quando qualcuno ti lancia contro un incantesimo, puoi spendere 1 stress per annullarne l’effetto peggiore."]
      ],
      xp: "Hai risolto una situazione difficile con un incantesimo lanciato al momento giusto." },
    { k: "trasfiguratore", n: "Trasfiguratore", c: "#7ee0d6", c2: "#d8fffa", motto: "Niente si crea, tutto si trasforma. Anche tu.",
      s: "forma e materia",
      d: "La disciplina della pazienza e della precisione. Una tazza diventa un topo, un topo diventa una tazza, e qualcuno, un giorno, diventa un animale senza bisogno di bacchetta.",
      start: ["Preparare", "Scardinare"],
      dote: ["Forma provvisoria", "Puoi trasfigurare un oggetto in un altro della stessa taglia per una scena, senza tiro, se nessuno ti mette fretta."],
      abil: [
        ["Animagus in corso", "Hai cominciato il lungo percorso: ogni volta che avanzi, segna un passo (servono quattro passi, e il Ministero vuole saperlo)."],
        ["Mutaforma", "Puoi cambiare un tratto del tuo aspetto (capelli, occhi, voce) per una scena. Spendi 1 stress per due tratti."],
        ["Materia viva", "Quando trasfiguri un oggetto in una creatura, la creatura obbedisce a un tuo ordine semplice."],
        ["Rimettere a posto", "Annulli una trasfigurazione altrui con un tiro di Percepire, anche se è stata fatta da qualcuno più bravo di te."],
        ["Il muro che non c’era", "Una volta per scena crei una barriera di pietra, legno o ghiaccio che regge un colpo di gravità 2."],
        ["Precisione di McGranitt", "Quando tiri per trasfigurare, un 4 o 5 conta come 6 se non sei sotto pressione."]
      ],
      xp: "Hai cambiato la forma di qualcosa, o di te stesso, per cambiare il corso della scena." },
    { k: "pozionista", n: "Pozionista", c: "#4cd08a", c2: "#c9ffe0", motto: "Il calderone non perdona chi ha fretta.",
      s: "calderoni, veleni, antidoti",
      d: "Chi sa che la magia più sottile non si urla: si misura, si mescola, si lascia sobbollire. Guarisce, avvelena, rende fortunati o sinceri, a seconda di cosa c’è nella fiala.",
      start: ["Preparare", "Studiare"],
      dote: ["Scorta personale", "All’inizio di ogni giocata hai due fiale di una pozione comune a scelta (Antidoto, Pozione Rimpolpasangue, Filtro Calmante)."],
      abil: [
        ["Bezoar in tasca", "Sei sempre pronto a un veleno: quando qualcuno viene avvelenato vicino a te, puoi annullarne l’effetto peggiore."],
        ["Felix in miniatura", "Una volta per giocata, un tuo alleato può trasformare un fallimento in un successo parziale."],
        ["Mani da guaritore", "Quando curi qualcuno, le sue ferite scendono di un livello in più."],
        ["Alambicchi nascosti", "Prepari una pozione in metà del tempo, in qualsiasi luogo, con quello che trovi."],
        ["Veritaserum (quasi)", "Con una goccia nel tè, il prossimo tiro di Convincere sullo stesso bersaglio ha +1 dado."],
        ["Vapori", "Lanci una fiala che riempie una stanza di fumo, sonno o risate. Chi è dentro resiste con Cuore."]
      ],
      xp: "Una pozione, un veleno o un antidoto ha cambiato le sorti della scena." },
    { k: "erborista", n: "Erborista", c: "#a8cf52", c2: "#eaffc4", motto: "Ogni pianta morde, se la tratti male.",
      s: "piante, terra, rimedi",
      d: "Chi passa più tempo nelle serre che in Sala Grande e ne esce con le mani sporche e un sorriso. Conosce la Mandragola, il Tranello del Diavolo e la pazienza delle cose che crescono.",
      start: ["Studiare", "Frequentare"],
      dote: ["Pollice verde", "Le piante magiche non ti attaccano per prime, e capisci sempre se una pianta è pericolosa prima di toccarla."],
      abil: [
        ["Tranello del Diavolo", "Fai crescere rampicanti che bloccano una porta o un avversario per una scena."],
        ["Erbe di campo", "Trovi un ingrediente o un rimedio raro dove nessun altro guarderebbe. Gli alleati curati da te recuperano 1 stress."],
        ["Radici profonde", "Quando resisti a fatica, freddo o veleni, hai +1 dado."],
        ["Tentacula", "Hai una pianta tua, carnivora e affezionata: conta come un alleato di qualità 1 che cresce con te."],
        ["Linfa e silenzio", "In un bosco, un parco o una serra ti muovi senza farti notare: posizione migliore per Sgattaiolare."],
        ["Mandragola adulta", "Una volta per giocata, chi non ha paraorecchie nella scena cade a terra stordito."]
      ],
      xp: "Una pianta, un rimedio o la natura stessa ti hanno dato ragione." },
    { k: "magizoologo", n: "Magizoologo", c: "#f08a3c", c2: "#ffe0c2", motto: "Le creature non sono mostri. Quasi mai.",
      s: "creature, tracce, richiami",
      d: "Chi ha sempre una tasca piena di briciole per un Asticello e una cicatrice da raccontare. Legge le tracce, calma gli Ippogrifi, sa quando inchinarsi e quando scappare.",
      start: ["Rintracciare", "Imporsi"],
      dote: ["Compagno", "Hai una creatura con te (un Kneazle, un Asticello, un gufo speciale): ti aiuta come un alleato e ti avverte del pericolo."],
      abil: [
        ["Inchino giusto", "Le creature magiche non ti attaccano per prime finché non le minacci."],
        ["Fiuto", "Segui una pista vecchia di giorni, anche su pietra, neve o acqua."],
        ["Richiamo", "Chiami una creatura comune dei dintorni (gufi, gatti, Doxy) che fa una cosa semplice per te."],
        ["Pelle dura", "Hai già preso morsi, artigli e veleni: ignori il primo livello di ferite causato da una creatura."],
        ["Valigia capiente", "Porti con te creature e attrezzi senza che nessuno se ne accorga. Una volta per giocata tiri fuori quella giusta."],
        ["Linguaggio animale", "Capisci le intenzioni di una creatura e puoi farti capire. Con i Serpentese, attenzione: il Ministero ascolta."]
      ],
      xp: "Una creatura ti ha aiutato, ti ha morso o ti ha insegnato qualcosa." },
    { k: "veggente", n: "Veggente", c: "#b18cff", c2: "#ece2ff", motto: "Ho già visto come finisce. Non ti piacerà.",
      s: "sogni, foglie di tè, profezie",
      d: "Chi sogna cose che succedono e legge il fondo delle tazze anche quando non vorrebbe. Metà dei professori non ci crede; l’altra metà le chiede consiglio di nascosto.",
      start: ["Percepire", "Scrutare"],
      dote: ["Presagio", "All’inizio di ogni giocata, scrivi un presagio in una riga. Quando si avvera, tu e un alleato recuperate 2 stress."],
      abil: [
        ["Occhio interiore", "Una volta per scena fai una domanda al Master su cosa sta per succedere: risponde il vero, ma in modo oscuro."],
        ["L’ho sognato", "Dichiari che avevi previsto una cosa: hai preparato qualcosa a riguardo (un oggetto, un appiglio) che spunta adesso."],
        ["Sfera di cristallo", "Vedi un luogo lontano che conosci per qualche istante. Costa 1 stress."],
        ["Tazze e fondi", "Quando leggi il destino di qualcuno, il suo prossimo tiro ha +1 dado o −1 dado, a tua scelta."],
        ["Già visto", "Una volta per giocata, annulli un tiro appena fatto (tuo o di un alleato) e lo fai rifare."],
        ["Profezia", "Pronunci una profezia: il Master la terrà come un orologio che si riempie da solo. Quando si completa, accade."]
      ],
      xp: "Hai visto prima degli altri, e lo hai detto ad alta voce." },
    { k: "spezzaincantesimi", n: "Spezzaincantesimi", c: "#63b8ff", c2: "#d7ecff", motto: "Ogni protezione ha un punto debole. Lo trovo io.",
      s: "rune, maledizioni, serrature",
      d: "Chi apre quello che non dovrebbe essere aperto. La Gringott li assume per le tombe d’Egitto, il Ministero per le case dei Mangiamorte, gli studenti per il reparto proibito.",
      start: ["Scardinare", "Studiare"],
      dote: ["Mani sulle rune", "Leggi e scrivi le Antiche Rune; capisci sempre di che tipo è una protezione prima di toccarla."],
      abil: [
        ["Finite!", "Quando tenti di annullare un incantesimo o una maledizione, la tua posizione migliora di un gradino."],
        ["Chiavi di tutte le porte", "Nessuna serratura comune ti ferma: magica o babbana, si apre con un tiro di qualità migliore."],
        ["Protezioni", "Una volta per scena metti una protezione su una stanza: chi entra o lancia incantesimi lì, lo sai."],
        ["Maledizione al contrario", "Quando qualcuno usa magia oscura vicino a te, puoi assorbirne una parte: subisci tu 2 stress invece del danno."],
        ["Tomba d’Egitto", "Hai già visto di peggio: hai +1 dado per resistere a trappole, maledizioni e paure antiche."],
        ["Firma magica", "Riconosci chi ha lanciato un incantesimo dalla traccia che ha lasciato, se lo hai già visto lanciare una volta."]
      ],
      xp: "Hai spezzato, aggirato o capito una protezione, una maledizione o una serratura." },
    { k: "maledettore", n: "Maledettore", c: "#ff3355", c2: "#ffc8d1", motto: "Tutto ha un prezzo. Anche la conoscenza.",
      s: "magia oscura, a un prezzo",
      d: "Chi ha aperto il libro sbagliato e non è riuscito a chiuderlo. Conosce maledizioni, fatture e scorciatoie che il Ministero vieta. Non è per forza cattivo: è solo disposto a pagare.",
      start: ["Imporsi", "Duellare"],
      dote: ["Il prezzo", "Quando usi magia oscura, puoi pagare 2 stress per ottenere effetto grande. Se ti segnano un trauma così, è un trauma oscuro."],
      abil: [
        ["Fattura gentile", "Le tue fatture minori (Furnunculus, Tarantallegra, Pungiglione) non lasciano tracce che il Ministero possa seguire."],
        ["Voce che ferma", "Una volta per scena, con una parola, blocchi qualcuno sul posto finché non resiste con Cuore."],
        ["Sangue freddo", "Paura, dolore e interrogatori: hai +1 dado per resistere."],
        ["Libro proibito", "Conosci un incantesimo oscuro di grado III. Usarlo è sempre posizione disperata, e qualcuno se ne accorgerà."],
        ["Ombra in tasca", "Spendi 1 stress per sparire da una stanza buia mentre nessuno ti guarda."],
        ["Cicatrice", "Ignori il primo livello di ferite in una scena; ma chi ti guarda bene vede che qualcosa in te è cambiato."]
      ],
      xp: "Hai scelto la strada oscura per ottenere quello che volevi, e hai pagato il prezzo." }
  ];
  var DK = {};
  DISC.forEach(function (x) { DK[x.k] = x; });
  function fold(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]/g, ""); }
  function discOf(p) {
    if (!p) return null;
    var raw = p.disc || p.disciplina || p.classe || "";
    var f = fold(raw);
    if (!f) return null;
    for (var i = 0; i < DISC.length; i++) if (f.indexOf(DISC[i].k.slice(0, 7)) >= 0) return DISC[i];
    return null;
  }
  var RULES = [
    ["Il tiro", "Quando fai qualcosa di rischioso, scegli l’azione che descrive come lo fai e tira tanti dadi a sei facce quanti sono i punti in quell’azione (da 0 a 4). Tieni il risultato più alto. Con 0 punti tiri due dadi e tieni il più basso.", [["6", "Ce la fai, e bene."], ["4 · 5", "Ce la fai, ma con un prezzo: una complicazione, un danno, meno effetto."], ["1 · 3", "Non ce la fai, e le cose peggiorano."], ["6 · 6", "Critico: ce la fai con un vantaggio in più."]]],
    ["Posizione ed effetto", "Prima di tirare, il Master (o chi gioca la scena con te) dice quanto è rischioso e quanto puoi ottenere. Puoi cambiare la tua posizione con un piano migliore, un aiuto o una spinta.", [["Controllata", "Hai tempo e spazio. Se va male, riprovi."], ["Rischiosa", "La normalità a Hogwarts e fuori: se va male, fa male."], ["Disperata", "Stai giocando col fuoco. Ma se va bene, segni esperienza."], ["Effetto", "Limitato, standard o grande: quanto cambia il mondo se riesci."]]],
    ["Stress e traumi", "Hai nove caselle di stress. Lo spendi per spingerti oltre o per evitare il peggio. Quando la nona si riempie, prendi un trauma (Ossessionato, Paranoico, Freddo, Spericolato, Instabile…) e svuoti lo stress. Al quarto trauma il personaggio lascia il gioco attivo.", [["Spingersi", "2 stress: +1 dado, oppure effetto migliore."], ["Aiutare", "1 stress: un alleato ha +1 dado."], ["Resistere", "Tiri l’attributo: subisci 6 meno il dado più alto in stress, e il danno si riduce o sparisce."], ["Sfogarsi", "Fra una giocata e l’altra, un vizio o un conforto (Burrobirra, Quidditch, lettere a casa) toglie stress."]]],
    ["Ferite", "Le ferite hanno tre livelli: lievi (−1 dado su quello che le riguarda), serie (−1 dado su tutto) e gravi (hai bisogno di aiuto: San Mungo, Madama Chips o un Pozionista). Oltre il terzo livello, il personaggio è in pericolo di vita.", []],
    ["La magia", "Tutti i maghi lanciano incantesimi: un incantesimo è il modo in cui fai un’azione. Uno Schiantesimo in duello si tira con Duellare, un Alohomora con Scardinare, un Revelio con Percepire. Gli incantesimi hanno tre gradi.", [["Grado I", "Li conosce chiunque abbia finito il primo anno."], ["Grado II", "Servono il quinto anno, oppure la disciplina giusta."], ["Grado III", "Solo nella tua disciplina, o pagando 2 stress per provarci lo stesso."], ["Senza Perdono", "Avada Kedavra, Crucio e Imperio portano dritti ad Azkaban. Nel gioco esistono; nei post dei personaggi giocanti, no."]]],
    ["Orologi", "Le cose che richiedono tempo (un piano, una ricerca, un pericolo che si avvicina) si segnano con un orologio di 4, 6 o 8 spicchi. Ogni passo avanti riempie uno spicchio; quando è pieno, succede.", []],
    ["Avanzare", "Segni esperienza quando tiri in posizione disperata, quando usi la tua disciplina come dice il suo segno e quando la tua storia (legami, casa, segreti) cambia la scena. Con sei punti, sali di un punto in un’azione o prendi una nuova dote della disciplina.", []]
  ];
  window.PZ_SYS = { ATTR: ATTR, DISC: DISC, DK: DK, discOf: discOf, RULES: RULES, fold: fold };
})();
/* ---------- Incantatio · l'animazione di ogni disciplina, dietro il ritratto ---------- */
(function () {
  function R(n, s) { var x = Math.sin(n * 12.9898 + (s || 0) * 78.233) * 43758.5453; return x - Math.floor(x); }
  function pt(a, r) { return [(Math.cos(a) * r).toFixed(1), (Math.sin(a) * r).toFixed(1)]; }
  function star(x, y, s) { return "M" + x + " " + (y - s) + "L" + (x + s * .28) + " " + (y - s * .28) + "L" + (x + s) + " " + y + "L" + (x + s * .28) + " " + (y + s * .28) + "L" + x + " " + (y + s) + "L" + (x - s * .28) + " " + (y + s * .28) + "L" + (x - s) + " " + y + "L" + (x - s * .28) + " " + (y - s * .28) + "Z"; }
  function dl(i, step, mod) { return "animation-delay:-" + ((i * step) % (mod || 9)).toFixed(2) + "s"; }
  var FX = {
    incantatore: function () {
      var s = '<circle class="f-st f-rot" r="93" stroke-dasharray="1.5 6"/><g class="f-rotr"><circle class="f-bb" r="100"/>';
      for (var i = 0; i < 24; i++) { var a = i / 24 * Math.PI * 2, p = pt(a, 80), q = pt(a, i % 2 ? 84 : 88); s += '<path class="f-st" d="M' + p[0] + " " + p[1] + "L" + q[0] + " " + q[1] + '"/>'; }
      s += '<circle class="f-st f-dim" r="76"/></g>';
      s += '<g class="f-rot2"><circle class="f-bb" r="100"/><path class="f-tr" d="M-88 -20A90 90 0 0 1 20 -88"/><path class="f-tr" style="animation-delay:-1.3s" d="M88 30A92 92 0 0 1 -10 92"/><path class="f-tr" style="animation-delay:-2.4s" d="M-60 70A94 94 0 0 1 -94 0"/></g>';
      for (var j = 0; j < 12; j++) { var b = j / 12 * Math.PI * 2 + R(j) * .4, r = 84 + R(j, 2) * 14, c = pt(b, r); s += '<path class="f-fill f-glint" style="' + dl(j, 0.73, 4.6) + '" d="' + star(+c[0], +c[1], 3 + R(j, 3) * 4) + '"/>'; }
      return s;
    },
    trasfiguratore: function () {
      var hex = "", tri = "";
      for (var i = 0; i < 6; i++) { var p = pt(i / 6 * Math.PI * 2 - Math.PI / 2, 86); hex += (i ? "L" : "M") + p[0] + " " + p[1]; }
      for (var k = 0; k < 3; k++) { var t = pt(k / 3 * Math.PI * 2 - Math.PI / 2, 96); tri += (k ? "L" : "M") + t[0] + " " + t[1]; }
      return '<g class="f-rot"><circle class="f-bb" r="100"/><rect class="f-st" x="-66" y="-66" width="132" height="132" rx="2"/></g><g class="f-rotr"><path class="f-st f-morph" d="' + hex + 'Z"/></g><g class="f-rot2"><path class="f-st f-dim" d="' + tri + 'Z"/></g>' +
        '<circle class="f-st f-dim" r="94" stroke-dasharray="20 8 2 8"/>' +
        [0, 1, 2, 3, 4, 5].map(function (i) { var p = pt(i / 6 * Math.PI * 2 - Math.PI / 2, 86); return '<circle class="f-fill f-pulse" style="' + dl(i, .5, 3) + '" cx="' + p[0] + '" cy="' + p[1] + '" r="2.6"/>'; }).join("");
    },
    pozionista: function () {
      var s = '<ellipse class="f-st f-pulse" cx="0" cy="88" rx="78" ry="10"/><ellipse class="f-st f-dim" cx="0" cy="88" rx="92" ry="13"/>';
      for (var i = 0; i < 16; i++) { var x = -84 + R(i) * 168, r = 1.6 + R(i, 5) * 4.2; s += '<circle class="f-st f-bub" style="' + dl(i, .61, 5) + ';--bx:' + ((R(i, 7) - .5) * 26).toFixed(0) + 'px" cx="' + x.toFixed(1) + '" cy="92" r="' + r.toFixed(1) + '"/>'; }
      s += '<path class="f-tr f-slow" d="M-92 80C-104 40 -70 20 -90 -20S-70 -70 -96 -96"/><path class="f-tr f-slow" style="animation-delay:-2s" d="M92 80C104 40 70 20 90 -20S70 -70 96 -96"/>';
      return s;
    },
    erborista: function () {
      var vine = function (sx, flip) {
        var d = "M" + 0 + " 98C" + (-40 * sx) + " 80 " + (-96 * sx) + " 60 " + (-90 * sx) + " 10S" + (-60 * sx) + " -70 " + (-20 * sx) + " -96";
        var leaves = [[-70, 60, -30], [-94, 18, 10], [-82, -34, 40], [-50, -78, 70]].map(function (l, i) {
          return '<g transform="translate(' + (l[0] * sx) + " " + l[1] + ") rotate(" + (l[2] * sx) + ')"><path class="f-leaf" style="' + dl(i, .7, 4) + '" d="M0 0C6 -6 16 -6 22 0C16 6 6 6 0 0Z"/></g>';
        }).join("");
        return '<path class="f-st f-grow" style="' + (flip ? "animation-delay:-3s" : "") + '" d="' + d + '"/>' + leaves;
      };
      var s = vine(1) + vine(-1, true);
      for (var p = 0; p < 7; p++) s += '<ellipse class="f-fill f-fall" style="' + dl(p, 1.13, 8) + ";--fx:" + ((R(p, 3) - .5) * 60).toFixed(0) + 'px" cx="' + (-70 + R(p) * 140).toFixed(0) + '" cy="-100" rx="3" ry="1.6"/>';
      return s;
    },
    magizoologo: function () {
      var feather = "M0 -14C6 -8 6 6 0 14C-6 6 -6 -8 0 -14ZM0 -14V16";
      var s = '<circle class="f-st f-rot" r="92" stroke-dasharray="3 10"/>';
      for (var i = 0; i < 6; i++) s += '<g transform="translate(' + (-80 + R(i) * 160).toFixed(0) + ' -96)"><path class="f-st f-feather" style="' + dl(i, 1.37, 9) + ";--fx:" + ((R(i, 2) - .5) * 70).toFixed(0) + 'px" d="' + feather + '"/></g>';
      for (var k = 0; k < 8; k++) {
        var a = k / 8 * Math.PI * 2 - Math.PI / 2, c = pt(a, 84), deg = a * 180 / Math.PI + 90;
        s += '<g class="f-paw" style="animation-delay:' + (k * .45).toFixed(2) + 's" transform="translate(' + c[0] + " " + c[1] + ") rotate(" + deg.toFixed(0) + ') scale(.8)"><ellipse class="f-fill" cx="0" cy="3" rx="4.2" ry="3.6"/><circle class="f-fill" cx="-4.6" cy="-3" r="1.7"/><circle class="f-fill" cx="-1.5" cy="-5.4" r="1.7"/><circle class="f-fill" cx="1.8" cy="-5.4" r="1.7"/><circle class="f-fill" cx="4.8" cy="-3" r="1.7"/></g>';
      }
      return s;
    },
    veggente: function () {
      var s = '<circle class="f-glow" r="96"/><g class="f-rot"><circle class="f-bb" r="100"/><circle class="f-st f-dim" r="90"/>';
      for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2, p = pt(a, 90), q = pt(a, 96); s += '<path class="f-st" d="M' + p[0] + " " + p[1] + "L" + q[0] + " " + q[1] + '"/><circle class="f-fill" cx="' + pt(a + .26, 93)[0] + '" cy="' + pt(a + .26, 93)[1] + '" r="1"/>'; }
      s += "</g>";
      var st = [];
      for (var k = 0; k < 14; k++) { var b = R(k) * Math.PI * 2, r = 70 + R(k, 4) * 26, c = pt(b, r); st.push(c); s += '<circle class="f-fill f-twk" style="' + dl(k, .53, 3.4) + '" cx="' + c[0] + '" cy="' + c[1] + '" r="' + (1 + R(k, 6) * 1.8).toFixed(1) + '"/>'; }
      s += '<path class="f-con" d="M' + st[0].join(" ") + "L" + st[3].join(" ") + "L" + st[7].join(" ") + "L" + st[11].join(" ") + '"/><path class="f-con" style="animation-delay:-3s" d="M' + st[2].join(" ") + "L" + st[5].join(" ") + "L" + st[9].join(" ") + '"/>';
      s += '<g transform="translate(0 -84)"><path class="f-eye f-st" d="M-16 0C-8 -8 8 -8 16 0C8 8 -8 8 -16 0Z"/><circle class="f-eye f-fill" r="3.6"/></g>';
      return s;
    },
    spezzaincantesimi: function () {
      var G = ["M-3 -5L3 -5L0 5", "M-3 5V-5L3 0L-3 5", "M0 -5V5M-3 -2L3 2", "M-3 -5L3 5M3 -5L-3 5", "M-3 -5H3V5", "M0 -5L-3 5M0 -5L3 5M-2 1H2", "M-3 0H3M0 -5V5", "M-3 -5Q3 0 -3 5"];
      var s = '<circle class="f-st f-dim" r="96"/><circle class="f-st f-dim" r="72"/>';
      for (var i = 0; i < 16; i++) { var a = i / 16 * Math.PI * 2 - Math.PI / 2, c = pt(a, 84), deg = a * 180 / Math.PI + 90; s += '<path class="f-st f-rune" style="animation-delay:' + (i * .22).toFixed(2) + 's" transform="translate(' + c[0] + " " + c[1] + ") rotate(" + deg.toFixed(0) + ') scale(1.2)" d="' + G[i % G.length] + '"/>'; }
      s += '<g class="f-brk"><path class="f-st" d="M-96 -8A96 96 0 0 1 -40 -87"/></g><g class="f-brk" style="animation-delay:-1.1s"><path class="f-st" d="M40 -87A96 96 0 0 1 96 -8"/></g><g class="f-brk" style="animation-delay:-2.2s"><path class="f-st" d="M96 8A96 96 0 0 1 40 87"/></g><g class="f-brk" style="animation-delay:-3.3s"><path class="f-st" d="M-40 87A96 96 0 0 1 -96 8"/></g>';
      s += '<path class="f-crk" d="M-72 -72L-62 -58L-70 -50L-58 -40"/><path class="f-crk" style="animation-delay:-2s" d="M74 66L62 58L68 48L56 40"/>';
      return s;
    },
    maledettore: function () {
      var s = '<g class="f-rotr"><circle class="f-bb" r="100"/>';
      for (var i = 0; i < 20; i++) { var a = i / 20 * Math.PI * 2, p = pt(a - .07, 86), q = pt(a, 97), r = pt(a + .07, 86); s += '<path class="f-thorn" d="M' + p[0] + " " + p[1] + "L" + q[0] + " " + q[1] + "L" + r[0] + " " + r[1] + '"/>'; }
      s += '<circle class="f-st f-dim" r="86"/></g>';
      for (var k = 0; k < 5; k++) { var x = -80 + k * 40; s += '<path class="f-smoke" style="' + dl(k, .9, 4.5) + '" d="M' + x + " 100C" + (x - 20) + " 60 " + (x + 24) + " 30 " + (x + 2) + " -10S" + (x - 22) + " -60 " + (x + 8) + ' -100"/>'; }
      for (var e = 0; e < 12; e++) s += '<circle class="f-fill f-ember" style="' + dl(e, .77, 6) + ";--bx:" + ((R(e, 9) - .5) * 40).toFixed(0) + 'px" cx="' + (-90 + R(e) * 180).toFixed(0) + '" cy="96" r="' + (1 + R(e, 2) * 1.8).toFixed(1) + '"/>';
      return s;
    }
  };
  window.PZ_FX = function (k, idle) {
    var D = window.PZ_SYS && PZ_SYS.DK[k];
    if (!FX[k] || !D) return "";
    return '<span class="pzfx-w pzfx-' + k + (idle ? " idle" : "") + '" style="--dc:' + D.c + ";--dc2:" + D.c2 + '" aria-hidden="true"><svg class="pzfx" viewBox="-100 -100 200 200" focusable="false">' + FX[k]() + "</svg></span>";
  };
})();
/* Incantatio - la Metropolvere: la tagboard di ForumFree come chat nel pannello, da ogni pagina.
   Il markup sta nel riquadro "in fondo" (#pzc). Dentro vive Pix, il poltergeist: /tira, /moneta, /meteo, /aiuto. */
(function () {
  function start() {
    var H = document.documentElement, L = "<";
    function q1(s, r) { return (r || document).querySelector(s); }
    function qa(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
    var box = q1("#pzc"), cl = q1("#pzcL"), cf = q1("#pzcF"), ct = q1("#pzcT"), cb = q1("#pzcBig");
    if (!box || !cl || !cf) return;
    var HOST = location.hostname.indexOf("forumfree.it") > 0 && location.hostname.indexOf("msg.") !== 0;
    if (!HOST || !H.classList.contains("pz")) { box.hidden = true; return; }
    var ME = ((q1(".menuwrap ul.left > li:first-child .nick") || {}).textContent || "").trim();
    var HC = ["#ff6a55", "#ffcc5c", "#4cd08a", "#86a8ff", "#c49bff", "#ff8fb8"], TT = 0, busy = 0, tmr = 0, ALL = [], seen = -1;
    function hcol(n) { var s = 0; for (var i = 0; n.length > i; i++) s = (s * 31 + n.charCodeAt(i)) % 9973; return HC[s % HC.length]; }
    function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }
    function tag(t, a, inner) { return L + t + (a ? " " + a : "") + ">" + (inner || "") + L + "/" + t + ">"; }
    function parse(html) {
      var d = document.createElement("ol"); d.innerHTML = html;
      return qa("li", d).map(function (li) {
        var n = q1(".nickname", li), w = q1(".when", li), c = li.cloneNode(true);
        qa("img[onclick], a[href*=\"ripe.net\"], .when, .nickname, .tsep", c).forEach(function (x) { x.parentNode.removeChild(x); });
        return { n: n ? n.textContent.trim() : "Qualcuno", w: w ? w.textContent.trim() : "", h: c.innerHTML.replace(/^(\s|&nbsp;|:)+/, "").trim() };
      });
    }
    function key(m) { return m.n + "|" + m.w + "|" + m.h; }
    function row(m, prev) {
      var pix = /^\[Pix\]/i.test(m.h.replace(/<[^>]+>/g, "").trim()), who = pix ? "Pix" : m.n, h = pix ? m.h.replace(/\[Pix\]\s*/i, "") : m.h;
      var same = prev && !prev.pix && !pix && prev.n === m.n, me = ME && m.n === ME && !pix;
      var cls = "pzm" + (m.fail ? " fail" : "") + (same ? " cont" : "") + (me ? " me" : "") + (pix ? " pix" : "") + (m.local ? " local" : "") + (m.fresh ? " fresh" : "");
      return tag("li", 'class="' + cls + '" style="--hc:' + (pix ? "#b9f5d0" : hcol(m.n)) + '"',
        (same ? "" : tag("i", 'class="av" aria-hidden="true"', pix ? "✦" : esc(who.charAt(0).toUpperCase()))) +
        tag("div", 'class="b"', (same ? "" : tag("p", 'class="by"', tag("b", "", esc(who)) + (pix ? tag("em", "", "poltergeist") : "") + tag("time", "", esc(m.w)))) + tag("p", 'class="tx"', h)));
    }
    function draw() {
      var list = ALL.slice(0, 50).reverse(), out = "", prev = null;
      list.forEach(function (m) { var pix = /^\[Pix\]/i.test(m.h.replace(/<[^>]+>/g, "").trim()); out += row(m, prev); prev = { n: m.n, pix: pix }; });
      var atEnd = cl.scrollHeight - cl.scrollTop - cl.clientHeight < 40;
      cl.innerHTML = out || tag("li", 'class="pzm-empty"', "Le braci sono tiepide. Getta un pizzico di polvere e saluta.");
      if (atEnd || seen < 0) cl.scrollTop = cl.scrollHeight;
      seen = ALL.length;
      ALL.forEach(function (m) { m.fresh = false; });
    }
    function req(body, cb2) { var x = new XMLHttpRequest(); x.open("POST", "/", true); x.setRequestHeader("Content-type", "application/x-www-form-urlencoded"); x.onreadystatechange = function () { if (x.readyState === 4) cb2(x.status === 200 ? x.responseText : null); }; x.send(body); }
    function pull(full) {
      if (busy) return; busy = 1;
      req("ajax=Tagboard&time=" + (full ? 0 : TT || 0), function (t) {
        busy = 0;
        if (t && t.indexOf(L + "li") > -1) {
          var tm = t.match(/\d+/); if (tm) TT = tm[0];
          var nu = parse(t), k = {};
          if (!nu.length) { clearTimeout(tmr); tmr = setTimeout(function () { pull(false); }, 20000); return; }
          if (full || !ALL.length) { var old = {}; ALL.forEach(function (m) { if (!m.local) old[key(m)] = 1; }); nu.forEach(function (m) { if (ALL.length && !old[key(m)]) m.fresh = true; }); ALL = nu.concat(ALL.filter(function (m) { return m.local && m.keep > Date.now(); })); }
          else { ALL.forEach(function (m) { k[key(m)] = 1; }); nu = nu.filter(function (m) { return !k[key(m)]; }); nu.forEach(function (m) { m.fresh = true; }); ALL = nu.concat(ALL.filter(function (m) { return !m.pending; })); }
          draw();
        }
        clearTimeout(tmr); tmr = setTimeout(function () { pull(false); }, box.classList.contains("big") ? 9000 : 20000);
      });
    }
    function send(v, cb3) {
      var p = { n: ME || "Tu", w: "ora", h: esc(v.replace(/^\[Pix\]\s*/i, "")), pending: true, fresh: true };
      if (/^\[Pix\]/i.test(v)) p.h = "[Pix] " + p.h;
      ALL.unshift(p); draw(); cl.scrollTop = cl.scrollHeight;
      box.classList.remove("floo"); void box.offsetWidth; box.classList.add("floo");
      busy = 1;
      req("ajax=Tagboard&ffmsg=" + escape(v.replace(/%u/g, "%u0025u").replace(/\+/g, "%u002B")), function (t) {
        busy = 0;
        if (t && t.indexOf(L + "li") > -1) {
          var nu = parse(t), tm = t.match(/\d+/);
          if (nu.length) { if (tm) TT = tm[0]; nu.forEach(function (m, i) { m.fresh = i === 0; }); ALL = nu.concat(ALL.filter(function (m) { return m.local && m.keep > Date.now(); })); draw(); }
        } else {
          p.pending = false; p.fail = true;
          var why = (t || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 140);
          local("Il fuoco ha sputato fuori il messaggio" + (why ? ": " + esc(why) : ", riprova tra qualche secondo.") + "");
        }
        setTimeout(function () { pull(false); }, 1500);
        if (cb3) cb3(t);
      });
    }
    function local(html) { ALL.unshift({ n: "Pix", w: "", h: "[Pix] " + html, local: true, keep: Date.now() + 60000, fresh: true }); draw(); cl.scrollTop = cl.scrollHeight; }
    /* Pix, il poltergeist del camino */
    var MESI = ["neve leggera sul Lago Nero", "nebbia fitta fino alle serre", "pioggia gelata contro le finestre", "cielo limpido e stelle sopra la Torre di Astronomia", "vento che fa sbattere le imposte della Guferia", "brina sui vetri e un sole pallido"];
    function cmd(v) {
      var m = v.match(/^\/(\w+)\s*(.*)$/); if (!m) return false;
      var c = m[1].toLowerCase(), a = m[2].trim(), who = ME || "Qualcuno";
      if (c === "tira" || c === "dadi" || c === "roll") {
        var n = Math.max(0, Math.min(6, parseInt(a, 10) || 1)), dd = [], i, k = n || 2;
        for (i = 0; k > i; i++) dd.push(1 + Math.floor(Math.random() * 6));
        var best = n ? Math.max.apply(null, dd) : Math.min.apply(null, dd), six = dd.filter(function (x) { return x === 6; }).length;
        var out = n && six > 1 ? "critico!" : best === 6 ? "successo pieno" : best >= 4 ? "successo parziale" : "fallimento";
        send("[Pix] " + who + " tira " + (n || "0 (due, il peggiore)") + (n === 1 ? " dado" : " dadi") + ": " + dd.join(" · ") + " → " + out);
        return true;
      }
      if (c === "moneta" || c === "zellino") { send("[Pix] " + who + " lancia uno zellino: " + (Math.random() < .5 ? "testa" : "croce") + "!"); return true; }
      if (c === "meteo") { var dd2 = new Date(), s = (dd2.getFullYear() * 400 + dd2.getMonth() * 31 + dd2.getDate()) % MESI.length; send("[Pix] Su Hogwarts oggi: " + MESI[s] + "."); return true; }
      if (c === "gufo") { local("Il gufo è partito. Se non torna, è colpa di Pix. Probabilmente."); return true; }
      local("Pix sa fare poche cose, ma le fa male: " + tag("b", "", "/tira 3") + " (dadi del sistema), " + tag("b", "", "/moneta") + ", " + tag("b", "", "/meteo") + ". Il resto lo sparge per la sala comune.");
      return true;
    }
    cf.addEventListener("submit", function (e) {
      e.preventDefault(); var v = ct.value.trim(); if (!v) return;
      ct.value = "";
      if (v.charAt(0) === "/" && cmd(v)) return;
      send(v);
    });
    if (cb) cb.addEventListener("click", function () { var o = box.classList.toggle("big"); cb.setAttribute("aria-pressed", o ? "true" : "false"); setTimeout(function () { cl.scrollTop = cl.scrollHeight; ct.focus(); }, 60); clearTimeout(tmr); pull(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && box.classList.contains("big")) cb.click(); });
    pull(true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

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
    I.PZ = true;
    H.classList.add("inc-skin", "pz");
    if (!H.classList.contains("inc-lumos")) H.classList.add("inc-nox");
    safe(menubar, "barra");
    safe(forum, "sezione");
    safe(topic, "discussione");
    safe(sendPage, "modulo");
    safe(profile, "profilo");
    safe(misc, "varie");
    tools();
    d.body.classList.add("inc-ready");
    if (window.PZAPP) safe(window.PZAPP, "pensatoio");
    /* il registro si aggiorna in silenzio */
    setTimeout(function () { I.d.index(); }, 1200);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init);
  else init();
})();

/* ===== Incantatio v11 · il Pensatoio: l'app ===== */
window.PZAPP = function () {
  if (window.PZAPP.done) return;
  window.PZAPP.done = true;
  "use strict";
  var C = window.INC.c, P = window.INCP, d = document, H = d.documentElement;
  var q = C.q, qa = C.qa, esc = C.esc, ico = C.ico;
  var DATA = window.INC_CMP || {};
  var MOTION = C.MOTION;

  /* ---------- utilita' ---------- */
  function store(k, v) {
    try {
      if (v === undefined) { var x = localStorage.getItem("incp:" + k); return x ? JSON.parse(x) : null; }
      if (v === null) localStorage.removeItem("incp:" + k); else localStorage.setItem("incp:" + k, JSON.stringify(v));
    } catch (e) { return null; }
  }
  function sstore(k, v) {
    try {
      if (v === undefined) return sessionStorage.getItem("incp:" + k);
      sessionStorage.setItem("incp:" + k, v);
    } catch (e) { return null; }
  }
  function fold(s) { return C.fold(String(s || "")).replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim(); }
  function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
  function seeded(s) { var h = 0; String(s).split("").forEach(function (c) { h = (h * 31 + c.charCodeAt(0)) >>> 0; }); return C.rng(h || 7); }
  var TT = 0;
  function toast(t, ms) {
    var box = q("#toast"), e = d.createElement("div");
    e.innerHTML = t;
    box.appendChild(e);
    qa("div", box).slice(0, -3).forEach(function (x) { x.remove(); });
    if (MOTION && e.animate) {
      var pl = d.createElement("i"); pl.className = "plane"; box.appendChild(pl);
      var r = e.getBoundingClientRect();
      pl.animate([{ transform: "translate(" + innerWidth + "px," + (r.top - 160) + "px) rotate(-12deg)" }, { transform: "translate(" + (r.left + r.width * .7) + "px," + (r.top - 50) + "px) rotate(6deg)", offset: .75 }, { transform: "translate(" + (r.left + 20) + "px," + (r.top + 6) + "px) rotate(22deg) scale(.4)", opacity: 0 }], { duration: 620, easing: "cubic-bezier(.4,0,.6,1)" }).onfinish = function () { pl.remove(); };
    }
    setTimeout(function () { e.classList.add("out"); setTimeout(function () { if (e.parentNode) e.parentNode.removeChild(e); }, 500); }, ms || 4600);
  }
  function pg(id) { return P.PGS[id] || P.PGS.ottilie; }
  function me() { return store("me") && P.PGS[store("me")] ? store("me") : P.ME; }
  function F(id, w, h) { return P.F(id, w, h); }
  function face(id, cls) { var p = pg(id); return '<span class="face' + (cls ? " " + cls : "") + '" title="' + esc(p.n) + '"><img src="' + F(p.img, 120, 120) + '" alt="" loading="lazy" referrerpolicy="no-referrer"></span>'; }
  function mv(src, alt, delay) { return '<div class="mv"' + (delay ? ' style="--md:' + delay + 's"' : "") + '><img src="' + src + '" alt="' + esc(alt || "") + '" loading="lazy" decoding="async" referrerpolicy="no-referrer"></div>'; }
  function mvp(id, w, h, delay) { return mv(F(pg(id).img, w || 500, h || 640), "", delay); }
  function mvph(photo, w, h, delay) { return mv(P.P(photo, w, h), "", delay); }
  function houseN(k) { return C.HOUSES[k] ? C.HOUSES[k].n : ""; }
  function sash(k) { return '<span class="sash h-' + k + '">' + houseN(k) + "</span>"; }
  function nameF(n) { var f = ""; Object.keys(C.NAMES).forEach(function (k) { if (C.NAMES[k] === n) f = k; }); return f; }
  var T = C.icDate(), MO = C.moon(T.d);
  var WAND = '<svg viewBox="0 0 40 40" width="24" height="24" aria-hidden="true"><path d="M5 35L29 11" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M5 35l6-6" stroke="currentColor" stroke-width="4.4" stroke-linecap="round"/><circle cx="30.5" cy="9.5" r="2.4" fill="currentColor"/><path d="M34 2v4M36 5h-4M38 11h-3M27 4l1 2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>';
  var D20 = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 3l26 15v28L32 61 6 46V18z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M32 3L18 26h28zM18 26L6 18M46 26l12-8M18 26l14 22 14-22M32 48v13M18 26L6 46M46 26l12 20M6 46l26-2 26 2" fill="none" stroke="currentColor" stroke-width="1" opacity=".55"/></svg>';
  var OWL = '<svg viewBox="0 0 110 70"><g class="w"><path d="M55 34C40 18 18 14 2 22c14 2 26 8 34 16z" fill="currentColor"/><path d="M55 34c15-16 37-20 53-12-14 2-26 8-34 16z" fill="currentColor"/></g><ellipse cx="55" cy="41" rx="11" ry="15" fill="currentColor"/><circle cx="55" cy="26" r="9.5" fill="currentColor"/><circle cx="51.3" cy="25" r="2.3" fill="#131313"/><circle cx="58.7" cy="25" r="2.3" fill="#131313"/><path d="M55 28.5l-2 3h4z" fill="#828282"/><rect x="46" y="53" width="18" height="12" fill="#f0f0f0" stroke="#8d2a1f"/></svg>';
  var CREST = '<svg class="mb-crest" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor"/><circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" stroke-width=".5"/><path d="M20 20c0-2 2.5-3 4-1.5s1 5-3 5.5-7-2.5-6.5-7S20 9.5 25 10.5s9 6 7.5 11.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><circle cx="20" cy="20" r="1.6" class="cr-dot"/></svg>';
  var HAT = '<svg viewBox="0 0 400 420" aria-hidden="true"><defs><linearGradient id="hatg" x1="0" x2="1"><stop offset="0" stop-color="#222222"/><stop offset=".42" stop-color="#555555"/><stop offset=".6" stop-color="#3c3c3c"/><stop offset="1" stop-color="#181818"/></linearGradient><linearGradient id="hatb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3a3a3a"/><stop offset="1" stop-color="#121212"/></linearGradient></defs>' +
    '<ellipse cx="200" cy="370" rx="190" ry="36" fill="url(#hatb)"/><path d="M12 366c44 30 332 30 376 0-34 38-342 38-376 0z" fill="#0e0e0e"/>' +
    '<path d="M90 368C108 300 120 252 150 198C170 160 180 122 214 94C238 74 262 70 280 52C292 40 302 28 322 26C304 42 298 70 278 98C260 122 252 152 262 202C272 252 296 302 314 368Z" fill="url(#hatg)"/>' +
    '<path d="M118 318c40 14 120 16 176 0M132 270c36 10 100 12 150 0M150 214c30 6 74 6 106-2" fill="none" stroke="#141414" stroke-width="3" opacity=".55"/>' +
    '<path d="M148 238c14-12 32-12 44 0M214 236c14-12 32-12 44 0" fill="none" stroke="#0d0d0d" stroke-width="6" stroke-linecap="round"/>' +
    '<path class="mouth2" d="M164 292c24 14 62 14 86 0" fill="none" stroke="#0d0d0d" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M240 140l26 6-4 24-26-6z" fill="#454545" stroke="#202020" stroke-width="2"/><path d="M244 146l3 3M250 148l3 3M256 150l3 3" stroke="#e2e2e2" stroke-width="1.4"/></svg>';

  /* ---------- tema: Nox / Lumos ---------- */
  var VT = false;
  function ed() { return H.classList.contains("inc-lumos") ? "lumos" : "nox"; }
  function setEd(x, ev) {
    var apply = function () {
      H.classList.toggle("inc-lumos", x === "lumos");
      H.classList.toggle("inc-nox", x !== "lumos");
      store("ed", x);
      var b = q("#edBtn");
      if (b) b.innerHTML = (x === "lumos" ? ico("sun", 16) : ico("moon", 16)) + "<span>" + (x === "lumos" ? "Lumos" : "Nox") + "</span>";
    };
    if (x === ed()) { apply(); return; }
    if (d.startViewTransition && MOTION && !VT) {
      VT = true;
      setTimeout(function () { VT = false; }, 1100);
      var cx = ev && ev.clientX != null ? ev.clientX : innerWidth - 200, cy = ev && ev.clientY != null ? ev.clientY : 30;
      var r = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy));
      var t = d.startViewTransition(apply);
      t.ready.then(function () {
        H.animate({ clipPath: ["circle(0 at " + cx + "px " + cy + "px)", "circle(" + r + "px at " + cx + "px " + cy + "px)"] }, { duration: 900, easing: "cubic-bezier(.4,0,.2,1)", pseudoElement: "::view-transition-new(root)" });
      }).catch(function () {});
    } else apply();
  }

  /* ---------- la barra del Ministero ---------- */
  function topbar() {
    var m = pg(me());
    q("#mb").innerHTML =
      '<a class="mb-brand" href="#">' + CREST + "<div><b>Incantatio</b><small>MCMLXXXVI</small></div></a>" +
      '<nav class="mb-nav">' + [["", "Il Pensatoio"], ["gazzetta", "La Gazzetta"], ["mappa", "La Mappa"], ["giocata", "La Giocata"], ["schedario", "Lo Schedario"], ["compendio", "Il Compendio"], ["smistamento", "Il Cappello"]].map(function (x) {
        return '<a href="#' + x[0] + '" data-nav="' + x[0] + '">' + x[1] + "</a>";
      }).join("") + "</nav>" +
      '<div class="mb-r"><div class="mb-date">' + C.moonSvg(MO.frac, 20) + "<div><small>" + esc(T.day) + " · Highlands</small>" + T.n + " " + T.m + " " + T.y + "</div></div>" +
      '<button class="mb-ic" id="owlBtn" title="La posta">' + ico("owl", 20) + "<i>3</i></button>" +
      '<button class="mb-ic" title="Cerca nell’archivio" data-cast="accio">' + ico("search", 18) + "</button>" +
      '<button class="mb-pill mb-wand" id="wandBtn" title="Impugna la bacchetta (tasto /)">' + WAND + '<span>Bacchetta</span> <b id="spN"></b></button>' +
      '<button class="mb-pill" id="edBtn" title="Nox o Lumos"></button>' +
      '<a class="mb-me" href="#scheda/' + me() + '"><img src="' + F(m.img, 120, 120) + '" alt="" referrerpolicy="no-referrer"><div><small>Gioca come</small><b>' + esc(m.n) + "</b></div></a></div>";
    setEd(ed());
    spCount();
  }
  function navOn(v) {
    qa(".mb-nav a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-nav") === v); });
  }

  /* ---------- la soglia: estrai un ricordo dalla tempia ---------- */
  var PROFILE = "M140 500C132 448 120 404 100 356C78 304 68 242 82 186C100 112 160 66 230 70C286 74 320 120 320 178C320 194 315 205 317 214C331 236 350 252 352 263C353 271 340 275 328 277C330 285 332 291 328 297C324 301 320 303 322 309C326 317 324 325 316 329C308 333 308 341 314 351C320 365 312 379 294 385C278 391 260 397 254 411C250 431 254 462 260 500";
  function gate(force) {
    var g = q("#gate");
    if (!force && sstore("in")) { g.hidden = true; return; }
    g.hidden = false;
    g.className = "gate tg";
    g.innerHTML = '<div class="tg-rings" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' +
      '<svg class="tg-head" viewBox="0 0 420 500" aria-hidden="true"><path class="tg-p" d="' + PROFILE + '"/><path class="tg-p2" d="M176 224c-15 5-19 31-6 46M184 236c-6 4-6 14 0 20"/><path class="tg-p2" d="M290 206c6-4 13-4 18 0M286 196c8-5 20-6 28-2"/><circle class="tg-tmp2" cx="250" cy="176" r="20"/><circle class="tg-tmp" cx="250" cy="176" r="6"/></svg>' +
      '<svg class="tg-str" aria-hidden="true"><path id="tgS3"/><path id="tgS2"/><path id="tgS1"/><g id="tgVial"></g></svg>' +
      '<div class="tg-t"><small>Ufficio del Preside · Torre Ovest · ' + T.n + " " + T.m + " " + T.y + ', 23:40</small><h1>Estrai un <em>ricordo</em></h1>' +
      '<p id="tgP">Porta la bacchetta alla tempia, tieni premuto e allontanati piano. Il ricordo viene via come un filo d’argento.</p><div class="tg-bar"><i id="tgBar"></i></div><p class="tg-v" id="tgV"></p></div>' +
      '<button class="g-skip" id="gSkip">o premi un tasto qualsiasi</button>';
    var head = q(".tg-head", g), tmp = q(".tg-tmp", head), S = [q("#tgS1", g), q("#tgS2", g), q("#tgS3", g)], bar = q("#tgBar", g), msg = q("#tgP", g), vv = q("#tgV", g), vg = q("#tgVial", g);
    var Tp = { x: 0, y: 0 }, Pp = null, press = false, done = false, coil = 0, raf = 0, auto = null, prog = 0;
    function temple() { var b = tmp.getBoundingClientRect(); Tp = { x: b.left + b.width / 2, y: b.top + b.height / 2 }; }
    function pts(t) {
      var dx = Pp.x - Tp.x, dy = Pp.y - Tp.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, bend = Math.min(90, L * .2), out = [];
      return [0, .9, -.8].map(function (off, k) {
        var dd = "";
        for (var i = 0; i <= 44; i++) {
          var s = i / 44, sn = Math.sin(s * Math.PI), w = Math.sin(s * 9 - t * .006 + k * 1.7) * (6 + k * 3) * sn;
          var x = Tp.x + dx * s + nx * (bend * sn * (k ? .85 : 1) + w + off * 5 * sn), y = Tp.y + dy * s + ny * (bend * sn + w + off * 5 * sn);
          if (coil > 0) {
            var th = s * 5.4 * Math.PI + t * .004 + k, r = 3 + 34 * Math.pow(1 - s, .9) * (1 - coil * .35);
            x = x + (Pp.x + Math.cos(th) * r - x) * coil; y = y + (Pp.y + Math.sin(th) * r * .9 - y) * coil;
          }
          dd += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
        }
        return dd;
      });
    }
    function draw(t) {
      if (g.hidden) return;
      raf = requestAnimationFrame(draw);
      if (!Pp) { S.forEach(function (p) { p.setAttribute("d", ""); }); return; }
      var ds = pts(t); S.forEach(function (p, k) { p.setAttribute("d", ds[k]); });
      if (press && !done) {
        prog = Math.max(0, Math.min(1, (Math.hypot(Pp.x - Tp.x, Pp.y - Tp.y) - 50) / Math.min(360, innerWidth * .3)));
        bar.style.transform = "scaleX(" + prog.toFixed(3) + ")";
        if (prog >= 1) success();
      }
    }
    function success() {
      if (done) return;
      done = true; press = false;
      g.classList.add("got");
      bar.style.transform = "scaleX(1)";
      msg.textContent = "Il filo si stacca. Piano, piano…";
      var t0 = performance.now();
      (function k(now) { coil = Math.min(1, (now - t0) / 800); coil = 1 - Math.pow(1 - coil, 3); if (coil < 1) requestAnimationFrame(k); })(t0);
      setTimeout(function () {
        vg.innerHTML = '<g transform="translate(' + (Pp.x - 30).toFixed(0) + " " + (Pp.y - 112).toFixed(0) + ')"><path class="tg-vl" d="' + VIALP + '"/><path class="tg-vk" d="M23 2h14v15H23z"/></g>';
        vv.innerHTML = "Un ricordo: «Incantatio, 18 dicembre 1986».";
      }, 650);
      setTimeout(function () { g.classList.add("out"); }, 2300);
      setTimeout(function () { g.hidden = true; g.innerHTML = ""; cancelAnimationFrame(raf); sstore("in", "1"); if (LQ) LQ.impulse(1); toast("Sei nel Pensatoio. Scegli un’ampolla, versala nel bacile e cadici dentro. Premi <b>/</b> per la bacchetta."); }, 3300);
    }
    function autoRun() {
      if (done || auto) return;
      temple(); press = true; Pp = { x: Tp.x, y: Tp.y };
      var tgt = { x: Math.max(Tp.x + 160, innerWidth * .47), y: innerHeight * .8 }, t0 = performance.now();
      g.classList.add("pull");
      auto = function (now) { var k = Math.min(1, (now - t0) / 1500), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; Pp = { x: Tp.x + (tgt.x - Tp.x) * e, y: Tp.y + (tgt.y - Tp.y) * e }; if (k < 1 && !done) requestAnimationFrame(auto); else success(); };
      requestAnimationFrame(auto);
    }
    g.addEventListener("pointerdown", function (e) {
      if (done || auto || e.target.closest("#gSkip")) return;
      temple(); press = true; Pp = { x: e.clientX, y: e.clientY }; g.classList.add("pull");
      try { g.setPointerCapture(e.pointerId); } catch (x) {}
    });
    g.addEventListener("pointermove", function (e) { if (press && !done && !auto) Pp = { x: e.clientX, y: e.clientY }; });
    g.addEventListener("pointerup", function () {
      if (!press || done || auto) return;
      press = false; g.classList.remove("pull");
      var from = Pp, t0 = performance.now();
      msg.textContent = "Piano: i ricordi si strappano. Riprova, tenendo premuto più a lungo.";
      (function back(now) { var k = Math.min(1, (now - t0) / 380); Pp = { x: from.x + (Tp.x - from.x) * k, y: from.y + (Tp.y - from.y) * k }; bar.style.transform = "scaleX(" + (prog * (1 - k)).toFixed(3) + ")"; if (k < 1) requestAnimationFrame(back); else Pp = null; })(t0);
    });
    q("#gSkip", g).addEventListener("click", autoRun);
    var key = function (e) {
      if (g.hidden || done) { d.removeEventListener("keydown", key); return; }
      if (e.key === "Tab" || e.key === "Shift") return;
      e.preventDefault(); autoRun();
    };
    d.addEventListener("keydown", key);
    requestAnimationFrame(draw);
  }

  /* ---------- I. il castello ---------- */
  var ACTIVE = { "65123521": ["Luci verdi sulla brughiera", 12], "65123529": ["Un uovo che non dovrebbe esserci", 40], "65123530": ["Burrobirra e cattive idee", 180], "65123526": ["Il ritratto che non parla", 900], "65123523": ["La sciarpa scarlatta", 300], "65123340": ["Pattinare sul Lago Nero", 600] };
  function castle() {
    var svg = C.castleSvg().replace(/href="\/\?f=(\d+)"/g, 'href="#luogo/$1"');
    var rays = "", OX = 800, OY = 700;
    for (var i = 0; i < 36; i++) { var a0 = (180 + i * 5) * Math.PI / 180, a1 = (182.6 + i * 5) * Math.PI / 180; rays += '<path d="M' + OX + " " + OY + "L" + (OX + 1500 * Math.cos(a0)).toFixed(0) + " " + (OY + 1500 * Math.sin(a0)).toFixed(0) + "L" + (OX + 1500 * Math.cos(a1)).toFixed(0) + " " + (OY + 1500 * Math.sin(a1)).toFixed(0) + 'Z"/>'; }
    var burst = '<g class="dc-burst">' + rays + [220, 300, 390, 500].map(function (r) { return '<circle cx="' + OX + '" cy="' + OY + '" r="' + r + '"/>'; }).join("") + "</g>";
    svg = svg.replace('<g class="sc-l sc-l1">', burst + '<g class="sc-l sc-l1">');
    return '<section class="inc-scene" id="s-castello" data-rail="I">' +
      '<div class="inc-scene-art">' + svg + '</div><div class="inc-scene-veil" aria-hidden="true"></div><div class="hero-frame" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' +
      '<div class="hero-t lv"><span class="k">Ministero della Magia · Gran Bretagna · ' + C.schoolYear(T.d) + '</span><h1>Incantatio</h1><p class="sub">dove il 1986 non è mai finito</p>' +
      '<p class="lede">Gioco di ruolo per forum nella Gran Bretagna magica, cinque anni dopo la caduta di Tu-Sai-Chi. Personaggi originali, finestre accese, storie scritte a turno.</p>' +
      '<div class="acts"><a class="btn on" href="#compendio">' + ico("book", 15) + 'Il Manuale</a><a class="btn" href="#schedario">' + ico("seal", 15) + 'Consegna una scheda</a><a class="btn" href="#mappa">' + ico("map", 15) + "La Mappa del Malandrino</a></div></div>" +
      '<p class="hero-alm"><span>' + C.moonSvg(MO.frac, 16) + "<b>" + esc(C.xDay(T)) + "</b></span><span>" + esc(MO.name) + "</span><span>Highlands · neve · −3°</span>" +
      '<span class="lit"><i></i><b>' + Object.keys(ACTIVE).length + '</b> finestre accese</span><button type="button" data-open-spell>/ impugna la bacchetta</button></p>' +
      '<p class="rev revnote" style="right:9%;top:30%">la finestra più alta non si spegne mai. — O.V.</p>' +
      '<div class="inc-sc-tip" hidden></div><a class="inc-scene-down" href="#gazzetta" aria-label="Scendi">' + ico("chev", 20) + "</a></section>";
  }
  function castleLive(s) {
    C.fx(s, "snow", { density: .9 });
    C.wand(s);
    var tip = q(".inc-sc-tip", s);
    qa(".sc-hot", s).forEach(function (a) {
      var f = a.getAttribute("data-f");
      if (ACTIVE[f]) a.classList.add("is-on");
      var show = function (e) {
        var x = ACTIVE[f], ar = C.AREAS[C.areaOf(f)];
        tip.innerHTML = "<small>" + esc(ar ? ar.n : "") + "</small><b>" + esc(C.NAMES[f] || "") + "</b>" + (C.PLACES[f] ? "<em>" + esc(C.PLACES[f][2]) + "</em>" : "") +
          '<span class="' + (x ? "is-on" : "") + '">' + (x ? "1 scena accesa · " + esc(x[0]) + " · " + (x[1] < 60 ? x[1] + " min fa" : Math.round(x[1] / 60) + " h fa") : "Nessuno ci ha ancora messo piede") + "</span>";
        var r = s.getBoundingClientRect();
        tip.style.left = Math.min(r.width - 300, Math.max(16, e.clientX - r.left + 18)) + "px";
        tip.style.top = Math.max(16, e.clientY - r.top - 20) + "px";
        tip.hidden = false;
      };
      a.addEventListener("pointerenter", show);
      a.addEventListener("pointermove", show);
      a.addEventListener("pointerleave", function () { tip.hidden = true; });
    });
  }

  /* ---------- II. la gazzetta ---------- */
  function skText(s) {
    P.GAZ.sk.forEach(function (p) { s = s.replace(p[0], '<span class="sk"><del>' + p[0] + "</del><ins>" + p[1] + "</ins></span>"); });
    return s;
  }
  var QUILL = '<svg class="quill" viewBox="0 0 80 80" aria-hidden="true"><path d="M72 3C47 8 27 27 16 57c8-4 15-6 22-12-6 0-10 0-13-2 10-2 18-6 24-14-5 1-9 0-12-2 10-4 19-11 23-23z" fill="#2e9a4b"/><path d="M72 3L13 69" stroke="#0f4f22" stroke-width="2"/><path d="M13 69l-5 9" stroke="#0f4f22" stroke-width="3" stroke-linecap="round"/></svg>';
  function gazette() {
    var G = P.GAZ, wx = [["Highlands", "neve", "−3°", "snow"], ["Londra", "pioggia", "4°", "rain"], ["Azkaban", "tempesta", "−1°", "storm"]];
    var wxi = { snow: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/></svg>', rain: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M6 14a4 4 0 0 1 .5-8 5 5 0 0 1 9.6 1A3.5 3.5 0 0 1 17 14z"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3"/></svg>', storm: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M6 13a4 4 0 0 1 .5-8 5 5 0 0 1 9.6 1A3.5 3.5 0 0 1 17 13z"/><path d="M12 13l-2 4h3l-2 4"/></svg>' };
    return '<section class="desk" id="s-gazzetta" data-rail="II"><div class="candle" aria-hidden="true"><em></em><i></i><b></b></div><div class="wrap">' +
      '<div class="sh"><small>II · Edizione della sera</small><h2>La <em>Gazzetta</em></h2><p>Le fotografie si muovono, i titoli no. Quasi mai. Chiedi alla Penna Prendiappunti di riscrivere la prima pagina, se hai il coraggio.</p></div></div>' +
      '<article class="gz lv" id="gz"><div class="gz-top"><div class="gz-ear">Edizione<b>della sera</b>Hogsmeade · Londra</div><h2 class="gz-mast">La Gazzetta di Incantatio</h2><div class="gz-ear">Prezzo<b>7 Falci</b>consegna via gufo</div></div>' +
      '<div class="gz-line"><span>' + esc(C.xDay(T)) + "</span><span>Anno VI dalla caduta di Tu-Sai-Chi</span><span>N. " + (1825 + Math.floor((T.d - new Date(T.y, 0, 0)) / 864e5)) + "</span></div>" +
      '<div class="gz-grid"><div class="gz-lead" id="gzLead">' + QUILL + '<span class="gz-kick">' + esc(G.kicker) + "</span><h3>" + esc(G.head) + '</h3><p class="gz-deck">Cinque anni di pace, una cometa a febbraio e una luce verde che nessuno sa spiegare. Il Ministero tace; i centauri no.</p>' +
      '<figure class="gz-ph mv" style="margin:0 0 6px"><img src="' + P.P(G.img, 1400, 700) + '" alt="" referrerpolicy="no-referrer"></figure><p class="gz-cap">Il castello di Hogwarts fotografato da un gufo della redazione, la notte del 16 dicembre. Guardate la torre a sinistra: la luce si muove.</p>' +
      '<div class="gz-cols">' + G.body.map(function (p) { return "<p>" + skText(esc(p)) + "</p>"; }).join("") + "<p>La professoressa Isolde Varga, interpellata sulla scala della Torre di Astronomia, ha risposto con un fischio. I suoi studenti dicono che è il fischio di chi sa qualcosa. Lo staff di Incantatio invita i lettori a scrivere alla redazione: ogni avvistamento è una giocata che aspetta di cominciare.</p></div>" +
      '<button class="gz-qb" id="quillBtn">' + ico("quill", 15) + 'Chiedi alla Penna Prendiappunti</button></div>' +
      '<aside class="gz-side"><div class="gz-box"><div class="wanted"><b>RICERCATO</b><div class="mv"><img src="' + F("1550741397-01e207e2a139", 400, 400) + '" alt="" referrerpolicy="no-referrer"></div><em>Aldous Grimsby</em><small>Latitante dal 1981 · Mille Galeoni a chi lo consegna al Ministero · Non guardatelo negli occhi</small></div></div>' +
      '<div class="gz-box"><h4>Previsioni del Ministero</h4><div class="wx">' + wx.map(function (w) { return "<div>" + wxi[w[3]] + w[0] + "<b>" + w[2] + "</b>" + w[1] + "</div>"; }).join("") + "</div></div>" +
      '<div class="gz-box ads" style="border:0"><h4>Piccoli annunci · Cercasi</h4>' + P.ADS.map(function (a) { return "<p><b>" + a[0] + "</b>" + esc(a[1]) + "</p>"; }).join("") + "</div></aside></div>" +
      '<div class="gz-strip">' + [["Dal Ministero", "Nuovo regolamento sui calderoni", "Spessore minimo un pollice: i calderoni di peltro sottile restano vietati. Proteste a Diagon Alley.", "1573575536645-051d14056400"], ["Quidditch", "Harpies, una vittoria sotto la neve", "Le Holyhead Harpies battono i Tornados 310 a 160. La Cercatrice ha preso il Boccino con un dito rotto.", "1728767590561-34a7545e1d1a"], ["Hogsmeade", "Burrobirra finita ai Tre Manici", "Per la prima volta in quarant’anni, Madama Rosmerta ha chiuso alle nove. Si sospettano i Grifondoro.", "1558210598-89ba75b1724e"]].map(function (a, i) {
        return '<article><figure class="mv" style="margin:0;--md:-' + i * 4 + 's"><img src="' + P.P(a[3], 300, 300) + '" alt="" referrerpolicy="no-referrer"></figure><div><small>' + a[0] + "</small><h5>" + a[1] + "</h5><p>" + a[2] + "</p></div></article>";
      }).join("") + "</div>" +
      '<p class="rev revnote" style="left:-8px;bottom:-34px;color:#1f7a37;text-shadow:none">Non credete a una parola. Le luci sono vere.</p></article></section>';
  }
  function gazetteLive(s) {
    var lead = q("#gzLead", s), btn = q("#quillBtn", s), quill = q(".quill", s), timers = [];
    btn.addEventListener("click", function () {
      timers.forEach(clearTimeout); timers = [];
      var on = !lead.classList.contains("skeeter");
      lead.classList.toggle("skeeter", on);
      btn.lastChild.textContent = on ? "Basta così, Penna" : "Chiedi alla Penna Prendiappunti";
      var sks = qa(".sk", lead);
      if (!on) { sks.forEach(function (x) { x.classList.remove("on"); }); return; }
      sks.forEach(function (x, i) {
        timers.push(setTimeout(function () {
          var lr = lead.getBoundingClientRect(), xr = x.getBoundingClientRect();
          quill.style.left = (xr.right - lr.left - 10) + "px";
          quill.style.top = (xr.top - lr.top + 6) + "px";
          setTimeout(function () { x.classList.add("on"); }, 380);
        }, i * 1100));
      });
      timers.push(setTimeout(function () { toast("La Penna Prendiappunti ha finito. Il direttore la licenzierà domattina."); }, sks.length * 1100 + 600));
    });
  }

  /* ---------- III. gufiera, camino, ultime ---------- */
  function envHTML(o, cls) {
    return '<div class="env' + (cls ? " " + cls : "") + '"><div class="env-f"><span class="seal">I</span><div><small>' + esc(o.d) + "</small><b>" + esc(o.t) + '</b></div></div><div class="env-x"><p>' + esc(o.x) + '</p><a href="' + o.go + '">Leggi tutto →</a></div></div>';
  }
  function trio() {
    return '<section class="plate" id="s-trio" data-rail="III"><div class="wrap"><div class="sh lv"><small>III · Posta, camino, registro</small><h2>Il castello, <em>oggi</em></h2><p>Tre riquadri, come sempre: gli avvisi arrivano col gufo, la chiacchiera passa dal camino, le giocate si segnano sul registro.</p></div><div class="trio">' +
      '<div class="box lv" style="--ld:-.6s"><div class="box-h"><span class="bi">' + ico("owl", 22) + "</span><div><small>Avvisi dello staff</small><h3>Dalla Gufiera</h3></div></div>" +
      '<div class="envs" id="envs">' + P.OWLS.slice().reverse().map(function (o) { return envHTML(o); }).join("") + "</div>" +
      '<div class="box-f"><button id="whistle">' + ico("owl", 15) + ' Fischia al gufo</button><a href="#gazzetta">Tutti gli avvisi</a></div></div>' +
      '<div class="box lv" style="--ld:-1.4s"><div class="box-h"><span class="bi">' + ico("fire", 22) + "</span><div><small>Fuori dal gioco</small><h3>Il Camino</h3></div></div>" +
      '<div class="hearth" id="hearth"><div class="mouth"><i class="fl"></i><i class="fl"></i><i class="fl"></i><i class="fl"></i><i class="fl"></i><i class="log a"></i><i class="log b"></i></div></div>' +
      '<div class="voices" id="voices">' + P.FIRE.map(function (v) { return "<p><b>" + esc(v[0]) + "</b>" + esc(v[1]) + "</p>"; }).join("") + "</div>" +
      '<form class="fire-in" id="fireIn"><input placeholder="Parla nel camino…" maxlength="140"><button type="submit">Metropolvere</button></form></div>' +
      '<div class="box lv" style="--ld:-2.1s"><div class="box-h"><span class="bi">' + ico("quill", 22) + "</span><div><small>Il registro del custode</small><h3>Ultime attività</h3></div></div>" +
      '<ul class="led">' + P.LATEST.map(function (l, i) {
        var f = nameF(l[2]);
        return '<li><a href="' + (i === 0 ? "#giocata" : "#luogo/" + f) + '">' + face(l[1]) + "<div><b>" + esc(l[0]) + "</b><small>" + esc(l[2]) + "</small>" + (l[4] ? '<span class="tat">Tocca a te</span>' : "") + "</div><em>" + esc(l[3]) + "</em></a></li>";
      }).join("") + "</ul>" +
      '<div class="stats"><div><b>42</b><small>Schede</small></div><div><b>' + Object.keys(ACTIVE).length + "</b><small>Scene accese</small></div><div><b>1.986</b><small>Messaggi</small></div></div>" +
      '<div class="box-f"><a href="#giocata">Riprendi la tua scena</a><a href="#schedario">Lo schedario</a></div></div></div></div></section>';
  }
  var OWLQ = 0;
  function owlFly(target, done) {
    var o = d.createElement("div");
    o.className = "owlfly";
    o.innerHTML = OWL;
    d.body.appendChild(o);
    var r = target ? target.getBoundingClientRect() : { left: innerWidth * .6, top: innerHeight * .3, width: 10 };
    var tx = r.left + r.width / 2 - 55, ty = r.top - 40;
    var a = o.animate([
      { transform: "translate(-140px," + (innerHeight * .15) + "px) scale(.7)" },
      { transform: "translate(" + (tx * .55) + "px," + (ty - 120) + "px) scale(.9)", offset: .45 },
      { transform: "translate(" + tx + "px," + ty + "px) scale(1)", offset: .7 },
      { transform: "translate(" + (tx + 120) + "px," + (ty - 60) + "px) scale(1)", offset: .78 },
      { transform: "translate(" + (innerWidth + 160) + "px," + (-120) + "px) scale(.6)" }
    ], { duration: 3400, easing: "cubic-bezier(.4,0,.6,1)" });
    setTimeout(function () { var l = q("rect", o); if (l) l.style.opacity = "0"; if (done) done(); }, 2400);
    a.onfinish = function () { o.remove(); };
  }
  function trioLive(s) {
    var envs = q("#envs", s);
    envs.addEventListener("click", function (e) {
      if (e.target.closest("a")) return;
      var en = e.target.closest(".env");
      if (en) { en.classList.toggle("open"); en.classList.remove("new"); }
    });
    q("#whistle", s).addEventListener("click", function () {
      if (OWLQ >= P.OWL_NEW.length) { toast("Il gufo è stanco. Ha consegnato tutto quello che c’era."); return; }
      var o = P.OWL_NEW[OWLQ++];
      owlFly(envs, function () {
        envs.insertAdjacentHTML("afterbegin", envHTML(o, "drop new"));
        var b = q("#owlBtn i");
        if (b) b.textContent = String(3 + OWLQ);
      });
    });
    C.fx(q(".mouth", s), "embers", { density: 2.4 });
    var hearth = q("#hearth", s), voices = q("#voices", s);
    voices.scrollTop = voices.scrollHeight;
    q("#fireIn", s).addEventListener("submit", function (e) {
      e.preventDefault();
      var inp = q("input", this), v = inp.value.trim();
      if (!v) { toast("Prima la polvere, poi le parole: scrivi qualcosa."); return; }
      hearth.classList.add("floo");
      inp.value = "";
      setTimeout(function () {
        voices.insertAdjacentHTML("beforeend", '<p class="me"><b>' + esc(pg(me()).n.split(" ")[0]) + "</b>" + esc(v) + "</p>");
        voices.scrollTop = voices.scrollHeight;
      }, 700);
      setTimeout(function () { hearth.classList.remove("floo"); }, 1700);
    });
  }

  /* ---------- IV. la Mappa del Malandrino ---------- */
  var WALKERS = ["Ottilie Vane", "Silas Crane", "Edmund Thorne", "Marigold Featherstone"];
  function mapHTML() {
    var svg = C.atlasSvg().replace(/href="\/\?f=(\d+)"/g, 'href="#luogo/$1"').replace('>Mappa dei luoghi<', '>La Mappa del Malandrino<').replace('Gran Bretagna magica e dintorni · MCMLXXXVI', 'edizione Incantatio · MCMLXXXVI');
    var flap = function (side) {
      return '<div class="mm-flap ' + side + '" aria-hidden="true"><div class="mm-face"><i class="mm-seal"></i>' +
        (side === "l" ? '<p class="mm-pre">I signori dello staff<br>di Incantatio,<br>fornitori di guai<br>su richiesta,</p>' : '<p class="mm-pre">sono lieti<br>di presentare<br>ai curiosi<br>e ai combinaguai</p>') + "</div></div>";
    };
    return '<section class="plate" id="s-mappa" data-rail="IV"><div class="wrap"><div class="sh lv"><small>IV · Dove si gioca</small><h2>La mappa <em>del Malandrino</em></h2><p>Cinque regioni, quaranta luoghi, una pergamena che parla solo a chi giura. Le orme che si muovono sono quelle dei personaggi in viaggio.</p></div>' +
      '<div class="mapx lv" id="mapx"><div class="map-art"><div class="map-ink">' + svg + '</div><div class="map-torch" aria-hidden="true"></div>' +
      flap("l") + flap("r") +
      '<div class="map-closed"><div><h3>La Mappa<br><em>del Malandrino</em></h3><p class="hand">Giuro solennemente di non avere buone intenzioni.</p><button id="oath">' + WAND.replace(/width="24" height="24"/, 'width="18" height="18"') + 'Tocca la pergamena con la bacchetta</button></div></div>' +
      '<p class="rev revnote mm-note">la Stamberga non è infestata. siamo noi.</p></div>' +
      '<aside class="map-card" id="mapCard"><span class="lbl">Finché non giuri</span><h3>La mappa tace</h3><p>Pronuncia il giuramento, o toccala con la bacchetta: l’inchiostro risalirà dalla carta.</p></aside></div></div></section>';
  }
  function mapLive(s) {
    var mx = q("#mapx", s), svg = q(".map-ink svg", s), card = q("#mapCard", s), art = q(".map-art", s);
    qa(".at-fp", svg).forEach(function (g, i) {
      var am = q("animateMotion", g), an = q("animate", g);
      if (!am) return;
      var nm = WALKERS[i % WALKERS.length], w2 = Math.round(nm.length * 7.3 + 22);
      var w = d.createElementNS("http://www.w3.org/2000/svg", "g");
      w.setAttribute("class", "at-who");
      w.innerHTML = '<circle r="3"/><g transform="translate(8 -28)"><path d="M0 0H' + w2 + 'L' + (w2 - 6) + ' 9L' + w2 + ' 18H0L6 9Z"/><text x="' + (w2 / 2) + '" y="13.5">' + esc(nm) + "</text></g>" + am.outerHTML.replace(' rotate="auto"', "") + (an ? an.outerHTML : "");
      g.parentNode.insertBefore(w, g.nextSibling);
    });
    qa(".at-node", svg).forEach(function (n, k) {
      n.style.setProperty("--k", k);
      if (C.areaFs(n.getAttribute("data-a")).some(function (f) { return ACTIVE[f]; })) n.classList.add("is-on");
    });
    qa(".at-pin", svg).forEach(function (p, k) { p.style.setProperty("--k", k); if (C.famOf(p.getAttribute("data-f")).some(function (f) { return ACTIVE[f]; })) p.classList.add("is-on"); });
    qa(".at-route, .at-grid path, .at-ring, .at-rose path, .at-rose circle, .at-cart rect", svg).forEach(function (p) {
      try { var L = Math.ceil(p.getTotalLength ? p.getTotalLength() : 1500); p.style.setProperty("--len", L || 1500); } catch (e) { p.style.setProperty("--len", 1500); }
      p.classList.add("drawn");
    });
    art.addEventListener("pointermove", function (e) { var r = art.getBoundingClientRect(); art.style.setProperty("--tx", (e.clientX - r.left) + "px"); art.style.setProperty("--ty", (e.clientY - r.top) + "px"); art.classList.add("lit"); });
    art.addEventListener("pointerleave", function () { art.classList.remove("lit"); });
    function fill(a) {
      var A = C.AREAS[a], R = seeded(a), ppl = Object.keys(P.PGS).filter(function () { return R() < .5; }).slice(0, 4);
      qa(".at-node", svg).forEach(function (n) { n.classList.toggle("is-sel", n.getAttribute("data-a") === a); });
      card.innerHTML = '<span class="lbl">' + A.num + " · " + esc(A.s) + "</span><h3>" + esc(A.n) + "</h3>" +
        "<p>" + (ppl.length ? "Qui adesso:" : "Nessuno in scena, per ora.") + "</p>" + (ppl.length ? '<div class="faces">' + ppl.map(function (k) { return face(k); }).join("") + "</div>" : "") +
        "<ul>" + C.TREE[a].map(function (p) {
          var on = C.famOf(p[0]).some(function (f) { return ACTIVE[f]; });
          return '<li class="' + (on ? "on" : "") + '"><a href="#luogo/' + p[0] + '"><i></i><b>' + esc(C.NAMES[p[0]]) + "</b><em>" + (on ? "accesa" : p[1].length ? p[1].length + " luoghi" : "") + "</em></a></li>";
        }).join("") + '</ul><button class="map-close hand" id="mischief">Fatto il misfatto.</button>';
      card.classList.remove("ink"); void card.offsetWidth; card.classList.add("ink");
    }
    function openMap(ev) {
      if (mx.classList.contains("on")) return;
      var r = art.getBoundingClientRect();
      if (ev && ev.clientX) { mx.style.setProperty("--mx2", ((ev.clientX - r.left) / r.width * 100).toFixed(1) + "%"); mx.style.setProperty("--my2", ((ev.clientY - r.top) / r.height * 100).toFixed(1) + "%"); }
      else { mx.style.setProperty("--mx2", "50%"); mx.style.setProperty("--my2", "50%"); }
      mx.classList.remove("off2");
      mx.classList.add("on");
      setTimeout(function () { fill("hogwarts"); }, MOTION ? 1300 : 0);
    }
    function closeMap() {
      if (!mx.classList.contains("on")) return;
      mx.classList.add("off2");
      mx.classList.remove("on");
      card.innerHTML = '<span class="lbl">Misfatto fatto</span><h3>La mappa tace</h3><p>L’inchiostro è tornato a dormire nella carta. Giura di nuovo, se vuoi rivederla.</p>';
    }
    MAP.open = openMap; MAP.close = closeMap;
    q("#oath", s).addEventListener("click", function (e) { e.stopPropagation(); openMap(e); });
    q(".map-closed", s).addEventListener("click", function (e) { openMap(e); });
    card.addEventListener("click", function (e) { if (e.target.closest("#mischief")) closeMap(); });
    svg.addEventListener("pointerover", function (e) { var n = e.target.closest && e.target.closest(".at-node"); if (n && mx.classList.contains("on") && !n.classList.contains("is-sel")) fill(n.getAttribute("data-a")); });
    svg.addEventListener("click", function (e) {
      if (e.target.closest(".at-pin")) return;
      var n = e.target.closest(".at-node");
      if (!n) return;
      var a = n.getAttribute("data-a");
      if (n.classList.contains("is-sel")) location.hash = "#luogo/" + C.TREE[a][0][0]; else fill(a);
    });
  }
  var MAP = {};

  /* ---------- V. la galleria e la Coppa a colonne ---------- */
  var HS = ["grifondoro", "tassorosso", "corvonero", "serpeverde"];
  function cupPts() { return store("cup") || JSON.parse(JSON.stringify(P.CUP)); }
  function cupState() { var pts = cupPts(), max = Math.max.apply(null, HS.map(function (k) { return pts[k]; }).concat([1])) * 1.12; var lead = HS.slice().sort(function (a2, b2) { return pts[b2] - pts[a2]; })[0]; return { pts: pts, max: max, lead: lead }; }
  function cupInner() {
    var c = cupState();
    return HS.map(function (k) { return '<div class="col h-' + k + (k === c.lead ? " lead" : "") + '" data-h="' + k + '"><i class="cap"></i><div class="tube"><i class="fill" style="--h:' + Math.round(c.pts[k] / c.max * 100) + '%"></i></div><i class="base"></i><b>' + c.pts[k] + "</b><span>" + houseN(k) + '</span><div class="hg-b"><button data-pt="10">+10</button><button data-pt="-5">−5</button></div></div>'; }).join("");
  }
  function gallery() {
    var por = P.AWARDS.map(function (a2, i) {
      var p = pg(a2.pg);
      return '<figure class="dp s' + (i % 3) + ' lv" tabindex="0" style="--ld:-' + (i * .5) + 's"><div class="fr">' + mvp(a2.pg, 420, 560, -i * 3) + '</div><blockquote class="say">' + esc(a2.say) + '</blockquote><figcaption class="pl"><small>' + esc(a2.a) + '</small><b><a href="#scheda/' + a2.pg + '">' + esc(p.n) + "</a></b><em>" + esc(p.ruolo) + "</em></figcaption></figure>";
    }).join("");
    return '<section class="plate" id="s-ritratti" data-rail="V"><div class="wrap"><div class="sh lv"><small>V · La galleria dell’Atrium</small><h2>I ritratti <em>e la Coppa</em></h2><p>Chi si è distinto questo mese, in cornice d’oro come si deve. Passa sopra un ritratto: risponde. Le colonne, invece, contano.</p></div>' +
      '<div class="dg"><div class="dg-wall">' + por + '</div><aside class="cup" id="coppa"><small class="k">Anno scolastico ' + C.schoolYear(T.d) + '</small><h3>La Coppa delle Case</h3><div class="cols" id="hgs">' + cupInner() + '</div><p class="n">I punti li assegna lo staff, per le giocate a Hogwarts e per gli eventi. Qui, per una volta, puoi provarci tu.</p></aside></div>' +
      '<p class="rev revnote" style="left:30%;bottom:60px">il ritratto di Silas ride solo quando nessuno guarda.</p></div></section>';
  }
  function cupLive(s) {
    var box = q("#hgs", s);
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-pt]");
      if (!b) return;
      var col = b.closest(".col"), k = col.getAttribute("data-h"), v = +b.getAttribute("data-pt"), pts = cupPts();
      pts[k] = Math.max(0, pts[k] + v);
      store("cup", pts);
      var r = q(".tube", col).getBoundingClientRect();
      if (v > 0) gemsBurst(r.left + r.width / 2, r.top + 10, C.GEM[k]);
      setTimeout(function () {
        var c = cupState();
        qa(".col", box).forEach(function (x) { var h = x.getAttribute("data-h"); q(".fill", x).style.setProperty("--h", Math.round(c.pts[h] / c.max * 100) + "%"); q("b", x).textContent = c.pts[h]; x.classList.toggle("lead", h === c.lead); });
        toast(v > 0 ? "Dieci punti a " + houseN(k) + "!" + (c.lead === k ? " E adesso è in testa." : "") : "Cinque punti in meno a " + houseN(k) + ". Qualcuno ha visto chi è stato?", 2800);
      }, v > 0 ? 600 : 30);
    });
  }
  function gemsBurst(x, y, col) {
    for (var i = 0; i < 22; i++) {
      var g = d.createElement("i");
      g.className = "spk";
      g.style.cssText = "left:" + x + "px;top:" + (y - 40) + "px;width:5px;height:5px;border-radius:1px;transform:rotate(45deg);background:" + col + ";--c:" + col;
      d.body.appendChild(g);
      g.animate([{ transform: "translate(" + (Math.random() - .5) * 60 + "px,-30px) rotate(45deg)", opacity: 0 }, { opacity: 1, offset: .2 }, { transform: "translate(" + (Math.random() - .5) * 14 + "px," + (40 + Math.random() * 30) + "px) rotate(225deg)", opacity: 0 }], { duration: 700 + Math.random() * 500, delay: Math.random() * 300, easing: "cubic-bezier(.5,0,.8,.6)", fill: "both" }).onfinish = function () { this.effect.target.remove(); };
    }
  }

  /* ---------- VI. il cappello ---------- */
  function hatPlate() {
    var res = store("house");
    return '<section class="hat" id="s-cappello" data-rail="VI"><div class="wrap hat-g"><div class="hat-art lv">' + HAT +
      ['Coraggio…', 'Lealtà…', 'Ingegno…', 'Ambizione…'].map(function (w, i) { return '<span class="hat-whisper" style="left:' + [6, 70, 12, 64][i] + "%;top:" + [18, 26, 70, 74][i] + "%;animation-delay:" + i * 1.75 + 's">' + w + "</span>"; }).join("") + "</div>" +
      '<div class="hat-t"><span class="lbl">VI · La cerimonia</span><h2>Il Cappello <em class="gilt">non sbaglia mai.</em> Quasi.</h2><p>' + (res ? "Ti ha già messo in " + houseN(res) + ". Puoi sempre chiedergli di ripensarci: brontola, ma ci ripensa." : "Sette domande, un cappello vecchio di mille anni e nessuna risposta giusta. Scopri dove metterebbe il tuo personaggio prima di scrivere la scheda.") + '</p><a class="btn on" href="#smistamento">' + ico("crown", 16) + "Mettiti il Cappello</a></div></div></section>";
  }

  /* ---------- VII. l'archivio a cassetti ---------- */
  var BOOKS = [["Comunicazioni", "65116940"], ["Comunicazioni", "65123332"], ["Personaggi", "65123333"], ["Personaggi", "65123334"], ["Personaggi", "65123336"], ["Personaggi", "65123335"], ["Personaggi", "65123337"], ["Fuori dal gioco", "65123355"], ["Fuori dal gioco", "65123356"], ["Fuori dal gioco", "65116942"], ["Fuori dal gioco", "65123357"]];
  var SUBS = { "65123333": ["65123334", "65123335", "65123336"], "65123337": ["65116941", "65123515", "65123516", "65123517"] };
  function bookGo(f) { return f === "65123332" ? "#compendio" : /6512333[3-6]/.test(f) ? "#schedario" : "#volume/" + f; }
  function shelf() {
    var drw = BOOKS.map(function (b, i) { return '<button type="button" class="drw" data-i="' + i + '"><i class="cards"></i><span class="lab">' + C.roman(i + 1) + " · " + esc(b[0]) + "<b>" + esc(C.NAMES[b[1]]) + '</b></span><i class="hdl"></i></button>'; }).join("") +
      '<button type="button" class="drw lock" data-i="lock"><i class="cards"></i><span class="lab">Livello nove<b>Ufficio Misteri</b></span><i class="hdl"></i></button>';
    return '<section class="plate" id="s-libreria" data-rail="VII"><div class="wrap"><div class="sh lv"><small>VII · Fuori dal gioco</small><h2>L’<em>archivio</em></h2><p>Ogni sezione è un cassetto dello schedario del Ministero: tiralo fuori e sfoglia il fascicolo. Quello chiuso a chiave appartiene all’Ufficio Misteri.</p></div>' +
      '<div class="arc"><div class="cab">' + drw + '</div><article class="file" aria-live="polite"></article></div>' +
      '<p class="rev revnote" style="right:4%;top:140px">si apre con un incantesimo da primo anno.</p></div></section>';
  }
  var UNLOCKED = false;
  function shelfLive(s) {
    var file = q(".file", s);
    function open(i) {
      qa(".drw", s).forEach(function (x) { x.classList.toggle("out", x.getAttribute("data-i") === String(i)); });
      if (i === "lock") {
        file.innerHTML = UNLOCKED ?
          '<span class="tab">Fascicolo ✕ · Riservato</span><small class="k">Ufficio Misteri · solo per lo staff</small><h3>Le trame del 1987</h3><p class="line">Scritte a matita, perché possono ancora cambiare.</p><p>Primo: la cometa tornerà. Secondo: qualcuno al Ministero lo sa già. Terzo: non è Tu-Sai-Chi. È qualcosa di molto più vecchio.</p><span class="stamp2">Riservato</span><a class="btn" href="#perso">Leggi oltre</a>' :
          '<span class="tab">Fascicolo ✕</span><small class="k">Accesso negato</small><h3>Ufficio Misteri</h3><p class="line">Un lucchetto, un sigillo e un cartello: «Non ci provate».</p><p>Serve un incantesimo da primo anno. Premi <b>/</b> e prova.</p><span class="stamp2">Chiuso</span>';
        return;
      }
      var b = BOOKS[i], f = b[1], off = C.OFF[f], R = seeded(f);
      file.innerHTML = '<span class="tab">Fascicolo ' + C.roman(+i + 1) + '</span><small class="k">' + esc(b[0]) + '</small><h3><a href="' + bookGo(f) + '">' + esc(C.NAMES[f]) + '</a></h3><p class="line">' + esc(off[1]) + "</p>" +
        (SUBS[f] ? '<div class="subs">' + SUBS[f].map(function (x) { return '<a href="' + bookGo(x) + '">' + esc(C.NAMES[x]) + "</a>"; }).join("") + "</div>" : "") +
        "<dl><div><dt>Discussioni</dt><dd>" + Math.round(4 + R() * 60) + "</dd></div><div><dt>Risposte</dt><dd>" + Math.round(20 + R() * 400) + "</dd></div></dl>" +
        "<p>Ultimo messaggio: <i>" + esc(rnd(["Benvenuti!", "Domanda sui Galeoni", "Prenoto il volto di Ottilie", "Contest di dicembre", "Cercasi Tassorosso"])) + "</i>, oggi, da " + esc(rnd(["Marigold", "Silas", "Isolde"])) + '.</p><span class="stamp2">Archiviato</span><a class="btn" href="' + bookGo(f) + '">Apri il fascicolo</a>';
    }
    s.addEventListener("pointerover", function (e) { var b = e.target.closest && e.target.closest(".drw"); if (b && !b.classList.contains("out")) open(b.getAttribute("data-i")); });
    s.addEventListener("click", function (e) {
      var b = e.target.closest(".drw"); if (!b) return;
      var i = b.getAttribute("data-i");
      if (b.classList.contains("out") && i !== "lock") location.hash = bookGo(BOOKS[i][1]); else open(i);
    });
    SHELF.open = open;
    open(0);
  }
  var SHELF = {};

  /* ---------- VIII. bollettino ---------- */
  function bulletin() {
    var on = ["ottilie", "isolde", "marigold", "silas"], off = ["edmund", "rhiannon"];
    return '<section class="bol"><div class="wrap"><div class="sh"><small>Chi c’è al castello</small><h2>Finestre <em>accese</em></h2><p>Chi è passato nelle ultime ventiquattro ore. Le finestre spente aspettano il loro turno.</p></div>' +
      '<div class="wins">' + on.concat(off).map(function (k) { return '<a class="win' + (off.indexOf(k) > -1 ? " off" : "") + '" href="#scheda/' + k + '"><div class="fr"><img src="' + F(pg(k).img, 200, 260) + '" alt="" referrerpolicy="no-referrer"></div><small>' + esc(pg(k).n) + "</small></a>"; }).join("") + "</div>" +
      '<div class="bol-n"><div><b>42</b><small>personaggi</small></div><div><b>1.986</b><small>messaggi</small></div><div><b>7</b><small>scene accese</small></div><div><b>3</b><small>nuovi iscritti</small></div></div></div></section>' +
      '<footer class="foot"><div class="wrap"><b>Incantatio</b>GDR play by forum nella Gran Bretagna magica, 1986 · sistema W.A.N.D.S.<br>Harry Potter è © J.K. Rowling e Warner Bros.: gioco amatoriale senza scopo di lucro. · <a href="#soglia">Rivedi l’ingresso</a> · <a href="#perso">Una pagina che non esiste</a>' +
      '<p class="rev revnote" style="position:relative;display:inline-block;margin:20px 0 0;transform:rotate(-3deg)">grazie per essere arrivata fin qui.</p></div></footer>';
  }

  /* ---------- il Pensatoio ---------- */
  var VIALP = "M24 18h12v40c0 8 16 18 16 46 0 32-14 52-22 54-8-2-22-22-22-54 0-28 16-38 16-46z";
  var SWIRL = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 12c0-1.4 1.8-2.1 2.8-1s.7 3.5-2.1 3.9-4.9-1.8-4.5-4.9S12 5.3 15.5 6 21.8 10.2 20.7 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
  var VIALS = [
    { k: "castello", n: "I", t: "Hogwarts, stanotte", s: "il castello e le sue finestre", w: "Ottilie Vane" },
    { k: "gazzetta", n: "II", t: "La Gazzetta", s: "edizione della sera", w: "Aldous Grimsby, direttore" },
    { k: "gufiera", n: "III", t: "Posta e camino", s: "gufi, chiacchiere, registro", w: "Marigold Featherstone" },
    { k: "mappa", n: "IV", t: "La Mappa del Malandrino", s: "giura, e si apre", w: "quattro amici (presunti)" },
    { k: "giocata", n: "V", t: "Luci verdi sulla brughiera", s: "la giocata di stanotte", w: "Ottilie Vane" },
    { k: "schedario", n: "VI", t: "Lo Schedario", s: "streghe e maghi", w: "Silas Crane, prefetto" },
    { k: "ritratti", n: "VII", t: "Ritratti e Coppa", s: "la galleria e i punti", w: "un ritratto senza nome" },
    { k: "smistamento", n: "VIII", t: "Il Cappello Parlante", s: "lo smistamento", w: "il Cappello in persona" },
    { k: "libreria", n: "IX", t: "L’Archivio", s: "fuori dal gioco", w: "un Indicibile" },
    { k: "compendio", n: "X", t: "Il Compendio", s: "il manuale di W.A.N.D.S.", w: "Isolde Varga" }
  ];
  var VK = {}; VIALS.forEach(function (x) { VK[x.k] = x; });
  VK.coppa = VK.ritratti; VK.cappello = VK.smistamento;
  function vialSvg(id, mini) {
    return '<svg class="v-glass" viewBox="0 0 60 162" aria-hidden="true"><defs><clipPath id="' + id + '"><path d="' + VIALP + '"/></clipPath></defs>' +
      '<g clip-path="url(#' + id + ')"><rect class="v-liq" x="0" y="' + (mini ? 84 : 78) + '" width="60" height="90"/><g class="v-sw"><path d="M2 100c12-8 22 8 34 0s18-6 24-2M0 118c14-6 22 8 36 0s16-4 24 0M6 136c10-4 20 6 30 0s14-4 22-1"/></g><ellipse class="v-glint" cx="22" cy="112" rx="3" ry="22"/></g>' +
      '<path class="v-out" d="' + VIALP + '"/><path class="v-cork" d="M22 3h16v16H22z"/><path class="v-lip" d="M20 18h20"/></svg>';
  }
  function pensieve() {
    var n = VIALS.length, vs = VIALS.map(function (x, i) {
      var off = (i - (n - 1) / 2) / ((n - 1) / 2), y = Math.round(off * off * 38);
      return '<button class="vial" type="button" data-go="#' + x.k + '" data-i="' + i + '" style="--y:' + y + "px;--r:" + (off * 5).toFixed(1) + "deg;--d:-" + (i * .53).toFixed(2) + 's" aria-label="' + esc(x.t) + '"><span class="v-bob">' + vialSvg("vc" + i) + '<i class="v-tag">' + x.n + '</i></span><span class="v-lab"><em>' + esc(x.t) + "</em><small>" + esc(x.s) + "</small></span></button>";
    }).join("");
    var bowl = '<svg class="pv-bowl" viewBox="0 0 900 430" aria-hidden="true"><defs><linearGradient id="pvSt" x1="0" x2="0" y1="0" y2="1"><stop offset="0" class="st1"/><stop offset=".7" class="st2"/><stop offset="1" class="st3"/></linearGradient><path id="pvRun" d="M74 118A376 90 0 0 0 826 118"/></defs>' +
      '<path class="bw-foot" d="M286 394H614L652 428H248Z"/><path class="bw-stem" d="M390 316C394 352 388 376 352 394H548C512 376 506 352 510 316Z"/>' +
      '<path class="bw-body" d="M50 112C56 252 250 320 450 322C650 320 844 252 850 112Z"/><path class="bw-hl" d="M92 170C142 260 288 304 450 308"/><path class="bw-hl2" d="M120 150C150 220 260 266 360 280"/>' +
      '<ellipse class="bw-rim" cx="450" cy="112" rx="400" ry="96"/><ellipse class="bw-in" cx="450" cy="112" rx="352" ry="78"/>' +
      '<text class="bw-runes"><textPath href="#pvRun" startOffset="2%">MEMORIA · PRAETERITORVM · QVOD · VIDISTI · MANET · MCMLXXXVI</textPath></text></svg>';
    return '<section class="pv" id="pv"><div class="pv-mist" aria-hidden="true"><i></i><i></i><i></i></div>' +
      '<header class="pv-head"><small>Ufficio del Preside · Torre Ovest · ' + esc(C.xDay(T)) + '</small><h1>Il <em>Pensatoio</em></h1><p>Ogni ampolla è un ricordo del forum. Trascinala nel bacile, o cliccala, e cadici dentro.</p></header>' +
      '<div class="pv-shelf" id="vials">' + vs + "</div>" +
      '<div class="pv-basin" id="basin">' + bowl + '<canvas id="liquid"></canvas><i class="pv-gloss" aria-hidden="true"></i><p class="pv-cap" id="pvCap"><b>Il bacile è calmo.</b> <em>Passa su un’ampolla per sentirne il ricordo.</em></p></div>' +
      '<p class="pv-alm"><span>' + C.moonSvg(MO.frac, 15) + "<b>" + esc(MO.name) + "</b></span><span>Highlands · neve · −3°</span>" +
      '<span class="lit"><i></i><b>' + Object.keys(ACTIVE).length + '</b> scene accese</span><button type="button" data-open-spell>/ impugna la bacchetta</button></p></section>';
  }

  /* il liquido d'argento */
  var LQ = null;
  function Liquid(cv) {
    var ctx = cv.getContext("2d"), W = 10, Hh = 10, dpr = 1, P = [], boost = 0, last = 0, raf = 0, on = false, word = "", wordA = 0, rings = [];
    function spawn(r) { return { r: r == null ? .82 + Math.random() * .18 : r, a: Math.random() * 6.2832, v: .55 + Math.random() * .9, w: .5 + Math.random() * 1.5 }; }
    for (var i = 0; i < 260; i++) P.push(spawn(Math.random() * .96 + .04));
    function size() { var r = cv.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, 1.25); W = cv.width = Math.max(10, Math.round(r.width * dpr)); Hh = cv.height = Math.max(10, Math.round(r.height * dpr)); }
    function xy(p) { return [W / 2 + Math.cos(p.a) * p.r * W * .5, Hh / 2 + Math.sin(p.a) * p.r * Hh * .5]; }
    function frame(now) {
      if (!on) return;
      raf = requestAnimationFrame(frame);
      var dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
      var lum = H.classList.contains("inc-lumos");
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0," + (.075 + boost * .05) + ")"; ctx.fillRect(0, 0, W, Hh);
      ctx.globalCompositeOperation = lum ? "source-over" : "lighter";
      ctx.lineCap = "round";
      var sp = 1 + boost * 5;
      for (var i = 0; i < P.length; i++) {
        var p = P[i], o = xy(p);
        p.a += dt * sp * p.v * (.3 / (p.r + .16));
        p.r -= dt * (.01 + .04 * boost) * p.v;
        p.r += Math.sin(now * .0007 + p.a * 3) * .0008;
        if (p.r < .035) { P[i] = spawn(); continue; }
        var nn = xy(p), al = Math.min(1, (1 - p.r) * 2.2) * (.16 + boost * .5) * p.w * .55;
        ctx.strokeStyle = lum ? "rgba(25,25,25," + (al * .9).toFixed(3) + ")" : "rgba(238,238,238," + al.toFixed(3) + ")";
        ctx.lineWidth = p.w * dpr;
        ctx.beginPath(); ctx.moveTo(o[0], o[1]); ctx.lineTo(nn[0], nn[1]); ctx.stroke();
      }
      wordA += ((word ? 1 : 0) - wordA) * Math.min(1, dt * 2.5);
      if (wordA > .02 && (word || wordA)) {
        var txt = (word || "") + "  ·  ", full = txt + txt + txt;
        ctx.save(); ctx.globalCompositeOperation = "source-over";
        ctx.translate(W / 2, Hh / 2); ctx.scale(1, Hh / W);
        ctx.font = "italic 400 " + Math.round(30 * dpr) + "px 'Cormorant Garamond', Georgia, serif";
        ctx.fillStyle = lum ? "rgba(0,0,0," + (wordA * .55).toFixed(3) + ")" : "rgba(255,255,255," + (wordA * .7).toFixed(3) + ")";
        ctx.textAlign = "center";
        var R = W * .3, a0 = -now * .00022, acc = 0;
        for (var c = 0; c < full.length; c++) {
          var ch = full.charAt(c), cw = ctx.measureText(ch).width;
          var an = a0 + (acc + cw / 2) / R; acc += cw;
          if (acc / R > 6.2) break;
          ctx.save(); ctx.rotate(an); ctx.translate(0, -R); ctx.fillText(ch, 0, 0); ctx.restore();
        }
        ctx.restore();
      }
      rings = rings.filter(function (r) { return now - r < 1800; });
      rings.forEach(function (r) { var k = Math.max(.001, Math.min(1, (now - r) / 1800)); ctx.globalCompositeOperation = "source-over"; ctx.strokeStyle = lum ? "rgba(0,0,0," + (.35 * (1 - k)) + ")" : "rgba(255,255,255," + (.55 * (1 - k)) + ")"; ctx.lineWidth = 1.5 * dpr; ctx.beginPath(); ctx.ellipse(W / 2, Hh / 2, k * W * .49, k * Hh * .49, 0, 0, 6.2832); ctx.stroke(); });
      boost *= Math.pow(.3, dt);
    }
    addEventListener("resize", size);
    return {
      start: function () { if (on) return; on = true; size(); last = 0; if (MOTION) raf = requestAnimationFrame(frame); else { boost = 0; for (var i = 0; i < 90; i++) frame(i * 16); on = false; } },
      stop: function () { on = false; cancelAnimationFrame(raf); },
      impulse: function (k) { boost = Math.min(1.4, boost + (k || 1)); rings.push(performance.now()); },
      say: function (t) { word = t || ""; }
    };
  }

  var POUR = false, DIVED = false, DRAGGED = false;
  function basinC() { var b = q("#liquid").getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2, r: b }; }
  function pour(btn, from) {
    if (POUR) return;
    var key = btn.getAttribute("data-go"), x = VK[key.slice(1)];
    if (!MOTION) { location.hash = key; return; }
    POUR = true;
    var gl = q(".v-glass", btn), r = from || gl.getBoundingClientRect(), B = basinC(), ov = q("#pour");
    var cl = gl.cloneNode(true); cl.classList.add("v-fly");
    cl.style.cssText = "left:" + r.left + "px;top:" + r.top + "px;width:" + r.width + "px;height:" + r.height + "px";
    ov.innerHTML = ""; ov.appendChild(cl);
    btn.classList.add("gone");
    LQ.say(x ? x.t : "");
    q("#pvCap").innerHTML = "<b>" + esc(x ? x.n + " · " + x.t : "") + "</b> <em>il ricordo scende nel bacile…</em>";
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2, tx = B.x - 46 - cx, ty = B.y - r.height * .95 - cy, th = 128 * Math.PI / 180;
    cl.animate([{ transform: "translate(0,0) rotate(0deg)" }, { transform: "translate(" + (tx * .55) + "px," + (ty * .55 - 50) + "px) rotate(18deg)", offset: .5 }, { transform: "translate(" + tx + "px," + ty + "px) rotate(128deg)" }], { duration: 820, easing: "cubic-bezier(.45,0,.2,1)", fill: "forwards" });
    setTimeout(function () {
      var h = r.height * .44, mx = cx + tx + h * Math.sin(th), my = cy + ty - h * Math.cos(th);
      var s = d.createElementNS("http://www.w3.org/2000/svg", "svg");
      s.setAttribute("class", "strand");
      s.innerHTML = '<path d="M' + mx.toFixed(0) + " " + my.toFixed(0) + "C" + (mx + 14).toFixed(0) + " " + (my + 50).toFixed(0) + " " + (B.x + 30).toFixed(0) + " " + (B.y - 70).toFixed(0) + " " + B.x.toFixed(0) + " " + B.y.toFixed(0) + '"/><path class="s2" d="M' + (mx + 2).toFixed(0) + " " + my.toFixed(0) + "C" + (mx + 30).toFixed(0) + " " + (my + 40).toFixed(0) + " " + (B.x - 10).toFixed(0) + " " + (B.y - 60).toFixed(0) + " " + (B.x + 4).toFixed(0) + " " + B.y.toFixed(0) + '"/>';
      ov.appendChild(s);
      setTimeout(function () { LQ.impulse(1.2); }, 380);
    }, 800);
    setTimeout(function () { dive(key); }, 1900);
  }
  function diveFx(cb) {
    var home = q("#home"), B = basinC(), hr = home.getBoundingClientRect(), dv = q("#dive");
    home.style.transformOrigin = (B.x - hr.left).toFixed(0) + "px " + (B.y - hr.top).toFixed(0) + "px";
    dv.style.setProperty("--ox", B.x + "px"); dv.style.setProperty("--oy", B.y + "px");
    home.classList.add("diving"); dv.className = "dive on"; q("#pour").classList.add("fade");
    setTimeout(cb, 800);
  }
  function dive(key) { diveFx(function () { DIVED = true; if (location.hash === key) { DIVED = false; render(); afterDive(); } else location.hash = key; }); }
  function afterDive() {
    POUR = false;
    var ov = q("#pour"); ov.innerHTML = ""; ov.classList.remove("fade");
    var home = q("#home"); home.classList.remove("diving");
    qa(".vial.gone").forEach(function (v) { v.classList.remove("gone"); });
    if (LQ) LQ.say("");
    var o = q("#other"); o.classList.remove("emerge"); void o.offsetWidth; o.classList.add("emerge");
    q("#dive").className = "dive off";
    setTimeout(function () { o.classList.remove("emerge"); }, 1300);
  }
  function pensieveLive(s) {
    LQ = Liquid(q("#liquid", s));
    var cap = q("#pvCap", s), shelf = q("#vials", s), drag = null;
    function capFor(b) { var x = VK[b.getAttribute("data-go").slice(1)]; if (!x || POUR) return; cap.innerHTML = "<b>" + x.n + " · " + esc(x.t) + "</b> <em>ricordo di " + esc(x.w) + "</em>"; LQ.say(x.t); }
    shelf.addEventListener("pointerover", function (e) { var b = e.target.closest(".vial"); if (b) capFor(b); });
    shelf.addEventListener("focusin", function (e) { var b = e.target.closest(".vial"); if (b) capFor(b); });
    shelf.addEventListener("pointerleave", function () { if (!POUR && !drag) { LQ.say(""); cap.innerHTML = "<b>Il bacile è calmo.</b> <em>Passa su un’ampolla per sentirne il ricordo.</em>"; } });
    shelf.addEventListener("click", function (e) { var b = e.target.closest(".vial"); if (!b) return; if (DRAGGED) { DRAGGED = false; return; } pour(b); });
    shelf.addEventListener("pointerdown", function (e) {
      var b = e.target.closest(".vial"); if (!b || POUR || e.button) return;
      drag = { b: b, x0: e.clientX, y0: e.clientY, on: false, el: null, r: q(".v-glass", b).getBoundingClientRect() };
    });
    addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
      if (!drag.on && Math.hypot(dx, dy) > 7) {
        drag.on = true; DRAGGED = true;
        var cl = q(".v-glass", drag.b).cloneNode(true); cl.classList.add("v-fly", "v-drag");
        cl.style.cssText = "left:" + drag.r.left + "px;top:" + drag.r.top + "px;width:" + drag.r.width + "px;height:" + drag.r.height + "px";
        q("#pour").appendChild(cl); drag.el = cl; drag.b.classList.add("gone"); capFor(drag.b);
        q("#basin").classList.add("want");
      }
      if (drag.on) {
        drag.el.style.transform = "translate(" + dx + "px," + dy + "px) rotate(" + Math.max(-30, Math.min(30, dx * .08)).toFixed(1) + "deg)";
        var B = basinC().r, over = e.clientX > B.left - 40 && e.clientX < B.right + 40 && e.clientY > B.top - 160 && e.clientY < B.bottom + 40;
        q("#basin").classList.toggle("over", over); drag.over = over;
      }
    });
    addEventListener("pointerup", function () {
      if (!drag) return;
      var g = drag; drag = null;
      q("#basin").classList.remove("want", "over");
      if (!g.on) return;
      setTimeout(function () { DRAGGED = false; }, 50);
      if (g.over) { var r = g.el.getBoundingClientRect(); g.el.remove(); g.b.classList.remove("gone"); pour(g.b, { left: r.left, top: r.top, width: g.r.width, height: g.r.height }); return; }
      var an = g.el.animate([{ transform: g.el.style.transform }, { transform: "translate(0,0) rotate(0)" }], { duration: 380, easing: "cubic-bezier(.3,1.4,.5,1)" });
      an.onfinish = function () { g.el.remove(); g.b.classList.remove("gone"); };
    });
    LQ.start();
  }
  var HOME_BUILT = false;
  function buildHome() {
    var h = q("#home");
    h.innerHTML = pensieve();
    pensieveLive(q("#pv", h));
    HOME_BUILT = true;
  }

  /* i ricordi: ogni sezione è un ricordo in cui cadere */
  var SID = { "s-castello": "castello", "s-gazzetta": "gazzetta", "s-trio": "gufiera", "s-mappa": "mappa", "s-ritratti": "ritratti", "s-cappello": "cappello", "s-libreria": "libreria" };
  var MEM = {
    castello: { html: function () { return castle() + bulletin(); }, live: function (o) { castleLive(q("#s-castello", o)); } },
    gazzetta: { html: function () { return gazette(); }, live: function (o) { gazetteLive(q("#s-gazzetta", o)); } },
    gufiera: { html: function () { return trio(); }, live: function (o) { trioLive(q("#s-trio", o)); } },
    mappa: { html: function () { return mapHTML(); }, live: function (o) { mapLive(q("#s-mappa", o)); } },
    ritratti: { html: function () { return gallery(); }, live: function (o) { cupLive(q("#s-ritratti", o)); } },
    cappello: { html: function () { return hatPlate(); } },
    libreria: { html: function () { return shelf(); }, live: function (o) { shelfLive(q("#s-libreria", o)); if (UNLOCKED) unlockBook(true); } }
  };
  MEM.coppa = MEM.ritratti;
  function memBar(v) {
    var x = VK[v], n = x ? x.n : "—", t = x ? x.t : ({ luogo: "Un luogo del castello", scheda: "Una scheda", volume: "Un volume dell’archivio", perso: "Un ricordo strappato" })[v] || "Un ricordo", w = x ? x.w : ({ luogo: "chi c’era", scheda: "chi l’ha scritta", volume: "un archivista", perso: "nessuno, pare" })[v] || "qualcuno";
    return '<div class="mem-bar"><a class="mem-up" href="#">' + SWIRL + '<span>Riemergi</span></a><span class="mem-n">Ricordo ' + n + '</span><b>' + esc(t) + '</b><em>ricordo di ' + esc(w) + '</em><span class="mem-d">' + T.n + " " + T.m + " " + T.y + "</span></div>";
  }
  function memMore(v) {
    var x = VK[v];
    return '<section class="mem-more"><div class="wrap"><small>Altri ricordi sulla mensola</small><div class="mm-row">' + VIALS.filter(function (y) { return !x || y.k !== x.k; }).map(function (y, i) {
      return '<a href="#' + y.k + '" class="mm-v">' + vialSvg("vm" + i, true) + "<b>" + y.n + "</b><span>" + esc(y.t) + "</span></a>";
    }).join("") + '</div><a class="btn on" href="#">' + SWIRL + "Riemergi nel Pensatoio</a></div></section>";
  }
  function rail() {}
  function scrollToId(id, instant) {
    var el = q("#" + id);
    if (!el) { if (SID[id]) location.hash = "#" + SID[id]; return; }
    var y = el.getBoundingClientRect().top + scrollY - 120;
    scrollTo({ top: Math.max(0, y), behavior: instant ? "auto" : "smooth" });
  }

  /* ---------- viste ---------- */
  var SCN_T = ["Una lezione che nessuno ricorda", "Il passaggio dietro l’arazzo", "Punizione con il custode", "Tè, biscotti e un uovo", "Il compito che non ho fatto", "Due Galeoni di scommessa", "La neve sul davanzale", "Un ritratto che russa", "Chi ha lasciato la porta aperta?", "L’ultimo treno prima di Natale"];
  function scenesFor(f) {
    var R = seeded("s" + f), out = [], n = 2 + Math.floor(R() * 3), ks = Object.keys(P.PGS);
    if (f === "65123521" || f === "65123338") out.push({ t: P.SCENE.t, d: P.SCENE.where + " · " + P.SCENE.when, cast: P.SCENE.order, next: "ottilie", mine: true, st: "In corso", when: "12 min fa", rp: 3, go: "#giocata" });
    for (var i = 0; i < n; i++) {
      var a = ks[Math.floor(R() * ks.length)], b = ks[Math.floor(R() * ks.length)];
      if (a === b) b = ks[(ks.indexOf(a) + 1) % ks.length];
      var closed = R() < .25;
      out.push({ t: SCN_T[Math.floor(R() * SCN_T.length)], d: rnd(["dopo cena", "all’alba", "durante la lezione", "a mezzanotte", "sotto la neve"]), cast: [a, b], next: b, mine: false, st: closed ? "Chiusa" : "In corso", when: Math.round(1 + R() * 30) + " giorni fa", rp: Math.round(2 + R() * 30), go: "#giocata" });
    }
    return out;
  }
  function scnHTML(s) {
    return '<a class="scn' + (s.mine ? " mine" : "") + '" href="' + s.go + '" data-st="' + (s.st === "Chiusa" ? "closed" : "open") + '" data-mine="' + (s.mine ? 1 : 0) + '"><div class="scn-top"><span class="st">' + s.st + "</span><span>" + esc(s.when) + "</span></div><h3>" + esc(s.t) + "</h3><p>" + ico("pin", 13) + " " + esc(s.d) + "</p>" +
      '<div class="scn-cast"><span class="faces">' + s.cast.map(function (k) { return face(k); }).join("") + "</span><span>" + (s.st === "Chiusa" ? "Scena chiusa" : s.mine ? "Tocca a te, come <b>" + esc(pg(s.next).n) + "</b>" : "Tocca a <b>" + esc(pg(s.next).n) + "</b>") + "</span></div>" +
      "<footer><span>" + s.rp + " risposte</span><span>" + s.cast.length + " personaggi</span></footer></a>";
  }
  var WXI = { snow: "star", rain: "wave", dust: "star", embers: "fire", mist: "eye" };
  function vLuogo(f) {
    var p = C.PLACES[f];
    if (!p) return vPerso();
    var A = C.AREAS[p[0]], par = C.PARENT[f], wx = C.wxOf(f), subs = [], R = seeded(f);
    C.TREE[p[0]].forEach(function (x) { if (x[0] === f) subs = x[1]; });
    var sib = !subs.length && par ? (C.TREE[p[0]].filter(function (x) { return x[0] === par; })[0] || [0, []])[1].filter(function (x) { return x !== f; }) : [];
    var doorsL = subs.length ? subs : sib;
    var here = Object.keys(P.PGS).filter(function () { return R() < .45; }).slice(0, 4);
    var html = '<section class="ph" id="ph">' + mvph(p[1], 1900, 1100) + '<div class="ph-veil"></div><div class="ph-in"><div class="wrap"><div class="crumbs"><a href="#">Incantatio</a> · <a href="#mappa">' + A.num + " · " + esc(A.n) + "</a>" + (par ? ' · <a href="#luogo/' + par + '">' + esc(C.NAMES[par]) + "</a>" : "") + "</div>" +
      "<h1 class=\"lv\">" + esc(C.NAMES[f]) + '</h1><p class="ph-line">' + esc(p[2]) + '</p><div class="ph-meta"><span class="chip">' + ico(WXI[wx], 14) + esc(C.WXN[wx]) + " · " + T.n + " " + T.m + " " + T.y + "</span>" +
      (here.length ? '<span class="here">Qui adesso <span class="faces">' + here.map(function (k) { return face(k); }).join("") + "</span></span>" : '<span class="here">Nessuno, per ora: entra tu per primo</span>') +
      '<button class="btn on" data-who>' + ico("door", 16) + "Con chi entri?</button></div></div></div></section>" +
      '<section class="plate" style="padding-top:70px"><div class="wrap">';
    if (doorsL.length) html += '<div class="sh"><small>' + (subs.length ? "Le porte" : "Qui vicino") + "</small><h2>" + (subs.length ? "Dentro <em>" + esc(C.NAMES[f]) + "</em>" : "Le altre <em>porte</em>") + '</h2><p>Passa sopra una porta per socchiuderla. Le scritte rosse dicono dove c’è qualcuno.</p></div><div class="doors" style="margin-bottom:110px">' +
      doorsL.map(function (x, i) { var pp = C.PLACES[x]; return '<a class="door lv' + (ACTIVE[x] ? " on" : "") + '" href="#luogo/' + x + '" style="--ld:-' + i * .4 + 's"><div class="arch">' + mvph(pp[1], 500, 700, -i * 3) + '<i class="leaf l"></i><i class="leaf r"></i><figcaption><b>' + esc(C.NAMES[x]) + "</b><small>" + esc(pp[2]) + "</small></figcaption></div><span>" + esc(C.NAMES[x]) + "<em>" + (ACTIVE[x] ? "1 scena accesa" : "porta chiusa") + "</em></span></a>"; }).join("") + "</div>";
    var sc = scenesFor(f);
    html += '<div class="sh"><small>Le scene</small><h2>Cosa succede <em>qui</em></h2></div><div class="tabs" id="scnF"><button class="on" data-fl="all">Tutte</button><button data-fl="mine">Tocca a me</button><button data-fl="open">In corso</button><button data-fl="closed">Chiuse</button></div><div class="scns" id="scns">' + sc.map(scnHTML).join("") + "</div></div></section>";
    return { html: html, after: function (root) {
      var ph = q("#ph", root);
      C.fx(ph, wx, { density: wx === "snow" ? .9 : 1 });
      C.wand(ph);
      q("[data-who]", root).addEventListener("click", function () { who(C.NAMES[f]); });
      q("#scnF", root).addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        qa("button", this).forEach(function (x) { x.classList.toggle("on", x === b); });
        var fl = b.getAttribute("data-fl");
        qa(".scn", root).forEach(function (c) { c.hidden = !(fl === "all" || (fl === "mine" ? c.getAttribute("data-mine") === "1" : c.getAttribute("data-st") === fl)); });
      });
      if (!sstore("who")) { sstore("who", "1"); setTimeout(function () { who(C.NAMES[f]); }, 1100); }
    } };
  }
  function who(place) {
    var m = d.createElement("div");
    m.className = "modal";
    m.innerHTML = '<div class="modal-b"><button class="modal-x" data-x>' + ico("x", 20) + '</button><span class="lbl">Sulla soglia</span><h3>Con chi entri?</h3><p>Scegli il personaggio con cui varchi la soglia di ' + esc(place) + ". I tuoi post cominceranno con il suo codice, e la skin mostrerà il suo ritratto.</p>" +
      '<div class="who-g">' + P.MINE.map(function (k) { return '<div class="who-c" data-k="' + k + '"><div class="fr">' + mvp(k, 380, 480) + "</div><b>" + esc(pg(k).n) + "</b><small>" + sash(pg(k).casa) + "</small></div>"; }).join("") +
      '<a class="who-c add" href="#schedario"><div class="fr">' + ico("plus", 40) + "</div><b>Un altro</b><small class=\"chip\">consegna una scheda</small></a></div></div>";
    d.body.appendChild(m);
    m.addEventListener("click", function (e) {
      var c = e.target.closest(".who-c[data-k]");
      if (c) { store("me", c.getAttribute("data-k")); topbar(); navOn(curNav); toast("Entri a " + esc(place) + " come <b>" + esc(pg(me()).n) + "</b>."); m.remove(); return; }
      if (e.target === m || e.target.closest("[data-x]") || e.target.closest("a")) m.remove();
    });
  }

  /* giocata */
  function abMod(v) { return Math.floor((v - 10) / 2); }
  function prof(l) { return l >= 9 ? 4 : l >= 5 ? 3 : 2; }
  function sg(n) { return (n >= 0 ? "+" : "−") + Math.abs(n); }
  function rollHTML(r, pend) {
    var tot = r.d + r.mod;
    return '<div class="roll ' + (r.ok ? "ok" : "ko") + '"><div class="d20' + (pend ? " spin" : "") + '">' + D20 + "<b>" + r.d + '</b></div><div class="rl"><small>Tiro di dado · W.A.N.D.S.</small><b>' + esc(r.lab) + "</b>" + (r.note ? "<p>" + esc(r.note) + "</p>" : "") + '</div><div class="res"><b>' + tot + "</b>" + r.d + " " + sg(r.mod) + (r.dc ? " · CD " + r.dc + "<br><em>" + (r.ok ? "riuscita" : "fallita") + "</em>" : "") + "</div></div>";
  }
  function postHTML(p, i, isNew) {
    var c = pg(p.pg);
    return '<article class="post' + (isNew ? " new" : "") + '" id="post' + i + '"><div class="post-who"><div class="fr">' + mvp(p.pg, 420, 540, -i * 2.5) + "</div><b>" + esc(c.n) + "</b><small>" + esc(c.ruolo) + "</small>" + sash(c.casa) + '<br><a class="sl" href="#scheda/' + p.pg + '">La scheda →</a></div>' +
      '<div class="post-b"><div class="post-m"><span>' + esc(p.at) + "</span><span>Messaggio " + (i + 1) + " · [pg:" + (12 + Object.keys(P.PGS).indexOf(p.pg)) + ']</span></div><div class="post-t">' + p.html + "</div>" + (p.roll ? rollHTML(p.roll) : "") + "</div></article>";
  }
  var SKILLS = [["Saggezza (Percezione)", "SAG", "Percezione"], ["Saggezza (Intuizione)", "SAG", "Intuizione"], ["Intelligenza (Indagare)", "INT", "Indagare"], ["Intelligenza (Storia della Magia)", "INT", "Storia della Magia"], ["Destrezza (Furtività)", "DES", "Furtività"], ["Carisma (Persuasione)", "CAR", "Persuasione"], ["Carisma (Inganno)", "CAR", "Inganno"], ["Forza (Atletica)", "FOR", "Atletica"], ["Tiro per colpire con incantesimo", "INT", "*"]];
  var SAMPLE = "Ottilie non abbassò lo sguardo. Strinse il quaderno contro il petto, come se la professoressa potesse leggerlo attraverso la copertina.\n\n«Tutto il quaderno» ripeté. «Anche le pagine che non ho ancora scritto?»";
  function vGiocata() {
    var S = P.SCENE, cur = me(), posts = (store("posts") || []);
    var all = S.posts.concat(posts);
    var order = S.order.slice(), nextIdx = all.length % order.length, next = order[nextIdx];
    var html = '<section class="ph gh" id="ph">' + mvph(C.PLACES[S.f][1], 1900, 1000) + '<div class="ph-veil"></div><div class="ph-in"><div class="wrap"><div class="crumbs"><a href="#">Incantatio</a> · <a href="#luogo/65123338">I · Hogwarts</a> · <a href="#luogo/' + S.f + '">' + esc(C.NAMES[S.f]) + "</a></div>" +
      '<h1 class="lv">' + esc(S.t) + '</h1><p class="ph-line">' + esc(S.where) + " · " + esc(S.when) + '</p><div class="ph-meta"><span class="giro" id="giro">' + order.map(function (k, i) { return (i ? '<span class="arr">→</span>' : "") + face(k, k === next ? "now" : ""); }).join("") + '<span id="giroT">' + (P.MINE.indexOf(next) > -1 ? "<b>Tocca a te</b>, come " + esc(pg(next).n) : "Tocca a <b>" + esc(pg(next).n) + "</b>") + '</span></span><a class="btn on" href="#" data-reply>' + ico("quill", 16) + 'Rispondi</a><span class="chip">' + ico("star", 14) + 'Neve di dicembre · −4°</span></div></div></div></section>' +
      '<section><div class="wrap"><div class="posts" id="posts">' + all.map(function (p, i) { return postHTML(p, i); }).join("") + "</div>" +
      '<div class="compose" id="compose"><div class="post-who"><div class="fr">' + mvp(cur, 420, 540) + "</div><b>" + esc(pg(cur).n) + "</b><small>" + esc(pg(cur).ruolo) + "</small>" + sash(pg(cur).casa) + "</div>" +
      '<div class="cmp-b" id="cmpB"><h4>Rispondi come ' + esc(pg(cur).n) + '</h4><textarea id="cmpT">' + esc(SAMPLE) + "</textarea>" +
      '<div class="dicep" id="dicep"><label>La prova<select id="dSk">' + SKILLS.map(function (s, i) { return '<option value="' + i + '">' + s[0] + "</option>"; }).join("") + '</select></label><label>Come<span class="tg" id="dAdv"><button type="button" data-a="-1">Svantaggio</button><button type="button" class="on" data-a="0">Normale</button><button type="button" data-a="1">Vantaggio</button></span></label><label>CD<input id="dDc" type="number" value="13" min="5" max="30" style="width:70px"></label><button type="button" class="btn" id="dGo" style="border-color:#313131;color:#1f1f1f">Tira il d20</button></div>' +
      '<div class="pend" id="pend"></div>' +
      '<div class="cmp-tools"><button class="btn" type="button" id="dTog">' + D20.replace("<svg", '<svg width="18" height="18"') + 'Tira un dado</button><button class="btn" type="button" data-open-spell>' + WAND.replace(/width="24" height="24"/, 'width="18" height="18"') + 'Lancia un incantesimo</button><button class="btn wax" type="button" id="send">' + ico("seal", 16) + "Sigilla e invia</button></div></div></div>" +
      '<p class="rev revnote" style="position:relative;display:block;margin:-80px 0 60px 260px">Varga sa più di quanto dice. Molto di più.</p></div></section>';
    return { html: html, after: function (root) {
      var ph = q("#ph", root);
      C.fx(ph, "snow", { density: 1 });
      C.wand(ph);
      var pend = null;
      q("[data-reply]", root).addEventListener("click", function (e) { e.preventDefault(); q("#compose", root).scrollIntoView({ behavior: "smooth", block: "center" }); });
      q("#dTog", root).addEventListener("click", function () { q("#dicep", root).classList.toggle("open"); });
      var adv = 0;
      q("#dAdv", root).addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; adv = +b.getAttribute("data-a"); qa("button", this).forEach(function (x) { x.classList.toggle("on", x === b); }); });
      q("#dGo", root).addEventListener("click", function () {
        var sk = SKILLS[+q("#dSk", root).value], c = pg(me()), dc = +q("#d4d4d4", root).value || 10;
        var a1 = 1 + Math.floor(Math.random() * 20), a2 = 1 + Math.floor(Math.random() * 20), dd = adv > 0 ? Math.max(a1, a2) : adv < 0 ? Math.min(a1, a2) : a1;
        var pr = sk[2] === "*" || c.comp.indexOf(sk[2]) > -1, mod = abMod(c.ab[sk[1]]) + (pr ? prof(c.liv) : 0), ok = dd === 20 || (dd !== 1 && dd + mod >= dc);
        var note = dd === 20 ? "Venti naturale. Il castello trattiene il fiato." : dd === 1 ? "Uno naturale. Qualcosa, da qualche parte, ride." : ok ? rnd(["Riesce, e meglio di quanto sperasse.", "Ce la fa. Per un pelo di Kneazle.", "Riuscito. Nessuno se n’è accorto. Quasi."]) : rnd(["Non questa volta.", "Fallisce, e lo sa.", "Niente. Il freddo vince."]);
        pend = { lab: sk[0] + (adv ? (adv > 0 ? " · con vantaggio" : " · con svantaggio") : ""), d: dd, mod: mod, dc: dc, ok: ok, note: note };
        q("#pend", root).innerHTML = rollHTML(pend, true);
      });
      q("#send", root).addEventListener("click", function () {
        var t = q("#cmpT", root).value.trim();
        if (!t) { toast("La pergamena è vuota. Anche i gufi hanno una dignità."); return; }
        var b = q("#cmpB", root);
        b.insertAdjacentHTML("beforeend", '<span class="stamp">I</span>');
        setTimeout(function () {
          owlFly(null);
          var np = { pg: me(), at: T.n + " " + T.m + " " + T.y + " · " + new Date().toTimeString().slice(0, 5), html: t.split(/\n\s*\n/).map(function (x) { return "<p>" + esc(x).replace(/«([^»]+)»/g, "<em>«$1»</em>") + "</p>"; }).join(""), roll: pend };
          var saved = store("posts") || [];
          saved.push(np);
          store("posts", saved);
          var list = q("#posts", root), n = list.children.length;
          list.insertAdjacentHTML("beforeend", postHTML(np, n, true));
          q(".stamp", b).remove();
          q("#cmpT", root).value = "";
          q("#pend", root).innerHTML = "";
          pend = null;
          var nx = S.order[(n + 1) % S.order.length];
          qa("#giro .face", root).forEach(function (f, i) { f.classList.toggle("now", S.order[i] === nx); });
          q("#giroT", root).innerHTML = "Tocca a <b>" + esc(pg(nx).n) + "</b>";
          setTimeout(function () { q("#post" + n, root).scrollIntoView({ behavior: "smooth", block: "start" }); }, 200);
          toast("Sigillato e spedito. Il gufo è partito per " + esc(pg(nx).n) + ".");
        }, 750);
      });
    } };
  }

  /* scheda */
  var STORY = [["asp", "Aspetto"], ["car", "Carattere"], ["sto", "Storia"], ["mag", "Magia"]];
  function vScheda(id) {
    var c = P.PGS[id];
    if (!c) return vPerso();
    var hist = (store("hist") || []).slice(-3).reverse();
    var html = '<section class="sch"><div class="wrap"><div class="sch-head"><div class="sch-por h-' + c.casa + ' lv"><div class="fr">' + mvp(id, 700, 920) + '</div><div class="plate2">' + esc(houseN(c.casa)) + " · " + esc(c.ruolo.split(" · ")[0]) + "</div></div>" +
      '<div class="sch-t"><div class="crumbs"><a href="#">Incantatio</a> · <a href="#schedario">Lo Schedario</a> · Schede approvate</div><h1>' + esc(c.n) + '</h1><span class="nick">' + esc(c.nick) + "</span><blockquote>" + esc(c.cit) + "</blockquote>" +
      '<div class="sch-meta">' + [["Casa", houseN(c.casa)], ["Ruolo", c.ruolo], ["Sangue", c.sangue], ["Età", c.eta], ["Nascita", c.nascita], ["Residenza", c.res]].map(function (x) { return "<div><small>" + x[0] + "</small><b>" + esc(x[1]) + "</b></div>"; }).join("") + "</div></div></div>" +
      '<div class="sch-g">' +
      '<div class="card c5"><span class="lbl">La bacchetta</span><div class="wandv" id="wandv" title="Agitala">' + '<svg viewBox="0 0 400 70"><defs><linearGradient id="wg" x1="0" x2="1"><stop offset="0" stop-color="#282828"/><stop offset=".3" stop-color="#565656"/><stop offset="1" stop-color="#a1a1a1"/></linearGradient></defs><path d="M20 44c30-6 60-10 90-12l270-10c4 0 4 6 0 6L110 40c-30 3-60 8-90 12z" fill="url(#wg)"/><path d="M20 44c30-6 60-10 90-12l3 8c-30 3-63 8-93 12z" fill="#1c1c1c"/><circle cx="384" cy="25" r="3" fill="#f0f0f0" opacity=".9"/></svg></div>' +
      '<dl class="kv"><dt>Legno</dt><dd>' + esc(c.bac[0]) + "</dd><dt>Nucleo</dt><dd>" + esc(c.bac[1]) + "</dd><dt>Lunghezza</dt><dd>" + esc(c.bac[2]) + "</dd><dt>Flessibilità</dt><dd>" + esc(c.bac[3]) + "</dd></dl>" +
      (id === me() ? '<p class="prior">Prior Incantato: ' + (hist.length ? hist.map(function (h) { return "<b>" + esc(h) + "</b>"; }).join(", ") : "questa bacchetta non ha ancora lanciato niente, qui. Premi <b>/</b>.") + "</p>" : "") + "</div>" +
      '<div class="card c4"><span class="lbl">Il Patronus</span><div class="patr"><b>' + esc(c.patr[0]) + '</b><button class="btn" id="patroBtn">' + WAND.replace(/width="24" height="24"/, 'width="16" height="16"') + 'Expecto Patronum</button></div>' +
      '<span class="lbl" style="display:block;margin:24px 0 12px">Il Molliccio</span><div class="moll" id="moll"><p class="shut">L’armadio trema. Passaci sopra, se hai coraggio.</p><p class="bf">' + esc(c.moll[0]) + '</p><p class="rd hand" style="font-size:28px;line-height:1.1">' + esc(c.moll[1]) + '</p></div><button class="btn" id="ridBtn" style="margin-top:10px;width:100%">Riddikulus!</button></div>' +
      '<div class="card c3" style="grid-column:span 3"><span class="lbl">L’Amortentia</span>' + (c.amo ? '<div class="amo">' + c.amo.map(function (a) { return "<span>" + esc(a) + "</span>"; }).join("") + '</div><p class="prior">Passa sopra al vapore. Profuma di quello che le piace.</p>' : '<p class="prior">Non ancora: è al quinto anno, e Lumacorno non le lascia toccare il calderone.</p>') +
      '<span class="lbl" style="display:block;margin:20px 0 10px">Corruzione</span><p class="prior">' + ["Nessuna. L’anima è pulita come una pergamena nuova.", "Una macchia. Ci ha pensato, a un incantesimo che non doveva.", "Due macchie. La guerra lascia segni."][c.corr] + "</p></div>" +
      '<div class="card c7"><span class="lbl">Caratteristiche · livello ' + c.liv + " · competenza " + sg(prof(c.liv)) + '</span><div class="abil" id="abil">' + Object.keys(c.ab).map(function (k) { return '<div class="ab" data-k="' + k + '"><small>' + k + "</small><b>" + c.ab[k] + "</b><em>" + sg(abMod(c.ab[k])) + '</em><span class="rr"></span></div>'; }).join("") + "</div>" +
      '<div class="vit"><div><b>' + c.pf + "</b><small>Punti ferita</small></div><div><b>" + c.ca + "</b><small>Classe armatura</small></div><div><b>" + c.liv + "</b><small>Livello</small></div></div>" +
      '<dl class="kv" style="margin-top:18px"><dt>Competenze</dt><dd>' + esc(c.comp.join(", ")) + "</dd><dt>Talenti</dt><dd>" + esc(c.tal.join(", ")) + "</dd><dt>Doni</dt><dd>" + esc(c.dons) + "</dd></dl></div>" +
      '<div class="card c5"><span class="lbl">Il borsellino</span><div class="coins" id="coins"><div class="coin g"><i>G</i><b>' + c.bors[0] + '</b><small>Galeoni</small></div><div class="coin s"><i>F</i><b>' + c.bors[1] + '</b><small>Falci</small></div><div class="coin b"><i>Z</i><b>' + c.bors[2] + '</b><small>Zellini</small></div></div><p class="conv" id="conv">Tocca le monete per il cambio alla Gringott.</p>' +
      '<span class="lbl" style="display:block;margin:22px 0 8px">L’inventario</span><ul class="inv">' + c.inv.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" +
      '<div class="card c8 story"><div class="tabs" id="stT">' + STORY.map(function (s, i) { return '<button data-s="' + s[0] + '"' + (i ? "" : ' class="on"') + ">" + s[1] + "</button>"; }).join("") + '</div><div class="story-t" id="stX">' + esc(c.asp) + "</div></div>" +
      '<div class="card c4"><span class="lbl">I legami</span><div class="links" style="flex-direction:column">' + c.leg.map(function (l) { return '<a href="#scheda/' + l[0] + '">' + face(l[0]) + "<div><b>" + esc(pg(l[0]).n) + "</b><small>" + esc(l[1]) + "</small></div></a>"; }).join("") + "</div></div>" +
      '</div><p class="rev revnote" style="position:relative;display:block;margin:40px 0 0 50%">' + (id === "ottilie" ? "il suo vero Molliccio è un altro." : "c’è sempre una pagina che manca.") + "</p></div></section>";
    return { html: html, after: function (root) {
      var c2 = c;
      q("#patroBtn", root).addEventListener("click", function () { cast("expecto patronum", id); });
      var mol = q("#moll", root);
      q("#ridBtn", root).addEventListener("click", function () { mol.classList.toggle("rid"); if (mol.classList.contains("rid")) toast("Ahah! Il Molliccio si ritira nell’armadio, offeso."); });
      q("#wandv", root).addEventListener("click", function (e) {
        var w = this;
        w.classList.remove("swish"); void w.offsetWidth; w.classList.add("swish");
        var r = w.getBoundingClientRect();
        sparks(r.right - 10, r.top + 22, 22, "#ebebeb");
      });
      q("#abil", root).addEventListener("click", function (e) {
        var a = e.target.closest(".ab"); if (!a) return;
        var k = a.getAttribute("data-k"), dd = 1 + Math.floor(Math.random() * 20), m = abMod(c2.ab[k]);
        q(".rr", a).textContent = String(dd + m);
        a.classList.add("rolled");
        toast("Prova di " + { FOR: "Forza", DES: "Destrezza", COS: "Costituzione", INT: "Intelligenza", SAG: "Saggezza", CAR: "Carisma" }[k] + ": " + dd + " " + sg(m) + " = <b>" + (dd + m) + "</b>" + (dd === 20 ? " · venti naturale!" : dd === 1 ? " · uno naturale…" : ""), 3000);
        setTimeout(function () { a.classList.remove("rolled"); }, 2600);
      });
      q("#coins", root).addEventListener("click", function () {
        var z = c2.bors[0] * 493 + c2.bors[1] * 29 + c2.bors[2];
        q("#conv", root).innerHTML = "In tutto: <b>" + z.toLocaleString("it-IT") + "</b> Zellini, circa <b>" + Math.round(z / 493 * 5) + "</b> sterline babbane. (1 Galeone = 17 Falci = 493 Zellini)";
      });
      q("#stT", root).addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        qa("button", this).forEach(function (x) { x.classList.toggle("on", x === b); });
        var x = q("#stX", root);
        x.style.opacity = 0;
        setTimeout(function () { x.textContent = c2[b.getAttribute("data-s")]; x.style.opacity = 1; }, 200);
      });
      q("#stX", root).style.transition = "opacity .2s";
    } };
  }

  /* schedario */
  function vSchedario() {
    var html = '<section class="reg"><div class="wrap"><div class="sh"><small>Lo Schedario</small><h2>Le streghe e i maghi <em>di Incantatio</em></h2><p>Ogni scheda approvata ha il suo ritratto, la sua bacchetta e il suo Molliccio. Filtra per Casa, o entra nella scheda.</p></div>' +
      '<div class="tabs" id="regF"><button class="on" data-h="">Tutti</button>' + ["grifondoro", "tassorosso", "corvonero", "serpeverde"].map(function (h) { return '<button data-h="' + h + '">' + houseN(h) + "</button>"; }).join("") + "</div>" +
      '<div class="reg-g">' + Object.keys(P.PGS).map(function (k, i) { var c = P.PGS[k]; return '<a class="reg-c lv" href="#scheda/' + k + '" data-h="' + c.casa + '" style="--ld:-' + i * .4 + 's"><div class="fr">' + mvp(k, 420, 560, -i * 2) + "</div><b>" + esc(c.n) + "</b><small>" + sash(c.casa) + '</small><small class="prior" style="margin:0">' + esc(c.ruolo) + "</small></a>"; }).join("") +
      '<a class="reg-c" href="#smistamento"><div class="fr" style="display:grid;place-items:center;background:none;border:1px dashed var(--silver2);color:var(--silver2)">' + ico("plus", 44) + "</div><b>Il tuo personaggio</b><small class=\"prior\">prima passa dal Cappello</small></a></div></div></section>";
    return { html: html, after: function (root) {
      q("#regF", root).addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        qa("button", this).forEach(function (x) { x.classList.toggle("on", x === b); });
        var h = b.getAttribute("data-h");
        qa(".reg-c[data-h]", root).forEach(function (c) { c.classList.toggle("hide", !!h && c.getAttribute("data-h") !== h); });
      });
    } };
  }

  /* compendio */
  var CTABS = [["incantesimi", "Incantesimi", "sp"], ["pozioni", "Pozioni", "po"], ["erbologia", "Erbologia", "pl"], ["bestiario", "Bestiario", "be"], ["razze", "Razze e doni", "ra"], ["mercato", "Mercato", "me"]];
  var SHOP = [["Bacchetta", "Olivander, Diagon Alley", "7 G"], ["Gufo comune", "Emporio del Gufo", "10 G"], ["Calderone di peltro, misura 2", "Paioli e Calderoni", "1 G 3 F"], ["Libro degli incantesimi, grado 1", "Il Ghirigoro", "9 F"], ["Burrobirra", "I Tre Manici di Scopa", "2 F"], ["Polvere Volante, un sacchetto", "Il Paiolo Magico", "2 F"], ["Nimbus 1000", "Accessori di Prima Qualità per il Quidditch", "120 G"], ["Mano della Gloria", "Magie Sinister, Notturn Alley", "da concordare"]];
  function vCompendio(tab) {
    var t = CTABS.filter(function (x) { return x[0] === tab; })[0] || CTABS[0];
    var DATA2 = window.INC_CMP || {}, list = DATA2[t[2]] || [], body = "";
    if (t[2] === "sp") body = list.map(function (s) { var k = fold(s[0]), can = !!SP[k]; return '<div class="ent" data-q="' + esc(fold(s[0] + " " + s[1] + " " + s[6])) + '">' + (can ? '<button class="try" data-cast="' + esc(k) + '">Prova</button>' : "") + "<h3>" + esc(s[0]) + "</h3><h4>" + esc(s[1]) + '</h4><div class="chips"><span class="chip">' + (s[2] ? "Livello " + s[2] : "Trucchetto") + '</span><span class="chip">' + esc(s[3]) + '</span><span class="chip">' + esc(s[4]) + '</span><span class="chip">' + esc(s[5]) + "</span></div><p>" + esc(s[6]) + "</p></div>"; }).join("");
    else if (t[2] === "po") body = list.map(function (s) { return '<div class="ent" data-q="' + esc(fold(s.join(" "))) + '"><h3>' + esc(s[0]) + "</h3><h4>" + esc(s[1]) + " · livello " + s[2] + "</h4><p>" + esc(s[3]) + '</p><div class="chips" style="margin:12px 0 0"><span class="chip">' + ico("cauldron", 13) + esc(s[4]) + "</span></div></div>"; }).join("");
    else if (t[2] === "pl" || t[2] === "be") body = list.map(function (s) { return '<div class="ent" data-q="' + esc(fold(s.join(" "))) + '"><h3>' + esc(s[0]) + "</h3><h4>" + esc(s[1]) + " · " + esc(s[2]) + "</h4><p>" + esc(s[3]) + "</p></div>"; }).join("");
    else if (t[2] === "ra") body = list.map(function (r) { return '<div class="ent sub" data-q="' + esc(fold(JSON.stringify(r))) + '"><h4>' + esc(r[1]) + "</h4><h3>" + esc(r[0]) + "</h3><p>" + esc(r[2]) + '</p><div class="race-g">' + (r[3] || []).map(function (x) { return "<div><b>" + esc(x[0]) + "</b><small>" + esc(x[1]) + "</small><p>" + esc(x[2]) + "</p></div>"; }).join("") + "</div></div>"; }).join("");
    else { var me2 = DATA2.me || { intro: "", rules: [] }; body = '<div class="ent sub"><h4>Le botteghe</h4><h3>Il Mercato del 1986</h3><p>' + esc(me2.intro) + "</p></div>" + me2.rules.map(function (r) { return '<div class="ent"><p>' + esc(r) + "</p></div>"; }).join("") + '<div class="ent sub"><h4>Listino</h4><h3>Prezzi correnti</h3></div>' + SHOP.map(function (s) { return '<div class="ent" data-q="' + esc(fold(s.join(" "))) + '"><h3>' + esc(s[0]) + "</h3><h4>" + esc(s[1]) + '</h4><p><span class="chip">' + ico("coin", 13) + esc(s[2]) + "</span></p></div>"; }).join(""); }
    var html = '<section class="cmpd"><div class="wrap"><div class="sh"><small>Il Manuale</small><h2>Il <em>Compendio</em></h2><p>Tutto quello che serve sapere prima del primo incantesimo, riassunto per il forum. Le regole complete stanno nel manuale di W.A.N.D.S.</p></div>' +
      '<div class="tabs">' + CTABS.map(function (x) { return '<a class="btn' + (x === t ? " on" : "") + '" href="#compendio/' + x[0] + '" style="min-height:38px;font-size:13.5px">' + x[1] + "</a>"; }).join("") + "</div>" +
      '<div class="cmpd-s"><input id="cmpQ" placeholder="Cerca nel ' + t[1].toLowerCase() + "…\"></div>" +
      (t[2] === "sp" ? '<p class="sh" style="margin:-14px auto 30px;font:italic 17px/1.4 var(--f-display);color:var(--ink3)">Gli incantesimi con il pulsante <b style="font-weight:400;color:var(--silver)">Prova</b> funzionano anche qui, con la bacchetta. Gli altri si giocano nei post.</p>' : "") +
      '<div class="cmpd-g" id="cmpG">' + body + "</div></div></section>";
    return { html: html, after: function (root) {
      q("#cmpQ", root).addEventListener("input", function () {
        var v = fold(this.value);
        qa(".ent[data-q]", root).forEach(function (e) { e.hidden = !!v && e.getAttribute("data-q").indexOf(v) < 0; });
      });
    } };
  }

  /* smistamento */
  var QS = [
    ["È notte, e il castello dorme. Dove ti trovano?", [["Sulla Torre di Astronomia, a guardare qualcosa che non dovrebbe esserci.", "corvonero"], ["Al limitare della Foresta Proibita, perché qualcuno doveva pur controllare.", "grifondoro"], ["Nelle cucine, con un elfo e una tazza di cioccolata.", "tassorosso"], ["In un corridoio che non è sulla mappa, a prendere appunti.", "serpeverde"]]],
    ["Un amico ha copiato il tuo compito. Il professore se ne accorge.", [["Mi prendo la colpa. Poi gli parlo io.", "tassorosso"], ["Lo dico chiaro: il compito è mio.", "grifondoro"], ["Faccio notare che il suo ha più errori: chi copia, copia male.", "corvonero"], ["Nego tutto, e ricordo all’amico che adesso mi deve un favore.", "serpeverde"]]],
    ["Il Molliccio esce dall’armadio. Che forma prende?", [["Un fallimento davanti a tutti.", "serpeverde"], ["Una porta chiusa, con qualcuno dall’altra parte.", "tassorosso"], ["Una domanda a cui nessuno saprà mai rispondere.", "corvonero"], ["Io, fermo, mentre gli altri combattono.", "grifondoro"]]],
    ["Puoi portare via una cosa sola da Diagon Alley.", [["Un libro che il Ghirigoro tiene sotto il bancone.", "corvonero"], ["Una scopa nuova, e chi se ne importa del prezzo.", "grifondoro"], ["Un uovo misterioso dal Serraglio Stregato.", "tassorosso"], ["Un anello antico di Notturn Alley. Solo per guardarlo.", "serpeverde"]]],
    ["Fra cent’anni, cosa vuoi che dicano di te?", [["Che è stato coraggioso quando serviva.", "grifondoro"], ["Che c’era sempre.", "tassorosso"], ["Che aveva capito prima degli altri.", "corvonero"], ["Che non l’hanno dimenticato.", "serpeverde"]]]
  ];
  var WHIS = { grifondoro: ["Coraggio, oh sì…", "Un cuore che non sta fermo…"], tassorosso: ["Lealtà… rara, di questi tempi…", "Sei uno che resta…"], corvonero: ["Una mente affamata…", "Curiosità, tanta…"], serpeverde: ["Ambizione… interessante…", "Vuoi lasciare un segno…"] };
  var MOTTO = { grifondoro: ["Leone", "Il coraggio non è non avere paura."], tassorosso: ["Tasso", "Chi lavora sodo e resta fedele non resta mai solo."], corvonero: ["Aquila", "Un ingegno senza limiti è il più grande tesoro."], serpeverde: ["Serpente", "Chi vuole arrivare in alto conosce la strada."] };
  function vSort() {
    var html = '<section class="sort" id="sortS"><div class="wrap"><div class="sort-hat" id="sortHat">' + HAT + '</div><div id="sortB"></div></div></section>';
    return { html: html, after: function (root) {
      var score = { grifondoro: 0, tassorosso: 0, corvonero: 0, serpeverde: 0 }, i = 0, last = "", box = q("#sortB", root), sec = q("#sortS", root), hat = q("#sortHat", root);
      function whisper(txt) {
        var w = d.createElement("span");
        w.className = "whis";
        w.textContent = txt;
        w.style.left = (Math.random() < .5 ? 8 + Math.random() * 20 : 58 + Math.random() * 20) + "%";
        w.style.top = (10 + Math.random() * 60) + "%";
        hat.appendChild(w);
        setTimeout(function () { w.remove(); }, 2500);
      }
      function ask() {
        var Q = QS[i], a = Q[1].slice().sort(function () { return Math.random() - .5; });
        box.innerHTML = '<div class="sort-q"><small>Domanda ' + (i + 1) + " di " + QS.length + "</small><h2>" + esc(Q[0]) + '</h2><div class="sort-a">' + a.map(function (x) { return '<button data-h="' + x[1] + '">' + esc(x[0]) + "</button>"; }).join("") + "</div></div>";
      }
      function reveal() {
        var top = Object.keys(score).sort(function (a, b) { return score[b] - score[a] || (b === last) - (a === last); })[0];
        sec.classList.add("think");
        box.innerHTML = '<div class="sort-q"><small>Il Cappello ci pensa</small><h2>«Difficile. Molto difficile…»</h2></div>';
        ["Tanto talento, oh sì…", "Dove ti metto?", WHIS[top][0]].forEach(function (w, k) { setTimeout(function () { whisper(w); }, 500 + k * 900); });
        setTimeout(function () {
          sec.classList.remove("think");
          store("house", top);
          box.innerHTML = '<div class="banner h-' + top + '"><small>Il Cappello ha deciso</small><h2>' + houseN(top) + "!</h2><p>" + esc(MOTTO[top][1]) + '</p><span class="crest">✦</span></div><p style="text-align:center;margin-top:30px"><a class="btn on" href="#schedario">Scrivi la scheda</a> <button class="btn" id="again">Chiedigli di ripensarci</button> <a class="btn" href="#">Torna al castello</a></p>';
          var r = hat.getBoundingClientRect();
          gemsBurst(r.left + r.width / 2, r.top + r.height * .4, C.GEM[top]);
          gemsBurst(r.left + r.width / 2, r.top + r.height * .4, C.GEM[top]);
          q("#again", root).addEventListener("click", function () { score = { grifondoro: 0, tassorosso: 0, corvonero: 0, serpeverde: 0 }; i = 0; toast("«Ripensarci? Io? Va bene, va bene…»"); ask(); });
        }, 3400);
      }
      box.addEventListener("click", function (e) {
        var b = e.target.closest("button[data-h]"); if (!b) return;
        var h = b.getAttribute("data-h");
        score[h]++; last = h;
        whisper(rnd(WHIS[h].concat(["Mmm…", "Interessante…"])));
        i++;
        if (i < QS.length) setTimeout(ask, 350); else reveal();
      });
      ask();
    } };
  }

  /* volume (sezione fuori dal gioco) */
  function vVolume(f) {
    var off = C.OFF[f];
    if (!off) return vPerso();
    var R = seeded(f), titles = ["Benvenuti a Incantatio", "Regolamento in breve", "Domande e risposte", "Prenotazioni di dicembre", "Assenze", "Il contest della neve", "Cercasi gruppo per il Binario", "Proposte per la Coppa"];
    var html = '<section class="ph" id="ph" style="height:52vh;min-height:420px">' + mvph(off[0], 1900, 900) + '<div class="ph-veil"></div><div class="ph-in"><div class="wrap"><div class="crumbs"><a href="#">Incantatio</a> · <a href="#libreria">L’archivio</a></div><h1 class="lv">' + esc(C.NAMES[f]) + '</h1><p class="ph-line">' + esc(off[1]) + '</p></div></div></section><section class="plate" style="padding-top:40px"><div class="wrap"><div class="box" style="min-height:0"><div class="box-h"><span class="bi">' + ico("book", 22) + "</span><div><small>Le discussioni</small><h3>Nel volume</h3></div></div><ul class=\"led\">" +
      titles.slice(0, 5 + Math.floor(R() * 3)).map(function (t, i) { var k = Object.keys(P.PGS)[Math.floor(R() * 6)]; return '<li><a href="#perso">' + face(k) + "<div><b>" + esc(t) + "</b><small>aperta da " + esc(pg(k).n) + " · " + Math.round(2 + R() * 40) + " risposte</small></div><em>" + (i ? Math.round(1 + R() * 9) + " giorni fa" : "oggi") + "</em></a></li>"; }).join("") + "</ul></div></div></section>";
    return { html: html, after: function (root) { C.wand(q("#ph", root)); } };
  }

  /* perso */
  function vPerso() {
    var words = "Questa pagina è stata Obliviata".split(" ");
    var html = '<section class="lost"><div><span class="lbl">Ufficio per l’Uso Improprio della Magia</span><h1>' + words.map(function (w, i) { return '<span style="--d:' + (i * .7).toFixed(1) + 's">' + w + "</span>"; }).join(" ") + "</h1>" +
      "<p class=\"memo\">Promemoria interdipartimentale · Ufficio per l’Uso Improprio della Magia</p><p>Qualcuno al Ministero ha deciso che non dovevi vederla. Ricordi come sei arrivata qui? Nemmeno noi. Puoi provare a ripararla, o tornare a casa con la Metropolvere.</p>" +
      '<div class="acts"><button class="btn on" data-floo>' + ico("fire", 16) + 'Metropolvere: torna al castello</button><button class="btn" data-cast="reparo">' + WAND.replace(/width="24" height="24"/, 'width="16" height="16"') + "Reparo</button></div></div></section>";
    return { html: html, after: function (root) {
      q("[data-floo]", root).addEventListener("click", function () { floo("#"); });
    } };
  }

  /* ---------- router ---------- */
  var curView = null, curNav = "", first = true, pt = { x: innerWidth / 2, y: innerHeight / 2 };
  d.addEventListener("pointerdown", function (e) { pt = { x: e.clientX, y: e.clientY }; }, true);
  function render() {
    var h = decodeURIComponent(location.hash.slice(1)), parts = h.split("/"), v = parts[0];
    if (/^s-/.test(v)) { location.hash = SID[v] ? "#" + SID[v] : ""; return; }
    var home = q("#home"), other = q("#other");
    if (v === "soglia") { v = ""; gate(true); }
    if (v === "" || v === "pensatoio") {
      if (!HOME_BUILT) buildHome();
      other.hidden = true; other.innerHTML = ""; home.hidden = false;
      d.body.className = "v-home";
      curView = "home"; curNav = ""; navOn("");
      scrollTo(0, 0);
      if (LQ) LQ.start();
      return;
    }
    if (LQ) LQ.stop();
    var r;
    if (MEM[v]) r = { html: MEM[v].html(), after: MEM[v].live };
    else if (v === "luogo") r = vLuogo(parts[1]);
    else if (v === "giocata") r = vGiocata();
    else if (v === "scheda") r = vScheda(parts[1] || me());
    else if (v === "schedario") r = vSchedario();
    else if (v === "compendio") r = vCompendio(parts[1]);
    else if (v === "smistamento") r = vSort();
    else if (v === "volume") r = vVolume(parts[1]);
    else { r = vPerso(); v = "perso"; }
    home.hidden = true;
    other.hidden = false;
    other.innerHTML = memBar(v) + r.html + memMore(v);
    d.body.className = "v-" + v + " v-mem";
    curView = v; curNav = v;
    navOn(v === "coppa" ? "ritratti" : v);
    scrollTo(0, 0);
    if (r.after) r.after(other);
  }
  function go() {
    var v = decodeURIComponent(location.hash.slice(1)).split("/")[0], toHome = v === "" || v === "pensatoio";
    if (first || !MOTION || !q("#home")) { render(); first = false; return; }
    if (DIVED) { DIVED = false; render(); afterDive(); return; }
    if (/^s-/.test(v)) { render(); return; }
    if (curView === "home" && !toHome) { if (!POUR) { POUR = true; if (LQ) LQ.impulse(1); diveFx(function () { render(); afterDive(); }); } return; }
    if (curView !== "home" && toHome) {
      var o = q("#other"), dv = q("#dive");
      dv.style.setProperty("--ox", innerWidth / 2 + "px"); dv.style.setProperty("--oy", innerHeight * .62 + "px");
      o.classList.add("sink"); dv.className = "dive on";
      setTimeout(function () {
        o.classList.remove("sink"); render();
        var hm = q("#home"); hm.classList.remove("rise"); void hm.offsetWidth; hm.classList.add("rise");
        dv.className = "dive off"; if (LQ) LQ.impulse(.7);
        setTimeout(function () { hm.classList.remove("rise"); }, 1300);
      }, 650);
      return;
    }
    var x = q("#inkx");
    x.style.setProperty("--ix", pt.x + "px");
    x.style.setProperty("--iy", pt.y + "px");
    x.className = "inkx in";
    setTimeout(function () { render(); x.className = "inkx out"; var o = q("#other"); o.classList.remove("emerge"); void o.offsetWidth; o.classList.add("emerge"); setTimeout(function () { o.classList.remove("emerge"); }, 1300); }, 430);
  }
  function floo(hash) {
    var f = q("#floo");
    f.classList.remove("go"); void f.offsetWidth; f.classList.add("go");
    setTimeout(function () { first = true; location.hash = hash; if (hash === "#" || hash === "") { first = true; render(); } }, 520);
  }

  /* ---------- la bacchetta: gli incantesimi ---------- */
  var SP = {}, LIST = [
    ["lumos", "Lumos", function (a, e) { setEd("lumos", e); return "La pagina si accende: edizione del mattino."; }],
    ["nox", "Nox", function (a, e) { setEd("nox", e); return "Buio. Si legge a lume di candela."; }],
    ["lumos maxima", "Lumos Maxima", function () { var f = d.createElement("div"); f.className = "flash"; d.body.appendChild(f); setTimeout(function () { f.remove(); }, 1500); return "Una luce bianca, accecante. Qualcuno, nel dormitorio, impreca."; }],
    ["accio", "Accio", accio],
    ["revelio", "Revelio", function () { H.classList.add("revelio"); return "L’inchiostro invisibile affiora: " + qa(".rev").length + " note scritte a mano, sparse per il castello."; }],
    ["expecto patronum", "Expecto Patronum", function (a) { return patronus(a); }],
    ["wingardium leviosa", "Wingardium Leviosa", function () { H.classList.add("levi"); setTimeout(function () { H.classList.remove("levi"); }, 7000); return "Leviò-sa, non levio-sà. Tutto galleggia per un po’."; }],
    ["obliviate", "Obliviate", function () { var o = d.createElement("div"); o.className = "oblix"; d.body.appendChild(o); setTimeout(function () { o.classList.add("out"); }, 2600); setTimeout(function () { o.remove(); toast("…dove eravamo? Ah, già."); }, 3500); return ""; }],
    ["incendio", "Incendio", function () { var h = q("#hearth"); if (h) { h.classList.add("roar"); setTimeout(function () { h.classList.remove("roar"); }, 4000); } burn(); return "Fuoco! Il camino ruggisce."; }],
    ["aguamenti", "Aguamenti", function () { var r = d.createElement("div"); r.className = "rainx"; d.body.appendChild(r); C.fx(r, "rain", { density: 1.3 }); setTimeout(function () { r.remove(); }, 5200); var b = q(".burnx"); if (b) b.remove(); return "Piove. Dentro casa. Gazza non sarà contento."; }],
    ["alohomora", "Alohomora", function () { return unlockBook(); }],
    ["silencio", "Silencio", function () { H.classList.add("silenzio"); setTimeout(function () { H.classList.remove("silenzio"); }, 8000); return "Il camino tace. Per otto secondi, nessuno parla."; }],
    ["finite incantatem", "Finite Incantatem", function () { finite(); return "Tutto torna com’era. Più o meno."; }],
    ["reparo", "Reparo", function () { qa(".oblix").forEach(function (x) { x.remove(); }); var gz = q("#gzLead"); if (gz && gz.classList.contains("skeeter")) q("#quillBtn").click(); if (curView === "perso") { setTimeout(function () { floo("#"); }, 900); return "Alcune pagine non si riparano. Ti riportiamo al castello."; } return "Riparato. Anche quello che non sapevi fosse rotto."; }],
    ["periculum", "Periculum", function () { for (var i = 0; i < 3; i++) setTimeout(function () { sparks(innerWidth / 2 + (Math.random() - .5) * 300, innerHeight - 40, 26, "#ff5a3c", true); }, i * 260); return "Razzi rossi: lo staff è stato avvisato. (Non è vero.)"; }],
    ["orchideous", "Orchideous", function () { petals(pt.x, pt.y); return "Fiori, ovunque. Neville sarebbe fiero di te. Fra qualche anno."; }],
    ["prior incantato", "Prior Incantato", function () { var h = (store("hist") || []).slice(-4, -1).reverse(); return h.length ? "Gli ultimi incantesimi della tua bacchetta: <b>" + h.join("</b>, <b>") + "</b>." : "La bacchetta non ricorda niente. È nuova, o sei stata brava."; }],
    ["riddikulus", "Riddikulus", function () { var m = q("#moll"); if (m) { m.classList.add("rid"); return "Ahah! Il Molliccio si ritira, offeso."; } return "Non c’è nessun Molliccio, qui. O forse sì: nell’armadio della scheda."; }]
  ];
  LIST.forEach(function (s) { SP[s[0]] = s; });
  SP["finite"] = SP["finite incantatem"];
  var UNF = ["avada kedavra", "crucio", "imperio", "morsmordre", "sectumsempra"];
  function known() { return store("known") || []; }
  function spCount() { var n = q("#spN"); if (n) n.textContent = known().length + "/" + LIST.length; }
  function finite() {
    H.classList.remove("revelio", "levi", "obli", "silenzio");
    qa(".rainx,.burnx,.howl,.oblix").forEach(function (x) { x.remove(); });
  }
  function burn() {
    var b = d.createElement("div");
    b.className = "burnx";
    b.innerHTML = new Array(16).join("<i></i>");
    d.body.appendChild(b);
    setTimeout(function () { b.remove(); }, 3200);
  }
  function unlockBook(silent) {
    var b = q(".drw.lock");
    if (UNLOCKED && !silent) return "È già aperto. Un Indicibile ti sta guardando.";
    UNLOCKED = true;
    if (b) { b.classList.remove("lock"); b.classList.add("unl"); if (SHELF.open && !silent) SHELF.open("lock"); }
    if (silent) return "";
    if (curView !== "libreria") return "Da qualche parte, nel ricordo IX, un lucchetto si apre.";
    return "Clic. Il cassetto dell’Ufficio Misteri si apre. Fai piano.";
  }
  function accio(arg) {
    var a = fold(arg);
    var T2 = [[/mapp|map|pergamen|rete|metropolvere|linee/, "#mappa"], [/gazzett|giornal|profet|prima pagina/, "#gazzetta"], [/gufo|gufi|posta|lettera|gufiera/, "#gufiera"], [/copp|clessidr|punti/, "#coppa"], [/ritratt|quadr|galler/, "#ritratti"], [/cappell|smist/, "#smistamento"], [/librer|libri|archivi|cassett|misteri/, "#libreria"], [/compend|manual|incantesim|pozion|bestiar/, "#compendio"], [/schedari|registr/, "#schedario"], [/scheda|me stess|bacchett/, "#scheda/" + me()], [/giocat|scena|post/, "#giocata"], [/pensatoi|bacile|casa|home|ricord/, "#"], [/castell|finestr|hogwarts/, "#castello"], [/soglia|mattoni|muro|cabina|telefon/, "#soglia"]];
    for (var i = 0; i < T2.length; i++) if (T2[i][0].test(a)) {
      var h = T2[i][1];
      setTimeout(function () { if (location.hash !== h && !(h === "#" && !location.hash)) location.hash = h; }, 500);
      return "Qualcosa vola verso di te: " + esc(arg) + ".";
    }
    if (!a) return "Accio… cosa? Prova «Accio mappa», «Accio Gazzetta», «Accio Coppa».";
    return "Accio " + esc(arg) + "? Niente si muove. Forse non esiste, o è sotto un incantesimo Anti-Appello.";
  }
  function sparks(x, y, n, col, up) {
    for (var i = 0; i < n; i++) {
      var s = d.createElement("i");
      s.className = "spk";
      s.style.cssText = "left:" + x + "px;top:" + y + "px;--c:" + col;
      d.body.appendChild(s);
      var a = up ? -Math.PI / 2 + (Math.random() - .5) * .9 : Math.random() * 6.283, dd = up ? 200 + Math.random() * 300 : 30 + Math.random() * 90;
      s.animate([{ transform: "translate(0,0) scale(1)", opacity: 1 }, { transform: "translate(" + Math.cos(a) * dd + "px," + (Math.sin(a) * dd + (up ? 0 : 30)) + "px) scale(.2)", opacity: 0 }], { duration: 700 + Math.random() * 700, easing: "cubic-bezier(.1,.7,.3,1)", fill: "forwards" }).onfinish = function () { this.effect.target.remove(); };
    }
  }
  function petals(x, y) {
    var cols = ["#f3c4cf", "#f7e3e8", "#e8a9bb", "#f0f0f0", "#d9b3e6"];
    for (var i = 0; i < 26; i++) {
      var p = d.createElement("i");
      p.className = "petal";
      p.style.cssText = "left:" + x + "px;top:" + y + "px;--c:" + rnd(cols);
      d.body.appendChild(p);
      var a = Math.random() * 6.283, dd = 60 + Math.random() * 180;
      p.animate([{ transform: "translate(0,0) rotate(0)", opacity: 1 }, { transform: "translate(" + Math.cos(a) * dd + "px," + (Math.sin(a) * dd * .6 + 160) + "px) rotate(" + (Math.random() * 720) + "deg)", opacity: 0 }], { duration: 1600 + Math.random() * 1200, easing: "cubic-bezier(.2,.6,.4,1)", fill: "forwards" }).onfinish = function () { this.effect.target.remove(); };
    }
  }
  function howler(w) {
    var h = d.createElement("div");
    h.className = "howl";
    h.innerHTML = "<small>Ufficio per l’Uso Improprio della Magia</small><h3>Ammonimento!</h3><p>Abbiamo rilevato una Maledizione Senza Perdono («" + esc(w) + "») in questo forum. Nel 1986 queste cose portano ad Azkaban, signorina " + esc(pg(me()).n.split(" ")[1] || "") + ". Questa Strillettera si autodistruggerà.</p>";
    d.body.appendChild(h);
    setTimeout(function () { h.classList.add("burn"); }, 3600);
    setTimeout(function () { h.remove(); }, 5300);
  }
  /* il Patronus: l'animale disegnato in particelle d'argento */
  var OWLPATH = "M55 34C40 18 18 14 2 22c14 2 26 8 34 16zM55 34c15-16 37-20 53-12-14 2-26 8-34 16zM44 41a11 15 0 1 0 22 0a11 15 0 1 0-22 0zM45.5 26a9.5 9.5 0 1 0 19 0a9.5 9.5 0 1 0-19 0z";
  function patronus(who) {
    var id = who && P.PGS[who] ? who : me(), c = pg(id), em = c.patr[1];
    var cv = q("#patro"), ctx = cv.getContext("2d"), W = cv.width = innerWidth, Hh = cv.height = innerHeight;
    var off = d.createElement("canvas"), S = 260;
    off.width = off.height = S;
    var o = off.getContext("2d"), pts = [];
    if (em) {
      o.font = "210px 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif";
      o.textAlign = "center"; o.textBaseline = "middle";
      o.fillText(em, S / 2, S / 2 + 10);
      var data = o.getImageData(0, 0, S, S).data;
      for (var y = 0; y < S; y += 3) for (var x = 0; x < S; x += 3) if (data[(y * S + x) * 4 + 3] > 60) pts.push([x - S / 2, y - S / 2]);
      if (pts.length < 150) {
        pts = [];
        o.clearRect(0, 0, S, S);
        o.save(); o.translate(20, 40); o.scale(2, 2); o.fill(new Path2D(OWLPATH)); o.restore();
        data = o.getImageData(0, 0, S, S).data;
        for (y = 0; y < S; y += 3) for (x = 0; x < S; x += 3) if (data[(y * S + x) * 4 + 3] > 60) pts.push([x - S / 2, y - S / 2]);
      }
    }
    var mist = !em, N = mist ? 420 : Math.min(1400, pts.length), parts = [], sx = innerWidth / 2, sy = innerHeight - 80;
    for (var i = 0; i < N; i++) {
      var tp = mist ? [(Math.random() - .5) * 240, (Math.random() - .5) * 120] : pts[Math.floor(i * pts.length / N)];
      parts.push({ x: sx + (Math.random() - .5) * 30, y: sy + (Math.random() - .5) * 30, tx: tp[0], ty: tp[1], s: .6 + Math.random() * 1.6, ph: Math.random() * 6.28, dl: Math.random() * .25 });
    }
    var t0 = performance.now(), dur = 5600;
    function frame(now) {
      var t = (now - t0) / dur;
      ctx.clearRect(0, 0, W, Hh);
      ctx.globalCompositeOperation = "lighter";
      var form = Math.min(1, Math.max(0, (t - .02) / .26)), travel = Math.max(0, (t - .22) / .78);
      var cx = W * .16 + (W * .72) * (travel * travel * (3 - 2 * travel)), cy = Hh * .46 + Math.sin(travel * 9) * 24 - travel * 40;
      var fade = t > .82 ? Math.max(0, 1 - (t - .82) / .18) : 1;
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i], f = Math.min(1, Math.max(0, (form - p.dl) / (1 - p.dl)));
        var e = f * f * (3 - 2 * f);
        var gx = cx + p.tx + Math.sin(now / 400 + p.ph) * (mist ? 14 : 1.4), gy = cy + p.ty + Math.cos(now / 500 + p.ph) * (mist ? 10 : 1.4);
        p.x += (((1 - e) * p.x + e * gx) - p.x) * .5 + (e < 1 ? (gx - p.x) * .05 : 0);
        p.y += (((1 - e) * p.y + e * gy) - p.y) * .5 + (e < 1 ? (gy - p.y) * .05 : 0);
        var a = (mist ? .22 : .5) * fade * (.6 + .4 * Math.sin(now / 200 + p.ph));
        ctx.fillStyle = "rgba(205,228,255," + a.toFixed(3) + ")";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, 6.283); ctx.fill();
        if (i % 9 === 0 && travel > 0) { ctx.fillStyle = "rgba(190,215,255," + (a * .35).toFixed(3) + ")"; ctx.beginPath(); ctx.arc(p.x - 14 - Math.random() * 40, p.y + (Math.random() - .5) * 8, p.s * .7, 0, 6.283); ctx.fill(); }
      }
      var g = ctx.createRadialGradient(cx, cy, 10, cx, cy, 220);
      g.addColorStop(0, "rgba(180,210,255," + (.16 * fade * form) + ")"); g.addColorStop(1, "rgba(180,210,255,0)");
      ctx.fillStyle = g; ctx.fillRect(cx - 220, cy - 220, 440, 440);
      ctx.globalCompositeOperation = "source-over";
      if (t < 1) requestAnimationFrame(frame); else ctx.clearRect(0, 0, W, Hh);
    }
    requestAnimationFrame(frame);
    return mist ? "Solo una nebbia d’argento. " + esc(c.n.split(" ")[0]) + " ha bisogno di un ricordo più felice." : "Un Patronus d’argento: " + esc(c.patr[0].toLowerCase()) + ". Il freddo, per un momento, se ne va.";
  }
  function lev(a, b) {
    var m = [], i, j;
    for (i = 0; i <= b.length; i++) m[i] = [i];
    for (j = 0; j <= a.length; j++) m[0][j] = j;
    for (i = 1; i <= b.length; i++) for (j = 1; j <= a.length; j++) m[i][j] = Math.min(m[i - 1][j - 1] + (b.charAt(i - 1) === a.charAt(j - 1) ? 0 : 1), m[i][j - 1] + 1, m[i - 1][j] + 1);
    return m[b.length][a.length];
  }
  function cast(raw, arg2) {
    var w = fold(raw);
    if (!w) return;
    if (/giuro solennemente/.test(w)) { showWords("Giuro solennemente…"); var away = curView !== "mappa"; if (away) location.hash = "#mappa"; setTimeout(function () { if (MAP.open) { var m = q("#s-mappa"); if (m) scrollToId("s-mappa"); setTimeout(MAP.open, 500); } }, away ? 2100 : 60); closeSpell(); return; }
    if (/fatto il misfatto/.test(w)) { showWords("Fatto il misfatto."); if (MAP.close) MAP.close(); closeSpell(); return; }
    var hit = null, arg = "";
    Object.keys(SP).sort(function (a, b) { return b.length - a.length; }).some(function (k) {
      if (w === k || w.indexOf(k + " ") === 0) { hit = SP[k]; arg = raw.trim().slice(k.length).trim(); return true; }
      return false;
    });
    if (!hit && UNF.some(function (u) { return w.indexOf(u) === 0; })) { showWords(raw, "#ff6a4a"); howler(raw.trim()); closeSpell(); return; }
    if (!hit) {
      var best = null, bd = 9;
      LIST.forEach(function (s) { var dd = lev(w.split(" ").slice(0, s[0].split(" ").length).join(" "), s[0]); if (dd < bd) { bd = dd; best = s; } });
      toast(bd <= 2 ? "La bacchetta sfrigola. Forse intendevi <b>" + best[1] + "</b>? È leviò-sa, non levio-sà." : "Scintille, un po’ di fumo, niente di più. «" + esc(raw) + "» non è un incantesimo che il castello conosce.");
      var sb = q("#spell").getBoundingClientRect();
      sparks(sb.left + 40, sb.top + 30, 10, "#858585");
      return;
    }
    showWords(hit[1] + (arg && hit[0] === "accio" ? " " + arg : ""));
    var kn = known();
    if (kn.indexOf(hit[0]) < 0) { kn.push(hit[0]); store("known", kn); spCount(); setTimeout(function () { toast("Nuovo incantesimo scoperto: <b>" + hit[1] + "</b> · " + kn.length + " di " + LIST.length + "."); }, 1200); }
    var hist = store("hist") || []; hist.push(hit[1]); store("hist", hist.slice(-12));
    var r = hit[2](hit[0] === "expecto patronum" ? arg2 : arg, { clientX: pt.x, clientY: pt.y });
    if (r) setTimeout(function () { toast(r); }, 500);
    var sb2 = q("#spell").getBoundingClientRect();
    if (q("#spell").classList.contains("open")) sparks(sb2.left + 40, sb2.top + 34, 18, "#ebebeb");
    renderSpList();
    closeSpell();
  }
  function showWords(t, col) {
    var c = d.createElement("div");
    c.className = "cast";
    c.textContent = t;
    if (col) c.style.textShadow = "0 0 18px " + col + ",0 0 60px " + col;
    d.body.appendChild(c);
    setTimeout(function () { c.remove(); }, 2300);
  }
  var HINTS = ["Il Compendio conosce più incantesimi di quanti tu ne abbia provati.", "Le pareti hanno inchiostro invisibile. C’è un incantesimo per quello.", "Al Ministero non piacciono le Maledizioni Senza Perdono. Non provarci.", "Accio funziona anche con le sezioni: «Accio mappa».", "C’è un libro in catene, in libreria.", "Per la mappa basta giurare. Solennemente."];
  function renderSpList() {
    var kn = known(), box = q("#spList");
    box.innerHTML = kn.map(function (k) { return '<button type="button" data-k="' + k + '">' + SP[k][1] + "</button>"; }).join("") + (kn.length < LIST.length ? '<span class="unk">' + (LIST.length - kn.length) + " da scoprire</span>" : '<span class="unk">tutti scoperti!</span>');
    q("#spHint").textContent = rnd(HINTS);
  }
  function openSpell() {
    var s = q("#spell");
    renderSpList();
    s.classList.add("open");
    setTimeout(function () { q("#spIn").focus(); }, 80);
  }
  function closeSpell() { var s = q("#spell"); s.classList.remove("open"); q("#spIn").value = ""; q("#spIn").blur(); }
  function spellBar() {
    var s = q("#spell");
    s.innerHTML = '<form class="sp-row" id="spF">' + WAND + '<input id="spIn" autocomplete="off" spellcheck="false" placeholder="Pronuncia un incantesimo…"><kbd>Invio</kbd><button type="button" class="sp-x" id="spX">' + ico("x", 18) + '</button></form><div class="sp-list" id="spList"></div><div class="sp-foot"><span id="spHint"></span><b>tasto / · Esc</b></div>';
    q("#spF").addEventListener("submit", function (e) { e.preventDefault(); cast(q("#spIn").value); });
    q("#spX").addEventListener("click", closeSpell);
    q("#spList").addEventListener("click", function (e) { var b = e.target.closest("button[data-k]"); if (b) { q("#spIn").value = SP[b.getAttribute("data-k")][1] + (b.getAttribute("data-k") === "accio" ? " " : ""); q("#spIn").focus(); if (b.getAttribute("data-k") !== "accio") cast(q("#spIn").value); } });
    q("#spIn").addEventListener("input", function () {
      var v = fold(this.value);
      qa("#spList button", s).forEach(function (b) { b.classList.toggle("hit", !!v && b.getAttribute("data-k").indexOf(v) === 0); });
    });
    d.addEventListener("keydown", function (e) {
      var tg = e.target, typing = tg && (tg.tagName === "INPUT" || tg.tagName === "TEXTAREA" || tg.tagName === "SELECT" || tg.isContentEditable);
      if (e.key === "/" && !typing && q("#gate").hidden) { e.preventDefault(); openSpell(); }
      else if (e.key === "Escape") { closeSpell(); var m = q(".modal"); if (m) m.remove(); }
    });
  }

  /* ---------- avvio ---------- */
  function boot() {
    var e0 = store("ed");
    if (e0) { H.classList.toggle("inc-lumos", e0 === "lumos"); H.classList.toggle("inc-nox", e0 !== "lumos"); }
    UNLOCKED = !!store("unlocked");
    topbar();
    spellBar();
    d.addEventListener("click", function (e) {
      var o = e.target.closest("[data-open-spell]");
      if (o) { e.preventDefault(); openSpell(); return; }
      var c = e.target.closest("[data-cast]");
      if (c) { e.preventDefault(); if (c.getAttribute("data-cast") === "accio") { openSpell(); q("#spIn").value = "Accio "; } else cast(c.getAttribute("data-cast")); return; }
      if (e.target.closest("#wandBtn")) { openSpell(); return; }
      if (e.target.closest("#edBtn")) { setEd(ed() === "lumos" ? "nox" : "lumos", e); return; }
      if (e.target.closest("#owlBtn")) { var here = curView === "gufiera"; location.hash = "#gufiera"; setTimeout(function () { var w = q("#whistle"); if (w) w.click(); }, here ? 60 : 2300); return; }
    });
    window.addEventListener("hashchange", go);
    render();
    first = false;
    gate(false);
  }
  /* l'Alohomora resta aperto */
  var _ub = unlockBook;
  unlockBook = function (s) { var r = _ub(s); store("unlocked", true); return r; };
  SP["alohomora"][2] = function () { return unlockBook(); };
  
  /* =====================================================================
     v11 · IL PENSATOIO SUL FORUM VERO
     Da qui in giu' le funzioni del prototipo vengono sostituite: stessi
     disegni, ma i dati e i link sono quelli di Incantatio.
     ===================================================================== */
  var I = window.INC;
  var BID = d.body.id, F0 = C.fid(), PAG = String(C.param("pag") || "").toLowerCase(), ON_BOARD = BID === "board";
  var MEMK = { "": 1, pensatoio: 1, castello: 1, gazzetta: 1, gufiera: 1, mappa: 1, ritratti: 1, coppa: 1, cappello: 1, libreria: 1, smistamento: 1, perso: 1, soglia: 1 };
  var NOPG = { n: "Qualcuno", nick: "", casa: "", ruolo: "", img: "", leg: [], ab: { FOR: 10, DES: 10, COS: 10, INT: 10, SAG: 10, CAR: 10 }, comp: [], tal: [], bac: ["—", "—", "—", "—"], patr: ["—", ""], moll: ["—", ""], bors: [0, 0, 0], inv: [], liv: 1 };
  ACTIVE = P.ACT || {};

  function setV(v) {
    d.body.className = d.body.className.replace(/(^|\s)v-[a-z]+/g, " ").replace(/\s+/g, " ").trim();
    d.body.classList.add("v-" + (v || "home"));
    if (v && v !== "home") d.body.classList.add("v-mem");
  }
  function realHref(h) {
    var p = String(h || "").replace(/^#/, "").split("/"), v = p[0];
    if (v === "" || v === "pensatoio") return "/";
    if (v === "luogo" || v === "volume") return p[1] ? "/?f=" + p[1] : "/";
    if (v === "scheda") return p[1] ? "/?t=" + p[1] : "/?f=" + C.S.schedario;
    if (v === "schedario") return "/?f=" + C.S.schedario;
    if (v === "compendio") return "/?pag=" + (p[1] || "compendio");
    if (v === "giocata") { var sc = P.lastScene(); return sc && sc[2] ? "/?t=" + sc[2] + "&view=getlastpost" : "/?f=" + C.TREE.hogwarts[0][0]; }
    return (ON_BOARD ? "" : "/") + "#" + p.join("/");
  }
  function fixLinks(root) {
    if (!root) return;
    qa('a[href^="#"]', root).forEach(function (a) {
      var h = a.getAttribute("href"), v = h.slice(1).split("/")[0];
      if (h === "#") { if (!ON_BOARD) a.setAttribute("href", "/"); return; }
      if (/^(s-|ds-|post\d)/.test(v)) return;
      if (ON_BOARD && MEMK[v]) return;
      a.setAttribute("href", realHref(h));
    });
  }
  function goto(h) {
    var v = String(h).replace(/^#/, "").split("/")[0];
    if (ON_BOARD && MEMK[v]) { location.hash = h; return; }
    location.href = realHref(h);
  }

  /* i volti: se manca il ritratto, l'iniziale */
  function pg(id) { return P.PGS[id] || (id && !/^\d+$/.test(id) ? Object.assign({}, NOPG, { n: String(id) }) : NOPG); }
  function me() { return P.ME && P.PGS[P.ME] ? P.ME : ""; }
  function F(id, w, h) { return P.F(id, w, h); }
  function face(id, cls) {
    var p = pg(id), u = F(p.img, 120, 120);
    return '<span class="face' + (cls ? " " + cls : "") + '" title="' + esc(p.n) + '">' + (u ? '<img src="' + esc(u) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : '<b class="pz-ini">' + esc((p.n || "?").charAt(0)) + "</b>") + "</span>";
  }
  function mv(src, alt, delay) {
    return '<div class="mv' + (src ? "" : " pz-nomv") + '"' + (delay ? ' style="--md:' + delay + 's"' : "") + ">" + (src ? '<img src="' + esc(src) + '" alt="' + esc(alt || "") + '" loading="lazy" decoding="async" referrerpolicy="no-referrer">' : '<b class="pz-ini">' + esc(String(alt || "?").charAt(0)) + "</b>") + "</div>";
  }
  function mvp(id, w, h, delay) { var p = pg(id); return mv(F(p.img, w || 500, h || 640), p.n, delay); }
  function account() {
    var mw = q(".menuwrap"), out = { links: [], msg: null, n: 0, nick: "" };
    if (!mw) return out;
    qa("li", mw).forEach(function (li) {
      var a = li.firstElementChild;
      if (!a || a.tagName !== "A") return;
      if (/(^|\s)user\d+/.test(a.className || "") && !out.nick) {
        out.nick = C.txt(a);
        out.links = qa("ul a", li).map(function (x) { return [C.txt(x), x.getAttribute("href"), x]; }).filter(function (x) { return x[0] && x[1]; });
      }
    });
    var m = q('a[href*="msg.forumfree"], a[href*="act=Msg"]', mw);
    if (m) { out.msg = m.getAttribute("href"); var c = (C.txt(m).match(/\d+/) || [])[0]; out.n = +c || 0; }
    return out;
  }

  /* ---------- la barra del Ministero, con i link veri ---------- */
  function topbar() {
    var m = me() ? pg(me()) : null, A = account(), logged = !!C.myId();
    q("#mb").innerHTML =
      '<a class="mb-brand" href="/">' + CREST + "<div><b>Incantatio</b><small>MCMLXXXVI</small></div></a>" +
      '<nav class="mb-nav">' + [["/", "Il Pensatoio", ""], [ON_BOARD ? "#gazzetta" : "/#gazzetta", "La Gazzetta", "gazzetta"], [ON_BOARD ? "#mappa" : "/#mappa", "La Mappa", "mappa"], [realHref("#giocata"), "La Giocata", "giocata"], ["/?f=" + C.S.schedario, "Lo Schedario", "schedario"], ["/?pag=compendio", "Il Compendio", "compendio"], [ON_BOARD ? "#smistamento" : "/#smistamento", "Il Cappello", "smistamento"]].map(function (x) {
        return '<a href="' + x[0] + '" data-nav="' + x[2] + '">' + x[1] + "</a>";
      }).join("") + "</nav>" +
      '<div class="mb-r"><div class="mb-date">' + C.moonSvg(MO.frac, 20) + "<div><small>" + esc(T.day) + " · Highlands</small>" + T.n + " " + T.m + " " + T.y + "</div></div>" +
      (logged ? '<a class="mb-ic" id="owlBtn" href="' + esc(A.msg || "#") + '" title="La posta">' + ico("owl", 20) + (A.n ? "<i>" + A.n + "</i>" : "") + "</a>" : "") +
      '<button class="mb-ic" id="findBtn" title="Cerca nell’archivio">' + ico("search", 18) + "</button>" +
      '<button class="mb-pill mb-wand" id="wandBtn" title="Impugna la bacchetta (tasto /)">' + WAND + '<span>Bacchetta</span> <b id="spN"></b></button>' +
      '<button class="mb-pill" id="edBtn" title="Nox o Lumos"></button>' +
      (logged ? '<button type="button" class="mb-me" id="meBtn" aria-haspopup="true">' + (m ? (F(m.img) ? '<img src="' + esc(F(m.img, 120, 120)) + '" alt="" referrerpolicy="no-referrer">' : '<span class="pz-ini">' + esc(m.n.charAt(0)) + "</span>") + "<div><small>Gioca come</small><b>" + esc(m.n) + "</b></div>" : '<span class="pz-ini">' + esc((A.nick || "?").charAt(0)) + "</span><div><small>Il tuo account</small><b>" + esc(A.nick || "Account") + "</b></div>") + "</button>" +
        '<div class="pz-acc" id="pzAcc" hidden><small class="lbl">' + esc(A.nick) + "</small>" + (P.MINE.length > 1 ? '<button type="button" data-inc-pick>' + ico("door", 15) + "Cambia personaggio</button>" : "") + (m ? '<a href="/?t=' + m.t + '">' + ico("seal", 15) + "La tua scheda</a>" : "") + '<button type="button" data-pz-nb>' + ico("book", 15) + "Il taccuino</button>" + A.links.map(function (x) { return '<a href="' + esc(x[1]) + '">' + esc(x[0]) + "</a>"; }).join("") + "</div>"
        : '<a class="mb-pill" href="/?act=Login">Accedi</a><a class="mb-pill" href="/?act=Reg">Registrati</a>') + "</div>";
    setEd(ed());
    spCount();
    var cur = ON_BOARD ? curNav : PAGEV;
    navOn(cur === "luogo" || cur === "giocata" ? "giocata" : cur === "scheda" ? "schedario" : cur);
  }
  var PAGEV = "";

  /* ---------- il tema: anche il motore deve saperlo ---------- */
  var _setEd = setEd;
  setEd = function (x, ev) { _setEd(x, ev); try { localStorage.setItem("inc:theme", JSON.stringify(x === "lumos" ? "lumos" : "nox")); } catch (e) {} };

  /* ---------- I. il castello: le finestre accese sono le scene vere ---------- */
  var _castle = castle;
  castle = function () { return _castle().replace(/href="#luogo\/(\d+)"/g, 'href="/?f=$1"').replace(/<b>\d+<\/b> finestre accese/, "<b>" + Object.keys(ACTIVE).length + "</b> finestre accese"); };
  function bulletin() {
    var ks = Object.keys(P.PGS).filter(function (k) { return pg(k).status === "approvata" || pg(k).status === "png"; });
    var on = [], seen = {};
    Object.keys(P.PRS || {}).forEach(function (a) { (P.PRS[a] || []).forEach(function (x) { var k = x.k.indexOf("pg:") === 0 ? x.k.slice(3) : ""; if (k && P.PGS[k] && !seen[k]) { seen[k] = 1; on.push(k); } }); });
    var off = ks.filter(function (k) { return !seen[k]; });
    var wins = on.slice(0, 6).concat(off.slice(0, Math.max(0, 6 - on.length)));
    var st = P.STATS || {};
    return '<section class="bol"><div class="wrap"><div class="sh"><small>Chi c’è al castello</small><h2>Finestre <em>accese</em></h2><p>Chi è in scena in questi giorni. Le finestre spente aspettano il loro turno.</p></div>' +
      '<div class="wins">' + (wins.length ? wins.map(function (k) { var p = pg(k), u = F(p.img, 200, 260); return '<a class="win' + (seen[k] ? "" : " off") + '" href="/?t=' + k + '"><div class="fr">' + (u ? '<img src="' + esc(u) + '" alt="" referrerpolicy="no-referrer">' : '<b class="pz-ini">' + esc(p.n.charAt(0)) + "</b>") + "</div><small>" + esc(p.n) + "</small></a>"; }).join("") : '<p class="pz-empty">Ancora nessuna finestra: consegna la prima scheda.</p>') + "</div>" +
      '<div class="bol-n"><div><b>' + ks.length + "</b><small>personaggi</small></div><div><b>" + esc(st.posts || "—") + "</b><small>messaggi</small></div><div><b>" + Object.keys(ACTIVE).length + "</b><small>scene accese</small></div><div><b>" + esc(st.members || "—") + "</b><small>iscritti</small></div></div></div></section>" +
      '<footer class="foot"><div class="wrap"><b>Incantatio</b>GDR play by forum nella Gran Bretagna magica, 1986 · sistema W.A.N.D.S.<br>Harry Potter è © J.K. Rowling e Warner Bros.: gioco amatoriale senza scopo di lucro. · <a href="#soglia">Rivedi l’ingresso</a> · <a href="#perso">Una pagina che non esiste</a>' +
      '<p class="rev revnote" style="position:relative;display:inline-block;margin:20px 0 0;transform:rotate(-3deg)">grazie per essere arrivata fin qui.</p></div></footer>';
  }
  function boardStats() {
    var out = {}, t = C.txt(q(".statistics, .stats, #stats, .board_stats") || d.createElement("i"));
    var m1 = t.match(/([\d.]+)\s*messaggi/i), m2 = t.match(/([\d.]+)\s*(?:utenti|iscritti|membri)/i);
    if (m1) out.posts = m1[1];
    if (m2) out.members = m2[1];
    var b = q(".inc-bul-n");
    if (b) qa("div", b).forEach(function (x) { var k = C.txt(q("span, small", x) || x), v = C.txt(q("b", x) || x); if (/messagg/i.test(k)) out.posts = v; if (/iscritt/i.test(k)) out.members = v; });
    P.STATS = out;
  }

  /* ---------- II. la gazzetta: la prima pagina scritta nel riquadro homepage ---------- */
  var _gazette = gazette;
  gazette = function () {
    var h = _gazette();
    if (P.GAZ.href) h = h.replace("<h3>" + esc(P.GAZ.head) + "</h3>", '<h3><a href="' + esc(P.GAZ.href) + '">' + esc(P.GAZ.head) + "</a></h3>");
    return h;
  };
  var _gazetteLive = gazetteLive;
  gazetteLive = function (s) {
    _gazetteLive(s);
    if (!P.GAZ.sk.length) { var b = q("#quillBtn", s); if (b) b.addEventListener("click", function (e) { if (!qa(".sk", s).length) { e.stopImmediatePropagation(); toast("La Penna Prendiappunti fruga nell’articolo e non trova niente da distorcere. Per ora."); } }, true); }
    adsLive(s);
  };
  function adsLive(s) {
    var box = q(".gz-box.ads", s);
    if (!box || !C.xThreads) return;
    C.xPool([C.S.platonici, C.S.romantici, C.S.famiglia, C.S.nemici], 2, function (f) { return C.xThreads(f).catch(function () { return []; }); }).then(function (r) {
      var all = [];
      r.forEach(function (l, i) { (l || []).forEach(function (t) { all.push([["Amici cercasi", "Cuori cercasi", "Famiglia cercasi", "Nemici cercasi"][i], t]); }); });
      all.sort(function (a, b) { return (b[1].last || 0) - (a[1].last || 0); });
      if (!all.length) return;
      box.innerHTML = "<h4>Piccoli annunci · Cercasi</h4>" + all.slice(0, 4).map(function (x) { return '<p><b>' + esc(x[0]) + '</b><a href="/?t=' + x[1].t + '">' + esc(x[1].title) + "</a></p>"; }).join("");
    });
  }

  /* ---------- III. gufiera, camino (la tagboard vera), registro ---------- */
  function envHTML(o, cls) {
    return '<div class="env' + (cls ? " " + cls : "") + '"><div class="env-f"><span class="seal">I</span><div><small>' + esc(o.d) + "</small><b>" + esc(o.t) + '</b></div></div><div class="env-x"><p>' + String(o.x || "").replace(/<(?!\/?(b|i|em|strong|br|a)\b)[^>]*>/gi, "") + '</p><a href="' + esc(o.go) + '">Leggi tutto →</a></div></div>';
  }
  function trio() {
    var L2 = P.LATEST.length ? P.LATEST : [];
    return '<section class="plate" id="s-trio" data-rail="III"><div class="wrap"><div class="sh lv"><small>III · Posta, camino, registro</small><h2>Il castello, <em>oggi</em></h2><p>Tre riquadri, come sempre: gli avvisi arrivano col gufo, la chiacchiera passa dal camino, le giocate si segnano sul registro.</p></div><div class="trio">' +
      '<div class="box lv" style="--ld:-.6s"><div class="box-h"><span class="bi">' + ico("owl", 22) + "</span><div><small>Avvisi dello staff</small><h3>Dalla Gufiera</h3></div></div>" +
      '<div class="envs" id="envs">' + (P.OWLS.length ? P.OWLS.map(function (o) { return envHTML(o); }).join("") : '<p class="pz-empty">Nessun gufo, per ora.</p>') + "</div>" +
      '<div class="box-f"><button id="whistle">' + ico("owl", 15) + ' Fischia al gufo</button><a href="/?f=' + C.S.bacheca + '">Tutti gli avvisi</a></div></div>' +
      '<div class="box lv" style="--ld:-1.4s"><div class="box-h"><span class="bi">' + ico("fire", 22) + "</span><div><small>Fuori dal gioco</small><h3>Il Camino</h3></div></div>" +
      '<div class="hearth" id="hearth"><div class="mouth"><i class="fl"></i><i class="fl"></i><i class="fl"></i><i class="fl"></i><i class="fl"></i><i class="log a"></i><i class="log b"></i></div></div>' +
      '<div class="voices pz-tag" id="voices"><p class="pz-empty">Il camino è spento: la tagboard non è attiva.</p></div></div>' +
      '<div class="box lv" style="--ld:-2.1s"><div class="box-h"><span class="bi">' + ico("quill", 22) + "</span><div><small>Il registro del custode</small><h3>Ultime attività</h3></div></div>" +
      '<ul class="led">' + L2.map(function (l) {
        var k = P.byMid(l.mid);
        return '<li><a href="' + esc(l.href) + '">' + face(k) + "<div><b>" + esc(l.t) + "</b><small>" + esc(l.where) + (l.who ? " · " + esc(l.who) : "") + "</small></div><em>" + esc(l.when) + "</em></a></li>";
      }).join("") + "</ul>" +
      '<div class="stats"><div><b>' + Object.keys(P.PGS).length + "</b><small>Schede</small></div><div><b>" + Object.keys(ACTIVE).length + "</b><small>Scene accese</small></div><div><b>" + esc((P.STATS || {}).posts || "—") + "</b><small>Messaggi</small></div></div>" +
      '<div class="box-f"><a href="#giocata">Riprendi la tua scena</a><a href="#schedario">Lo schedario</a></div></div></div></div></section>';
  }
  var _trioLive = trioLive;
  function tagIn(s) {
    var tag = q("#tagObject") || TAGEL, voices = q("#voices", s);
    if (!tag || !voices) return null;
    if (!TAGEL) {
      var box = tag.closest(".tag, .skin_tbl");
      TAGFORM = (box && q("form", box)) || (TAGHOME && q("form", TAGHOME)) || null;
    }
    TAGEL = tag;
    voices.innerHTML = "";
    voices.appendChild(tag);
    if (TAGFORM) {
      TAGFORM.classList.add("fire-in");
      voices.parentNode.appendChild(TAGFORM);
      var ta = q("textarea", TAGFORM), sb = q("[type=submit]", TAGFORM);
      if (ta && ta.closest("table")) { ta.placeholder = ta.placeholder || "Scrivi nel fuoco…"; TAGFORM.appendChild(ta); }
      if (sb && sb.closest("table")) { sb.textContent = "Invia"; TAGFORM.appendChild(sb); }
    }
    setTimeout(function () { tag.scrollTop = tag.scrollHeight; }, 100);
    var hearth = q("#hearth", s);
    if (TAGFORM && hearth && !TAGFORM.pzFloo) {
      TAGFORM.pzFloo = 1;
      TAGFORM.addEventListener("submit", function () { var h = q("#hearth"); if (h) { h.classList.add("floo"); setTimeout(function () { h.classList.remove("floo"); }, 1700); } }, true);
    }
    return tag;
  }
  trioLive = function (s) {
    /* la tagboard di ForumFree entra nel camino, con il suo modulo */
    if (!tagIn(s)) {
      var tries = 0, iv = setInterval(function () {
        if (++tries > 20 || !s.isConnected) return clearInterval(iv);
        if (q("#tagObject")) { clearInterval(iv); tagIn(s); }
      }, 400);
    }
    var fake = d.createElement("form");
    fake.id = "fireIn";
    fake.hidden = true;
    fake.innerHTML = "<input>";
    s.appendChild(fake);
    _trioLive(s);
    fake.remove();
  };
  var TAGHOME = null, TAGEL = null, TAGFORM = null;

  /* ---------- IV. la mappa: le orme sono i personaggi in scena ---------- */
  var _mapHTML = mapHTML;
  mapHTML = function () { return _mapHTML().replace(/href="#luogo\/(\d+)"/g, 'href="/?f=$1"'); };
  var _mapLive = mapLive;
  mapLive = function (s) {
    var names = [];
    Object.keys(P.PRS || {}).forEach(function (a) { (P.PRS[a] || []).forEach(function (x) { if (x.n && names.indexOf(x.n) < 0) names.push(x.n); }); });
    if (names.length) WALKERS = names.slice(0, 6);
    _mapLive(s);
    var card = q("#mapCard", s);
    if (!card) return;
    new MutationObserver(function () {
      if (card.getAttribute("data-pz")) return;
      var h = q("h3", card), sel = q(".at-node.is-sel", s);
      if (!h || !sel) return;
      card.setAttribute("data-pz", "1");
      var a = sel.getAttribute("data-a"), pr = (P.PRS || {})[a] || [], fc = q(".faces", card), pp = q("p", card);
      if (pp) pp.textContent = pr.length ? "Qui adesso:" : "Nessuno in scena, per ora.";
      var html = pr.slice(0, 5).map(function (x) { return face(x.k.indexOf("pg:") === 0 ? x.k.slice(3) : ""); }).join("");
      if (fc) { if (pr.length) fc.innerHTML = html; else fc.remove(); }
      else if (pr.length && pp) pp.insertAdjacentHTML("afterend", '<div class="faces">' + html + "</div>");
      qa('a[href^="#luogo/"]', card).forEach(function (x) { x.setAttribute("href", "/?f=" + x.getAttribute("href").split("/")[1]); });
      card.removeAttribute("data-pz");
    }).observe(card, { childList: true });
    qa(".at-node", s).forEach(function (n) { n.addEventListener("click", function (e) { if (n.classList.contains("is-sel") && !e.target.closest(".at-pin")) { e.stopPropagation(); location.href = "/?f=" + C.TREE[n.getAttribute("data-a")][0][0]; } }, true); });
  };

  /* ---------- V. la coppa: i punti veri, il gioco resta tuo ---------- */
  function cupPts() {
    var base = JSON.stringify(P.CUP), c = store("cup2");
    if (c && c.base === base) return c.pts;
    return JSON.parse(base);
  }
  var _cupLive = cupLive;
  cupLive = function (s) {
    var _store = store;
    store = function (k, v) { if (k === "cup" && v !== undefined) return _store("cup2", { base: JSON.stringify(P.CUP), pts: v }); return _store(k, v); };
    _cupLive(s);
    var n = q(".cup .n", s);
    if (n && P.CUP_NOTE) n.innerHTML = String(P.CUP_NOTE).replace(/<(?!\/?(b|i|em|br)\b)[^>]*>/gi, "") + " Qui, per gioco, puoi provarci anche tu: resta tra te e la tua bacchetta.";
  };
  var _gallery = gallery;
  gallery = function () {
    var A = P.AWARDS.filter(function (a) { return P.PGS[a.pg]; });
    var keep = P.AWARDS; P.AWARDS = A;
    var h = _gallery();
    P.AWARDS = keep;
    if (!A.length) h = h.replace('<div class="dg-wall"></div>', '<div class="dg-wall"><p class="pz-empty">Le cornici aspettano i loro ritratti: lo staff le riempie a fine mese.</p></div>');
    return h;
  };

  /* ---------- VII. l'archivio: i numeri veri delle sezioni ---------- */
  var BSTAT = {};
  function boardBooks() {
    qa(".board li[id^=f]").forEach(function (li) {
      var f = li.id.slice(1), w = q(".zz .where a", li), who = q(".zz .who a", li), when = q(".zz .when", li);
      BSTAT[f] = { tp: C.txt(q(".topics em", li)) || "0", rp: C.txt(q(".replies em", li)) || "0", last: w ? [w.getAttribute("href"), C.txt(w)] : null, who: C.txt(who), when: when ? C.txt(when) : "" };
    });
  }
  var _shelfLive = shelfLive;
  shelfLive = function (s) {
    _shelfLive(s);
    var file = q(".file", s), fix = function () {
      if (file.getAttribute("data-pz")) return;
      var out = q(".drw.out", s), i = out && out.getAttribute("data-i");
      if (!out || i === "lock") return;
      var f = BOOKS[+i][1], b = BSTAT[f] || {};
      file.setAttribute("data-pz", "1");
      var dds = qa("dd", file);
      if (dds[0]) dds[0].textContent = b.tp || "—";
      if (dds[1]) dds[1].textContent = b.rp || "—";
      var ps = qa("p", file), lastP = ps.filter(function (p) { return /Ultimo messaggio/.test(p.textContent); })[0];
      if (lastP) lastP.innerHTML = b.last ? 'Ultimo messaggio: <a href="' + esc(b.last[0]) + '"><i>' + esc(b.last[1]) + "</i></a>" + (b.when ? ", " + esc(b.when.replace(/,.*$/, "")) : "") + (b.who ? ", da " + esc(b.who) : "") + "." : "Pagine ancora bianche: scrivi tu il primo messaggio.";
      fixLinks(file);
      file.removeAttribute("data-pz");
    };
    new MutationObserver(fix).observe(file, { childList: true });
    fix();
  };

  /* ---------- il Pensatoio: l'ampolla V e' l'ultima scena accesa ---------- */
  function vialLive() {
    var sc = P.lastScene(), v = VK.giocata;
    if (sc) { v.t = sc[0]; v.s = "la giocata più recente"; v.w = "chi c’era"; }
    else { v.t = "La Giocata"; v.s = "le scene in corso"; v.w = "chi scrive"; }
    var b = q('.vial[data-go="#giocata"]');
    if (b) { b.setAttribute("aria-label", v.t); var em = q(".v-lab em", b), sm = q(".v-lab small", b); if (em) em.textContent = v.t; if (sm) sm.textContent = v.s; }
  }
  function dive(key) {
    var v = String(key).replace(/^#/, "").split("/")[0];
    if (ON_BOARD && MEMK[v]) { diveFx(function () { DIVED = true; if (location.hash === key) { DIVED = false; render(); afterDive(); } else location.hash = key; }); return; }
    diveFx(function () { sstore("dive", "1"); location.href = realHref(key); });
  }
  var _pensieve = pensieve;
  pensieve = function () {
    vialLive();
    return _pensieve().replace(/<b>\d+<\/b> scene accese/, "<b>" + Object.keys(ACTIVE).length + "</b> scene accese");
  };

  /* ---------- le barre del ricordo ---------- */
  var MEMT = { luogo: ["Un luogo", "chi c’era"], volume: ["Un volume dell’archivio", "un archivista"], scheda: ["Una scheda", "chi l’ha scritta"], perso: ["Un ricordo strappato", "nessuno, pare"], giocata: ["Una giocata", "chi c’era"], pagina: ["Un ricordo qualunque", "qualcuno"] };
  function memBar(v, t2, w2) {
    var x = VK[v], n = x ? x.n : "—", t = t2 || (x ? x.t : (MEMT[v] || MEMT.pagina)[0]), w = w2 || (x ? x.w : (MEMT[v] || MEMT.pagina)[1]);
    return '<div class="mem-bar"><a class="mem-up" href="' + (ON_BOARD ? "#" : "/") + '">' + SWIRL + '<span>Riemergi</span></a><span class="mem-n">Ricordo ' + n + '</span><b>' + esc(t) + '</b><em>ricordo di ' + esc(w) + '</em><span class="mem-d">' + T.n + " " + T.m + " " + T.y + "</span></div>";
  }

  /* ---------- la prima pagina: il router dei ricordi ---------- */
  function render() {
    if (!ON_BOARD) return;
    var h = decodeURIComponent(location.hash.slice(1)), parts = h.split("/"), v = parts[0];
    if (/^s-/.test(v)) { location.hash = SID[v] ? "#" + SID[v] : ""; return; }
    if (!MEMK[v]) { location.href = realHref(h); return; }
    var home = q("#home"), other = q("#other");
    if (v === "soglia") { v = ""; gate(true); }
    if (v === "" || v === "pensatoio") {
      if (!HOME_BUILT) buildHome();
      other.hidden = true; other.innerHTML = ""; home.hidden = false;
      setV("home");
      curView = "home"; curNav = ""; navOn("");
      scrollTo(0, 0);
      if (LQ) LQ.start();
      return;
    }
    if (LQ) LQ.stop();
    var r = MEM[v] ? { html: MEM[v].html(), after: MEM[v].live } : v === "smistamento" ? vSort() : (v = "perso", vPerso());
    home.hidden = true;
    other.hidden = false;
    other.innerHTML = memBar(v) + r.html + memMore(v);
    fixLinks(other);
    setV(v);
    curView = v; curNav = v;
    navOn(v === "coppa" ? "ritratti" : v);
    scrollTo(0, 0);
    if (r.after) r.after(other);
  }
  function floo(hash) {
    var f = q("#floo");
    f.classList.remove("go"); void f.offsetWidth; f.classList.add("go");
    setTimeout(function () { if (!ON_BOARD) { location.href = "/" + (hash && hash !== "#" ? hash : ""); return; } first = true; location.hash = hash; if (hash === "#" || hash === "") { first = true; render(); } }, 520);
  }
  function accio(arg) {
    var a = fold(arg);
    var T2 = [[/mapp|map|pergamen|rete|metropolvere|linee/, "#mappa"], [/gazzett|giornal|profet|prima pagina/, "#gazzetta"], [/gufo|gufi|posta|lettera|gufiera|camino/, "#gufiera"], [/copp|clessidr|punti/, "#coppa"], [/ritratt|quadr|galler/, "#ritratti"], [/cappell|smist/, "#smistamento"], [/librer|libri|archiv|cassett/, "#libreria"], [/castell|hogwarts|finestr/, "#castello"], [/sched|personagg/, "#schedario"], [/compend|manual|incantesim|pozion|bestiar/, "#compendio"], [/giocat|scena|turno/, "#giocata"], [/pensatoio|bacile|casa|home/, "#"]];
    for (var i = 0; i < T2.length; i++) if (T2[i][0].test(a)) {
      var h = T2[i][1];
      setTimeout(function () { goto(h); }, 500);
      return "Qualcosa vola verso di te: " + esc(arg) + ".";
    }
    if (!a) return "Accio… cosa? Prova «Accio mappa», «Accio Gazzetta», «Accio Coppa».";
    setTimeout(function () { C.xFind(arg); }, 600);
    return "Accio " + esc(arg) + "? Lo cerco nell’archivio.";
  }

  /* ---------- Con chi entri? (il selettore vero, vestito come il prototipo) ---------- */
  function who() { var b = d.createElement("button"); b.setAttribute("data-inc-pick", "1"); b.hidden = true; d.body.appendChild(b); b.click(); b.remove(); }

  /* ---------- le pagine del forum come ricordi ---------- */
  function sceneOf(li) {
    var a = q(".bb h3 a", li), href = a ? a.getAttribute("href") || "" : "", t = (href.match(/t=(\d+)/) || [])[1] || (li.className.match(/\bt(\d+)/) || [])[1] || "";
    var when = C.txt(q(".zz .when", li)), wt = C.parseWhen(when);
    var closed = /(^|\s)(closed|lock|locked)(\s|$)/.test(li.className) || !!q('.aa img[src*="lock"], .aa img[alt*="hius"]', li);
    return { t: C.txt(a), id: t, d: C.txt(q(".bb .desc", li)), cast: [], next: "", mine: false, st: closed ? "Chiusa" : "In corso", when: wt ? C.ago(wt) : when, rp: C.txt(q(".yy .replies em", li)) || "0", go: "/?t=" + t + "&view=getlastpost", isNew: /(^|\s)on(\s|$)/.test(li.className), au: C.txt(q(".xx a", li)) };
  }
  function scn2(s) {
    var h = scnHTML(s).replace('class="scn', 'data-t="' + s.id + '" class="scn' + (s.isNew ? " pz-new" : ""));
    return h.replace(/<footer>[\s\S]*<\/footer>/, "<footer><span>" + esc(s.rp) + (s.rp === "1" ? " risposta" : " risposte") + "</span><span>" + (s.cast.length ? s.cast.length + " personaggi" : "aperta da " + esc(s.au)) + "</span></footer>");
  }
  function turnsInto(root) {
    var me0 = C.myId(), keys = {};
    P.MINE.forEach(function (k) { keys["pg:" + k] = 1; });
    if (me0) keys["m:" + me0] = 1;
    C.xByT().then(function (byT) {
      C.xPool(qa(".scn[data-t]", root), 4, function (c) {
        var t = c.getAttribute("data-t");
        return C.xTurn({ t: t }, byT).then(function (tr) {
          if (!tr || !tr.order.length) return;
          var cast = tr.order.map(function (k) { return k.indexOf("pg:") === 0 ? k.slice(3) : P.byMid(k.slice(2)); });
          var mine = !!keys[tr.next] && c.getAttribute("data-st") !== "closed";
          var nk = tr.next && tr.next.indexOf("pg:") === 0 ? tr.next.slice(3) : "";
          var nn = nk && P.PGS[nk] ? P.PGS[nk].n : tr.names[tr.next] || "";
          c.setAttribute("data-mine", mine ? "1" : "0");
          c.classList.toggle("mine", mine);
          var cs = q(".scn-cast", c);
          if (cs) cs.innerHTML = '<span class="faces">' + cast.slice(0, 6).map(function (k, i) { return k ? face(k) : '<span class="face" title="' + esc(tr.names[tr.order[i]] || "") + '"><b class="pz-ini">' + esc((tr.names[tr.order[i]] || "?").charAt(0)) + "</b></span>"; }).join("") + "</span><span>" + (c.getAttribute("data-st") === "closed" ? "Scena chiusa" : tr.order.length < 2 ? "Aspetta un compagno di scena" : mine ? "Tocca a te, come <b>" + esc(nn) + "</b>" : "Tocca a <b>" + esc(nn) + "</b>") + "</span>";
          var ft = q("footer span:last-child", c);
          if (ft) ft.textContent = tr.order.length + (tr.order.length === 1 ? " personaggio" : " personaggi");
        });
      });
    });
  }
  function heroPh(photoId, crumbs, title, line, meta, cls, style) {
    return '<section class="ph' + (cls ? " " + cls : "") + '" id="ph"' + (style ? ' style="' + style + '"' : "") + ">" + mv(P.P(photoId, 1900, 1100), "", 0) + '<div class="ph-veil"></div><div class="ph-in"><div class="wrap"><div class="crumbs">' + crumbs + '</div><h1 class="lv">' + esc(title) + "</h1>" + (line ? '<p class="ph-line">' + esc(line) + "</p>" : "") + (meta ? '<div class="ph-meta">' + meta + "</div>" : "") + "</div></div></section>";
  }
  function crumbsTo(f) {
    var out = ['<a href="/">Incantatio</a>'], p = C.PLACES[f];
    if (p) { var A = C.AREAS[p[0]]; out.push('<a href="/#mappa">' + A.num + " · " + esc(A.n) + "</a>"); if (C.PARENT[f]) out.push('<a href="/?f=' + C.PARENT[f] + '">' + esc(C.NAMES[C.PARENT[f]]) + "</a>"); }
    else if (C.OFF[f]) out.push('<a href="/#libreria">L’archivio</a>');
    return out.join(" · ");
  }
  function subsOf() {
    return qa(".container > ul.board.List li[id^=f], ul.board li.inc-sub").map(function (li) {
      var a = q(".bb h3 a", li), f = li.id ? li.id.slice(1) : ((a && a.getAttribute("href") || "").match(/f=(\d+)/) || [])[1];
      return { f: f, n: C.txt(a), d: C.txt(q(".bb .desc", li)), tp: C.txt(q(".topics em", li)) || "0", href: a ? a.getAttribute("href") : "/?f=" + f };
    }).filter(function (x) { return x.f; });
  }
  function pageLuogo(f) {
    var p = C.PLACES[f], wx = C.wxOf(f), name = C.NAMES[f] || C.txt(q("ul.nav li:last-child a")) || "Un luogo";
    var subs = subsOf();
    var meta = '<span class="chip">' + ico(WXI[wx], 14) + esc(C.WXN[wx]) + " · " + T.n + " " + T.m + " " + T.y + "</span>" + '<span class="here" id="pzHere">Qui adesso <span class="faces"></span></span>' + (C.myId() ? '<button class="btn on" data-inc-pick>' + ico("door", 16) + "Con chi entri?</button>" : "");
    var html = heroPh(p[1], crumbsTo(f), name, p[2], meta) + '<section class="plate" style="padding-top:70px"><div class="wrap">';
    if (subs.length) html += '<div class="sh"><small>Le porte</small><h2>Dentro <em>' + esc(name) + '</em></h2><p>Passa sopra una porta per socchiuderla. Le scritte rosse dicono dove c’è qualcuno.</p></div><div class="doors" style="margin-bottom:110px">' +
      subs.map(function (x, i) { var pp = C.PLACES[x.f] || [0, p[1], x.d]; return '<a class="door lv' + (ACTIVE[x.f] ? " on" : "") + '" href="' + esc(x.href) + '" style="--ld:-' + i * .4 + 's"><div class="arch">' + mv(P.P(pp[1], 500, 700), "", -i * 3) + '<i class="leaf l"></i><i class="leaf r"></i><figcaption><b>' + esc(x.n) + "</b><small>" + esc(pp[2] || x.d) + "</small></figcaption></div><span>" + esc(x.n) + "</span><em>" + (ACTIVE[x.f] ? "c’è qualcuno" : x.tp + (x.tp === "1" ? " scena" : " scene")) + "</em></a>"; }).join("") + "</div>";
    var sc = qa(".forum ol.big_list > li").filter(function (li) { return q(".bb h3 a", li); }).map(sceneOf);
    html += '<div class="sh"><small>Le scene</small><h2>Cosa succede <em>qui</em></h2></div><div class="tabs" id="scnF"><button class="on" data-fl="all">Tutte</button><button data-fl="mine">Tocca a me</button><button data-fl="open">In corso</button><button data-fl="closed">Chiuse</button></div>' +
      '<div class="scns" id="scns">' + (sc.length ? sc.map(scn2).join("") : '<p class="pz-empty">Nessuna scena, qui. Ancora.</p>') + "</div>" + '<div class="pz-ff" id="pzFF"></div></div></section>';
    return { html: html, v: "luogo", t: name, w: "chi c’era", after: function (root) {
      var ph = q("#ph", root);
      C.fx(ph, wx, { density: wx === "snow" ? .9 : 1 });
      C.wand(ph);
      q("#scnF", root).addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        qa("button", this).forEach(function (x) { x.classList.toggle("on", x === b); });
        var fl = b.getAttribute("data-fl");
        qa(".scn", root).forEach(function (c) { c.hidden = !(fl === "all" || (fl === "mine" ? c.getAttribute("data-mine") === "1" : c.getAttribute("data-st") === fl)); });
      });
      turnsInto(root);
      P.presence(C.famOf(f), 6).then(function (l) {
        var h2 = q("#pzHere", root);
        if (!h2) return;
        if (!l.length) { h2.innerHTML = "Nessuno, per ora: entra tu per primo"; return; }
        q(".faces", h2).innerHTML = l.map(function (x) { return face(x.k.indexOf("pg:") === 0 ? x.k.slice(3) : ""); }).join("");
      });
      ffInto(q("#pzFF", root));
    } };
  }
  /* i pulsanti e le pagine di ForumFree entrano nel ricordo */
  function ffInto(host) {
    if (!host) return;
    [q(".navsub.top"), q(".navsub.bottom")].forEach(function (x, i) { if (x) { host.appendChild(x); if (i === 0) x.classList.add("pz-hide"); } });
    var list = q(".forum");
    if (list) { list.classList.add("pz-list"); host.appendChild(list); }
    var tg = d.createElement("button");
    tg.type = "button"; tg.className = "btn pz-listbtn"; tg.innerHTML = ico("list", 15) + "Elenco classico";
    tg.addEventListener("click", function () { var on = d.body.classList.toggle("pz-showlist"); tg.lastChild.textContent = on ? "Torna alle carte" : "Elenco classico"; });
    if (list) host.appendChild(tg);
  }
  function pageVolume(f) {
    var off = C.OFF[f] || ["1504198453319-5ce911bafcde", ""], name = C.NAMES[f] || C.txt(q("ul.nav li:last-child a")) || "Un volume";
    var rows = qa(".forum ol.big_list > li").filter(function (li) { return q(".bb h3 a", li); });
    var subs = subsOf();
    var html = heroPh(off[0], crumbsTo(f), name, off[1], "", "", "height:52vh;min-height:420px") + '<section class="plate" style="padding-top:40px"><div class="wrap">' +
      (subs.length ? '<div class="subs pz-subs">' + subs.map(function (x) { return '<a href="' + esc(x.href) + '">' + esc(x.n) + "<small>" + esc(x.tp) + "</small></a>"; }).join("") + "</div>" : "") +
      '<div class="box" style="min-height:0"><div class="box-h"><span class="bi">' + ico("book", 22) + "</span><div><small>Le discussioni</small><h3>Nel volume</h3></div></div><ul class=\"led\">" +
      (rows.length ? rows.map(function (li) { var s = sceneOf(li), mid = (((q(".xx a", li) || {}).className || "").match(/user(\d+)/) || [])[1]; return '<li' + (s.isNew ? ' class="pz-new"' : "") + '><a href="' + esc(s.go.replace("&view=getlastpost", "")) + '">' + face(P.byMid(mid)) + "<div><b>" + esc(s.t) + "</b><small>aperta da " + esc(s.au) + " · " + esc(s.rp) + (s.rp === "1" ? " risposta" : " risposte") + "</small></div><em>" + esc(s.when) + "</em></a></li>"; }).join("") : '<li class="pz-empty">Pagine ancora bianche.</li>') +
      '</ul></div><div class="pz-ff" id="pzFF"></div></div></section>';
    return { html: html, v: "volume", t: name, w: "un archivista", after: function (root) { C.wand(q("#ph", root)); ffInto(q("#pzFF", root)); } };
  }
  function pageSchedario(f) {
    var status = f === C.S.cimitero ? "cimitero" : f === C.S.png ? "png" : f === C.S.approvate ? "approvata" : "";
    var keep = P.PGS, sel = {};
    Object.keys(keep).forEach(function (k) { var s = keep[k].status; if (status ? s === status : s === "approvata" || s === "png") sel[k] = keep[k]; });
    P.PGS = sel;
    var r = vSchedario();
    P.PGS = keep;
    var tt = { cimitero: "Ritratti che tacciono", png: "Le voci dello staff", approvata: "Con il sigillo" }[status];
    if (tt) r.html = r.html.replace("<small>Lo Schedario</small>", "<small>Lo Schedario · " + esc(C.NAMES[f] || "") + "</small>");
    var subs = subsOf();
    r.html = r.html.replace('<div class="tabs" id="regF">', (subs.length ? '<div class="subs pz-subs" style="justify-content:center;margin:-20px 0 34px">' + subs.map(function (x) { return '<a href="' + esc(x.href) + '">' + esc(x.n) + "<small>" + esc(x.tp) + "</small></a>"; }).join("") + "</div>" : "") + '<div class="tabs" id="regF">');
    r.html = r.html.replace(/<\/div><\/section>$/, '<div class="pz-ff pz-rev" id="pzFF">' + (f === C.S.schedario ? '<div class="sh" style="margin-top:110px"><small>Sul tavolo dello staff</small><h2>Schede <em>in revisione</em></h2><p>Apri una discussione qui con la tua scheda: lo staff la legge, commenta e, quando è pronta, la sposta tra le approvate.</p></div>' : "") + "</div></div></section>");
    var after = r.after;
    return { html: r.html, v: "schedario", after: function (root) {
      after(root);
      ffInto(q("#pzFF", root));
      if (f === C.S.schedario) d.body.classList.add("pz-showlist");
    } };
  }
  var DATA_OK = false;
  function cmpData() {
    var D = window.INC_DATA || {};
    if (!D.incantesimi) return null;
    var sp = (D.incantesimi.items || []).map(function (x) { return [x.n, x.it, x.lv, x.sc, x.ct, x.r, x.ds]; });
    var po = (D.pozioni.items || []).map(function (x) { return [x.n, x.ra, x.lv, x.ds, x.ing]; });
    var pl = (D.erbologia.items || []).map(function (x) { return [x.n, x.la, x.ra, x.ds]; });
    var be = (D.bestiario.items || []).map(function (x) { return [x.n, x.cl, x.ca, x.ds]; });
    var ra = (D.razze.groups || []).map(function (g) { return [g.n, g.k, g.intro, (g.items || []).map(function (i) { return [i.n, i.w, i.ds]; })]; });
    var me2 = { intro: D.mercato.intro, rules: D.mercato.rules || [] };
    SHOP = [];
    (D.mercato.shops || []).forEach(function (s) { (s.items || []).forEach(function (i) { SHOP.push([i[0], s.n + (s.where ? ", " + s.where : ""), i[1]]); }); });
    window.INC_CMP = { sp: sp, po: po, pl: pl, be: be, ra: ra, me: me2 };
    DATA_OK = true;
    return window.INC_CMP;
  }
  function pageCompendio(tab) {
    var t = CTABS.filter(function (x) { return x[0] === tab; })[0] ? tab : "incantesimi";
    var r = vCompendio(t);
    r.html = r.html.replace(/href="#compendio\/([a-z]+)"/g, 'href="/?pag=$1"');
    return { html: r.html, v: "compendio", after: r.after };
  }
  /* la giocata: i post veri nel disegno del prototipo */
  var ROLLRE = /\[roll\]([^|\[]*)\|(\d+)\|([+\-−]?\d+)\|(\d*)\|(ok|ko)\|([^\[]*)\[\/roll\]/i;
  function rollsIn(cell) {
    var w = d.createTreeWalker(cell, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = w.nextNode())) if (ROLLRE.test(n.nodeValue)) list.push(n);
    list.forEach(function (t) {
      var m = t.nodeValue.match(ROLLRE), box = d.createElement("div");
      box.innerHTML = rollHTML({ lab: m[1], d: +m[2], mod: +String(m[3]).replace("−", "-"), dc: +m[4] || 0, ok: m[5] === "ok", note: m[6] });
      var rest = t.nodeValue.split(m[0]);
      t.nodeValue = rest[0];
      t.parentNode.insertBefore(box.firstChild, t.nextSibling);
      if (rest[1]) t.parentNode.insertBefore(d.createTextNode(rest[1]), t.nextSibling.nextSibling);
    });
  }
  function postWho(k, nick) {
    var p = pg(k);
    if (!k || !P.PGS[k]) return '<div class="post-who"><div class="fr">' + mv("", nick || "?") + "</div><b>" + esc(nick || "Fuori dal gioco") + "</b><small>" + (nick ? "fuori dal personaggio" : "") + "</small></div>";
    return '<div class="post-who"><div class="fr">' + mvp(k, 420, 540) + "</div><b>" + esc(p.n) + "</b><small>" + esc(p.ruolo) + "</small>" + (p.casa ? sash(p.casa) : "") + '<br><a class="sl" href="/?t=' + k + '">La scheda →</a></div>';
  }
  function bodyCellOf(li) {
    var c0 = q("tr.center td.right", li);
    if (c0) return c0;
    var tds = qa("table.color td", li);
    if (!tds.length) return q(".color", li);
    var best = tds[0];
    tds.forEach(function (t) { if ((t.textContent || "").length > (best.textContent || "").length || (!best.textContent && t.children.length)) best = t; });
    return best;
  }
  function postsLive(host) {
    var list = qa(".topic li.post");
    list.forEach(function (li, i) {
      if (li.getAttribute("data-pz")) return;
      li.setAttribute("data-pz", "1");
      var cell = bodyCellOf(li);
      if (!cell) return;
      var nick = C.txt(q(".nick a", li)), when = C.txt(q(".when, .date, .post_date", li)) || C.txt(q(".mini_buttons", li)).replace(/\s+/g, " ").slice(0, 40);
      var raw = li.textContent || "", m = raw.match(/\[pg[:=](\d{5,12})\]/i);
      var k = li.getAttribute("data-pg") || (m ? m[1] : "");
      var art = d.createElement("article");
      art.className = "post";
      art.id = "post" + i;
      var acts = d.createElement("span");
      acts.className = "pz-acts";
      qa(".mini_buttons a, .buttons a, .rt a, .post_buttons a", li).forEach(function (a) { if (C.txt(a) || q("img", a)) acts.appendChild(a); });
      art.innerHTML = postWho(k, nick) + '<div class="post-b"><div class="post-m"><span>' + esc(when) + "</span><span>Messaggio " + (i + 1) + (k ? " · [pg:" + k + "]" : nick ? " · " + esc(nick) : "") + '</span></div><div class="post-t"></div></div>';
      q(".post-m", art).appendChild(acts);
      var pt2 = q(".post-t", art);
      var body = d.createElement("div");
      body.className = "pz-body " + (cell.className || "");
      while (cell.firstChild) body.appendChild(cell.firstChild);
      pt2.appendChild(body);
      rollsIn(body);
      li.insertBefore(art, li.firstChild);
      li.classList.add("pz-post");
    });
  }
  function pageGiocata() {
    var f = F0, p = C.PLACES[f] || [0, "1660991001601-6d89b1ec3bf2", ""], title = (function () { var i = d.title.lastIndexOf(" - "); return i > 0 ? d.title.slice(0, i) : d.title; })();
    var desc = C.txt(q(".topic .mback .mdesc, .topic .mback_center .desc, .topic .desc"));
    var crumbs = crumbsTo(f) + ' · <a href="/?f=' + f + '">' + esc(C.NAMES[f] || "Sezione") + "</a>";
    var meta = '<span class="giro" id="giro"><span id="giroT">Si contano i turni…</span></span><a class="btn on" href="#compose" data-reply>' + ico("quill", 16) + "Rispondi</a>";
    var html = heroPh(p[1], crumbs, title, desc || C.NAMES[f] || "", meta, "gh") + '<section><div class="wrap"><div class="posts" id="posts"></div></div></section>';
    return { html: html, v: "giocata", t: title, w: "chi c’era", after: function (root) {
      var ph = q("#ph", root);
      C.fx(ph, C.wxOf(f), { density: 1 });
      C.wand(ph);
      var tp = q(".topic"), posts = q("#posts", root);
      if (tp) posts.appendChild(tp);
      [q(".navsub.top"), q(".navsub.bottom")].forEach(function (x, i) { if (x) { posts.parentNode.appendChild(x); if (!i) x.classList.add("pz-hide"); } });
      postsLive(posts);
      var ol = q(".topic ol.List") || q(".topic");
      if (ol) new MutationObserver(function () { postsLive(posts); }).observe(ol, { childList: true });
      compose(posts.parentNode);
      var t = C.tid();
      C.xByT().then(function (byT) { return C.xTurn({ t: t }, byT); }).then(function (tr) {
        var g = q("#giro", root);
        if (!g) return;
        if (!tr || !tr.order.length) { g.innerHTML = '<span id="giroT">La scena aspetta il primo post.</span>'; return; }
        var keys = {}; P.MINE.forEach(function (k) { keys["pg:" + k] = 1; });
        var nk = tr.next && tr.next.indexOf("pg:") === 0 ? tr.next.slice(3) : "", nn = nk && P.PGS[nk] ? P.PGS[nk].n : tr.names[tr.next] || "";
        g.innerHTML = tr.order.map(function (k, i) { var kk = k.indexOf("pg:") === 0 ? k.slice(3) : ""; return (i ? '<span class="arr">→</span>' : "") + face(kk, k === tr.next ? "now" : ""); }).join("") + '<span id="giroT">' + (keys[tr.next] ? "<b>Tocca a te</b>, come " + esc(nn) : "Tocca a <b>" + esc(nn) + "</b>") + "</span>";
      });
    } };
  }
  function compose(host) {
    var ta = q('form textarea[name="Post"]');
    if (!ta || !host || q("#compose")) return;
    var form = ta.form, cur = me();
    var box = d.createElement("div");
    box.className = "compose";
    box.id = "compose";
    box.innerHTML = postWho(cur, C.txt(q(".menuwrap a[class*=user]"))) + '<div class="cmp-b" id="cmpB"><h4>' + (cur ? "Rispondi come " + esc(pg(cur).n) : "Rispondi") + "</h4>" +
      '<div class="dicep" id="dicep"><label>La prova<select id="dSk">' + SKILLS.map(function (s, i) { return '<option value="' + i + '">' + s[0] + "</option>"; }).join("") + '</select></label><label>Come<span class="tg" id="dAdv"><button type="button" data-a="-1">Svantaggio</button><button type="button" class="on" data-a="0">Normale</button><button type="button" data-a="1">Vantaggio</button></span></label><label>Difficoltà<input id="dDc" type="number" min="5" max="30" value="12"></label><button type="button" class="btn" id="dGo">' + D20.replace("<svg", '<svg width="18" height="18"') + "Tira</button></div>" +
      '<div class="pend" id="pend"></div><div class="cmp-tools"><button class="btn" type="button" id="dTog">' + D20.replace("<svg", '<svg width="18" height="18"') + 'Tira un dado</button><button class="btn" type="button" data-open-spell>' + WAND.replace(/width="24" height="24"/, 'width="18" height="18"') + 'Lancia un incantesimo</button><button class="btn wax" type="button" id="send">' + ico("seal", 16) + "Sigilla e spedisci</button></div></div>";
    host.appendChild(box);
    var b = q("#cmpB", box);
    b.insertBefore(form, q("#dicep", box));
    form.classList.add("pz-form");
    var pend = null, adv = 0;
    q("#dTog", box).addEventListener("click", function () { q("#dicep", box).classList.toggle("open"); });
    q("#dAdv", box).addEventListener("click", function (e) { var x = e.target.closest("button"); if (!x) return; adv = +x.getAttribute("data-a"); qa("button", this).forEach(function (y) { y.classList.toggle("on", y === x); }); });
    q("#dGo", box).addEventListener("click", function () {
      var sk = SKILLS[+q("#dSk", box).value], c = pg(me()), dc = +q("#dDc", box).value || 10;
      var a1 = 1 + Math.floor(Math.random() * 20), a2 = 1 + Math.floor(Math.random() * 20), dd = adv > 0 ? Math.max(a1, a2) : adv < 0 ? Math.min(a1, a2) : a1;
      var pr = sk[2] === "*" || (c.comp || []).indexOf(sk[2]) > -1, mod = abMod(c.ab[sk[1]] || 10) + (pr ? prof(c.liv || 1) : 0), ok = dd === 20 || (dd !== 1 && dd + mod >= dc);
      var note = dd === 20 ? "Venti naturale. Il castello trattiene il fiato." : dd === 1 ? "Uno naturale. Qualcosa, da qualche parte, ride." : ok ? rnd(["Riesce, e meglio di quanto sperasse.", "Ce la fa. Per un pelo di Kneazle.", "Riuscito. Nessuno se n’è accorto. Quasi."]) : rnd(["Non questa volta.", "Fallisce, e lo sa.", "Niente. Il freddo vince."]);
      pend = { lab: sk[0] + (adv ? (adv > 0 ? " · con vantaggio" : " · con svantaggio") : ""), d: dd, mod: mod, dc: dc, ok: ok, note: note };
      q("#pend", box).innerHTML = rollHTML(pend, true);
    });
    q("#send", box).addEventListener("click", function () {
      if (!ta.value.replace(/\[pg[:=]\d+\]/i, "").trim()) { toast("La pergamena è vuota. Anche i gufi hanno una dignità."); return; }
      if (pend) ta.value += "\n\n[roll]" + pend.lab + "|" + pend.d + "|" + (pend.mod >= 0 ? "+" : "") + pend.mod + "|" + pend.dc + "|" + (pend.ok ? "ok" : "ko") + "|" + pend.note + "[/roll]";
      b.insertAdjacentHTML("beforeend", '<span class="stamp">I</span>');
      var sub = q('input[type=submit][name=submit], input[type=submit]:not([name=preview]), button[type=submit]', form);
      setTimeout(function () { owlFly(null); if (form.requestSubmit) form.requestSubmit(sub || undefined); else if (sub) sub.click(); else form.submit(); }, 600);
    });
    q("[data-reply]") && q("[data-reply]").addEventListener("click", function (e) { e.preventDefault(); box.scrollIntoView({ behavior: "smooth", block: "center" }); setTimeout(function () { ta.focus(); }, 500); });
  }
  /* la scheda: il fascicolo del prototipo, con i dati scritti nel primo post */
  function pageScheda() {
    var li = q(".topic li.post"), cell = li && bodyCellOf(li);
    if (!cell || !I.d) return null;
    var raw = cell.getAttribute("data-pz-raw") || cell.innerHTML;
    var c = I.d.parseSheet(String(raw).replace(/<span class="edit"[\s\S]*?<\/span>/gi, "").replace(/<img[^>]*\ssrc="([^"]+)"[^>]*>/gi, "$1").replace(/<a [^>]*href="(https?:[^"]+)"[^>]*>[\s\S]*?<\/a>/gi, "$1").replace(/<(b|strong)>([^<]{2,40})<\/\1>/gi, "[b]$2[/b]").replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|div)>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">"));
    if (!c.nome && !c.casa) return null;
    var t = C.tid();
    c.t = t; c.status = C.SHEETS[F0] || "approvata"; c.player = c.player || C.txt(q(".nick a", li));
    var old = P.PGS[t], nw = P.pg(c);
    if (old) { ["mid", "player"].forEach(function (k) { if (old[k]) nw[k] = old[k]; }); if (old.img && !/\.\.\./.test(old.img)) nw.img = old.img; if (old.leg && old.leg.length) nw.leg = old.leg; }
    P.PGS[t] = nw;
    var r = vScheda(t);
    r.html = r.html.replace("Schede approvate</div>", esc(C.NAMES[F0] || "Schede approvate") + "</div>").replace(/href="#scheda\/([^"]+)"/g, function (m0, k) { return 'href="' + (P.PGS[k] ? "/?t=" + k : "#") + '"'; });
    var after = r.after;
    return { html: r.html, v: "scheda", t: c.nome, w: c.player || "chi l’ha scritta", after: function (root) {
      after(root);
      var h1 = q(".sch-t h1", root);
      if (h1) {
        var fit = function () {
          h1.style.fontSize = "";
          h1.style.overflowWrap = "normal";
          var fs = parseFloat(getComputedStyle(h1).fontSize) || 100;
          while (h1.scrollWidth > h1.clientWidth + 1 && fs > 36) { fs -= 4; h1.style.fontSize = fs + "px"; }
        };
        fit();
        if (d.fonts && d.fonts.ready) d.fonts.ready.then(fit);
      }
      li.classList.add("pz-sheet-post");
      var rest = q(".topic"), host = q(".sch .wrap", root);
      if (rest && host) {
        var tools = d.createElement("div");
        tools.className = "pz-sheet-tools";
        tools.innerHTML = "<small>Il fascicolo originale</small>";
        qa(".mini_buttons a, .buttons a, .rt a", li).forEach(function (a) { tools.appendChild(a); });
        host.appendChild(tools);
        if (qa(".topic li.post").length > 1) { var ps = d.createElement("div"); ps.className = "posts pz-notes"; ps.innerHTML = '<div class="sh" style="margin:90px auto 40px"><small>A margine</small><h2>Le note <em>dello staff</em></h2></div>'; host.appendChild(ps); ps.appendChild(rest); postsLive(ps); }
        else rest.classList.add("pz-hide");
      }
      compose(host);
      [q(".navsub.top"), q(".navsub.bottom")].forEach(function (x) { if (x && host) host.appendChild(x); });
    } };
  }
  function pageThread() {
    var f = F0, off = C.OFF[f] || C.OFF[C.PARENT[f]] || ["1504198453319-5ce911bafcde", ""], title = (function () { var i = d.title.lastIndexOf(" - "); return i > 0 ? d.title.slice(0, i) : d.title; })();
    var crumbs = crumbsTo(f) + ' · <a href="/?f=' + f + '">' + esc(C.NAMES[f] || "Sezione") + "</a>";
    var html = heroPh(off[0], crumbs, title, C.txt(q(".topic .mback .mdesc, .topic .desc")) || off[1] || "", "", "", "height:46vh;min-height:380px") + '<section><div class="wrap"><div class="posts" id="posts"></div></div></section>';
    return { html: html, v: "volume", t: title, w: "un archivista", after: function (root) {
      C.wand(q("#ph", root));
      var tp = q(".topic"), posts = q("#posts", root);
      if (tp) posts.appendChild(tp);
      [q(".navsub.top"), q(".navsub.bottom")].forEach(function (x) { if (x) posts.parentNode.appendChild(x); });
      postsLive(posts);
      compose(posts.parentNode);
    } };
  }
  function page() {
    var r = null, v = "pagina", t = "", w = "";
    var err = q(".errorwrap, .error_box, #error") && !q(".topic, .forum, .board");
    if (err) r = vPerso(), v = "perso";
    else if (BID === "forum") r = F0 === C.S.schedario || C.SHEETS[F0] ? pageSchedario(F0) : C.isGame(F0) ? pageLuogo(F0) : pageVolume(F0);
    else if (BID === "topic") r = (C.SHEETS[F0] && /(^|\s)first(\s|$)/.test(d.body.className) && pageScheda()) || (C.isGame(F0) ? pageGiocata() : pageThread());
    else if (BID === "page" && /^(compendio|incantesimi|pozioni|erbologia|bestiario|razze|mercato)$/.test(PAG)) r = pageCompendio(PAG === "compendio" ? "incantesimi" : PAG);
    if (r && r.v) v = r.v;
    if (r && r.t) t = r.t;
    if (r && r.w) w = r.w;
    PAGEV = v;
    var cont = q(".container") || d.body, main = d.createElement("main");
    main.id = "main";
    main.innerHTML = '<div id="other" class="view">' + memBar(v, t, w) + (r ? r.html : "") + "</div>";
    var anchor = q("#ffHtmlLogoEnd", cont);
    if (anchor && anchor.parentNode === cont) cont.insertBefore(main, anchor.nextSibling); else cont.insertBefore(main, cont.firstChild);
    var more = d.createElement("div");
    more.innerHTML = memMore(v === "pagina" ? "" : v);
    cont.appendChild(more.firstChild);
    fixLinks(main); fixLinks(q(".mem-more"));
    setV(v);
    d.body.classList.add("pz-page", r ? "pz-has-view" : "pz-plain");
    if (r && r.after) r.after(main);
    fixLinks(main);
  }

  /* ---------- i titoli di coda e le alleanze, in fondo a ogni pagina ---------- */
  function partners() {
    if (q(".pz-partners") || d.body.classList.contains("guest")) return;
    var cfg = qa("#inc-partners [data-partner], #inc-partners a");
    var cells = cfg.map(function (a) {
      var img = a.getAttribute("data-img") || "", nm = a.getAttribute("title") || C.txt(a);
      return '<a class="pz-pt" href="' + esc(a.getAttribute("href") || "#") + '" target="_blank" rel="noopener" title="' + esc(nm) + '">' + (img ? '<img src="' + esc(img) + '" alt="' + esc(nm) + '" loading="lazy">' : "<span>" + esc(nm) + "</span>") + "</a>";
    });
    for (var i = cells.length; i < 6; i++) cells.push('<a class="pz-pt pz-pt-empty" href="/?f=' + C.S.alleanze + '"><span>Il tuo banner qui</span></a>');
    var s = d.createElement("section");
    s.className = "pz-partners";
    s.innerHTML = '<div class="wrap"><div class="pz-pt-head"><small>Alleanze · gufi da altri castelli</small><h3>Forum <em>partner</em></h3><a href="/?f=' + C.S.alleanze + '">Richiedi l’affiliazione →</a></div><div class="pz-pt-grid">' + cells.join("") + "</div></div>";
    place(s);
  }
  function credits() {
    if (q(".pz-credits")) return;
    var s = d.createElement("section");
    s.className = "pz-credits";
    s.setAttribute("aria-label", "Crediti");
    s.innerHTML = '<div class="wrap"><div class="pz-cr-word" aria-hidden="true"><svg viewBox="0 0 1600 210" preserveAspectRatio="xMidYMid meet"><defs><linearGradient id="pzcrg" x1="0" x2="1"><stop offset="0" class="c1"/><stop offset=".5" class="c2"/><stop offset="1" class="c1"/></linearGradient></defs><text x="800" y="170" text-anchor="middle" textLength="1540" lengthAdjust="spacingAndGlyphs">INCANTATIO</text></svg><span class="pz-cr-vial">' + vialSvg("vcr", true) + "</span></div>" +
      '<div class="pz-cr-cols"><div><small class="k">Il sito</small><p>Gioco di ruolo play by forum nella Gran Bretagna magica del 1986, cinque anni dopo la caduta di Tu-Sai-Chi. Solo personaggi originali, sistema W.A.N.D.S.</p></div>' +
      '<div><small class="k">Il Manuale</small><a href="/?f=' + C.S.bacheca + '">La Bacheca</a><a href="/?f=' + C.S.manuale + '">Il Manuale</a><a href="/?pag=compendio">Il Compendio</a><a href="/?f=' + C.S.schedario + '">Lo Schedario</a><a href="/?f=' + C.S.cercasi + '">Cercasi</a></div>' +
      '<div><small class="k">I luoghi</small>' + Object.keys(C.TREE).map(function (a) { return '<a href="/?f=' + C.TREE[a][0][0] + '">' + C.AREAS[a].num + " · " + esc(C.AREAS[a].n) + "</a>"; }).join("") + "</div>" +
      '<div><small class="k">Crediti</small><p>Harry Potter è © J.K. Rowling e Warner Bros.: gioco amatoriale, senza scopo di lucro e senza affiliazione ufficiale. Sistema: W.A.N.D.S., adattamento 5e di Murphen44, tradotto e ridotto per il forum. Foto da Unsplash. Caratteri: Cormorant Garamond, Bodoni Moda, Josefin Sans, Poiret One, EB Garamond, Mrs Saint Delafield.</p></div></div>' +
      '<p class="pz-cr-sign"><span>Skin e codice creati da <b>Skylark</b> per <em>Incantatio</em></span><span>' + T.n + " " + T.m + " " + T.y + ' · il Pensatoio</span><a href="' + (ON_BOARD ? "#soglia" : "/#soglia") + '">Rivedi l’ingresso</a></p></div>';
    place(s);
  }
  function place(s) {
    var ff = q("body > .footer") || q(".footer") || q("#footer");
    if (ff) ff.parentNode.insertBefore(s, ff);
    else d.body.appendChild(s);
  }
  function ffaLast() {
    var box = q("#FFA-box");
    if (!box) return;
    var n = box.nextElementSibling;
    while (n && (/^(SCRIPT|STYLE|LINK|NOSCRIPT)$/.test(n.tagName) || getComputedStyle(n).position === "fixed" || n.offsetHeight === 0)) n = n.nextElementSibling;
    if (box.parentNode !== d.body || n) d.body.appendChild(box);
  }


  /* ---------- l'avvio ---------- */
  function shell() {
    var b = d.body;
    if (q("#mb")) return;
    var top = d.createElement("div");
    top.innerHTML = '<div class="grain" aria-hidden="true"></div><div id="gate" class="gate" hidden></div><header class="mb" id="mb"></header>';
    while (top.lastChild) b.insertBefore(top.lastChild, b.firstChild);
    var end = d.createElement("div");
    end.innerHTML = '<div class="spell" id="spell" role="dialog" aria-label="La bacchetta"></div><div class="toast" id="toast" aria-live="polite"></div><div id="pour" aria-hidden="true"></div><div class="dive" id="dive"></div><div class="inkx" id="inkx"></div><div class="floo" id="floo"></div><canvas id="patro" aria-hidden="true"></canvas><div class="lift" id="lift" aria-hidden="true"><i></i><i></i></div>';
    while (end.firstChild) b.appendChild(end.firstChild);
  }
  function refresh() {
    topbar();
    if (ON_BOARD && curView && curView !== "home" && MEM[curView]) render();
  }
  function boot() {
    var e0 = store("ed") || (function () { try { return JSON.parse(localStorage.getItem("inc:theme") || "null"); } catch (e) { return null; } })();
    if (e0) { H.classList.toggle("inc-lumos", e0 === "lumos"); H.classList.toggle("inc-nox", e0 !== "lumos"); }
    UNLOCKED = !!store("unlocked");
    shell();
    P.load().then(function () { refresh(); });
    boardStats();
    if (ON_BOARD) { P.latest(); boardBooks(); }
    ACTIVE = P.ACT || {};
    topbar();
    spellBar();
    d.addEventListener("click", function (e) {
      var o = e.target.closest("[data-open-spell]");
      if (o) { e.preventDefault(); openSpell(); return; }
      var c = e.target.closest("[data-cast]");
      if (c) { e.preventDefault(); if (c.getAttribute("data-cast") === "accio") { openSpell(); q("#spIn").value = "Accio "; } else cast(c.getAttribute("data-cast")); return; }
      if (e.target.closest("#wandBtn")) { openSpell(); return; }
      if (e.target.closest("#findBtn")) { C.xFind(); return; }
      if (e.target.closest("#edBtn")) { setEd(ed() === "lumos" ? "nox" : "lumos", e); return; }
      if (e.target.closest("[data-pz-nb]")) { C.xNotebook(); return; }
      var meb = e.target.closest("#meBtn"), acc = q("#pzAcc");
      if (meb && acc) { acc.hidden = !acc.hidden; return; }
      if (acc && !acc.hidden && !e.target.closest("#pzAcc")) acc.hidden = true;
    });
    I.pzOnPick = function () { P.ME = I.d.current(); topbar(); var h4 = q("#cmpB h4"); if (h4 && me()) h4.textContent = "Rispondi come " + pg(me()).n; };
    if (ON_BOARD) {
      var cont = q(".container") || d.body, main = d.createElement("main");
      main.id = "main";
      main.innerHTML = '<div id="home" class="view"></div><div id="other" class="view" hidden></div>';
      var anchor = q("#ffHtmlLogoEnd", cont);
      if (anchor && anchor.parentNode === cont) cont.insertBefore(main, anchor.nextSibling); else cont.insertBefore(main, cont.firstChild);
      TAGHOME = q("#tagObject") ? q("#tagObject").closest(".skin_tbl, .tag") : null;
      d.body.classList.add("pz-board");
      window.addEventListener("hashchange", go);
      render();
      first = false;
    } else {
      if (window.INC_DATA) cmpData();
      page();
    }
    partners();
    credits();
    ffaLast();
    setTimeout(ffaLast, 1500);
    setTimeout(ffaLast, 4000);
    if (sstore("dive")) {
      try { sessionStorage.removeItem("incp:dive"); } catch (x) {}
      var o = q("#other"), dv = q("#dive");
      if (o && MOTION) { o.classList.add("emerge"); dv.className = "dive off"; setTimeout(function () { o.classList.remove("emerge"); }, 1300); }
    }
    gate(false);
    C.idle(function () {
      P.activity().then(function (a) {
        ACTIVE = a;
        vialLive();
        qa(".pv-alm .lit b, .hero-alm .lit b").forEach(function (b) { b.textContent = Object.keys(a).length; });
        if (ON_BOARD) C.xPool(Object.keys(C.ATLAS), 2, function (k) { return P.presence(C.areaFs(k), 7).then(function (l) { P.PRS[k] = l; }); }).then(function () { if (curView === "castello" || curView === "mappa") render(); });
        qa('.nav a[data-nav="giocata"], .mb-nav a[data-nav="giocata"]').forEach(function (x) { x.setAttribute("href", realHref("#giocata")); });
      });
    });
    if (PAG && /^(compendio|incantesimi|pozioni|erbologia|bestiario|razze|mercato)$/.test(PAG) && !DATA_OK && I.u.needData) I.u.needData().then(function () { cmpData(); var m = q("#main"); if (m) { m.remove(); var mm = q(".mem-more"); if (mm) mm.remove(); page(); } });
  }

  /* =====================================================================
     v2 · il pannello a sinistra (scritto su ForumFree), la soglia nuova,
     i ricordi in ordine, i crediti e i partner che arrivano da ForumFree
     ===================================================================== */
  var BASE = (function () {
    var s = qa("script[src]").map(function (x) { return x.src; }).filter(function (u) { return /\/pensatoio\/pz\.js/.test(u); })[0];
    return s ? s.replace(/pz\.js.*$/, "") : "https://cdn.jsdelivr.net/gh/remonplague/Incantatio@main/pensatoio/";
  })();
  VIALS = [
    { k: "castello", n: "I", t: "Benvenuti a Hogwarts", s: "il castello e le finestre accese", w: "Ottilie Vane" },
    { k: "compendio", n: "II", t: "Il Compendio", s: "il sistema e il manuale", w: "Isolde Varga" },
    { k: "smistamento", n: "III", t: "Il Cappello Parlante", s: "lo smistamento", w: "il Cappello in persona" },
    { k: "schedario", n: "IV", t: "Lo Schedario", s: "streghe e maghi", w: "Silas Crane, prefetto" },
    { k: "gazzetta", n: "V", t: "La Gazzetta", s: "edizione della sera", w: "Aldous Grimsby, direttore" },
    { k: "gufiera", n: "VI", t: "Posta e camino", s: "gufi, chiacchiere, registro", w: "Marigold Featherstone" },
    { k: "mappa", n: "VII", t: "La Mappa del Malandrino", s: "giura, e si apre", w: "quattro amici (presunti)" },
    { k: "ritratti", n: "VIII", t: "Ritratti e Coppa", s: "la galleria e i punti", w: "un ritratto senza nome" },
    { k: "libreria", n: "IX", t: "L’Archivio", s: "fuori dal gioco", w: "un Indicibile" },
    { k: "giocata", n: "X", t: "L’ultima scena", s: "la giocata più recente", w: "chi c’era" }
  ];
  VK = {}; VIALS.forEach(function (x) { VK[x.k] = x; });
  VK.coppa = VK.ritratti; VK.cappello = VK.smistamento;

  function shell() {
    var b = d.body;
    if (q("#gate")) return;
    var top = d.createElement("div");
    top.innerHTML = '<div class="grain" aria-hidden="true"></div><div id="gate" class="gate" hidden></div>';
    while (top.lastChild) b.insertBefore(top.lastChild, b.firstChild);
    var end = d.createElement("div");
    end.innerHTML = '<div class="spell" id="spell" role="dialog" aria-label="La bacchetta"></div><div class="toast" id="toast" aria-live="polite"></div><div id="pour" aria-hidden="true"></div><div class="dive" id="dive"></div><div class="inkx" id="inkx"></div><div class="floo" id="floo"></div><canvas id="patro" aria-hidden="true"></canvas><div class="lift" id="lift" aria-hidden="true"><i></i><i></i></div>';
    while (end.firstChild) b.appendChild(end.firstChild);
  }
  function partners() {}
  function credits() {}
  function ffaLast() {}

  /* il pannello: ForumFree lo disegna, qui si riempiono le parti vive */
  function topbar() {
    var p = q("#pzp");
    if (!p) return;
    var logged = !!C.myId(), m = logged && me() ? pg(me()) : null;
    var dt = q("#pzpDate");
    if (dt) dt.innerHTML = C.moonSvg(MO.frac, 18) + "<span>" + esc(T.day) + " · Highlands<em>" + T.n + " " + T.m + " " + T.y + "</em></span>";
    var box = q("#pzpMe");
    if (box) {
      if (m && m.n && m !== NOPG) {
        var k = (window.PZ_SYS && PZ_SYS.discOf) ? PZ_SYS.discOf(m) : null;
        box.innerHTML = '<a class="pzp-card' + (k ? " d-" + k.k : "") + '" href="' + (m.t ? "/?t=" + m.t : "/?f=" + C.S.schedario) + '"><span class="pzp-pic">' + (k && window.PZ_FX ? PZ_FX(k.k) : "") + (F(m.img) ? '<img src="' + esc(F(m.img, 200, 250)) + '" alt="" referrerpolicy="no-referrer">' : '<span class="pz-ini">' + esc(m.n.charAt(0)) + "</span>") + "</span><span class=\"pzp-who\"><small>Gioca come</small><b>" + esc(m.n) + "</b><em>" + esc(k ? k.n : (m.ruolo || "")) + "</em></span></a>" +
          (P.MINE.length > 1 ? '<button type="button" class="pzp-switch" data-inc-pick>Cambia personaggio</button>' : "");
      } else if (logged) box.innerHTML = '<a class="pzp-card none" href="/?f=' + C.S.schedario + '"><span class="pzp-who"><small>Ancora nessun personaggio</small><b>Consegna una scheda</b></span></a>';
      else box.innerHTML = '<a class="pzp-card none" href="/?act=Login"><span class="pzp-who"><small>Sei un visitatore</small><b>Entra nel castello</b></span></a>';
    }
    setEd(ed());
    spCount();
    var cur = ON_BOARD ? curNav : PAGEV;
    navOn(cur === "scheda" ? "schedario" : cur === "luogo" || cur === "giocata" ? "" : cur);
  }
  function navOn(v) {
    var any = false;
    qa("#pzp .pzp-nav a[data-k]").forEach(function (a) {
      var k = a.getAttribute("data-k"), on = (k === "home" && v === "" && ON_BOARD) || (k === v) || (k === "smistamento" && v === "cappello") || (k === "ritratti" && v === "coppa");
      a.classList.toggle("on", on);
      if (on) any = true;
    });
    if (!any) qa("#pzp .pzp-nav a:not([data-k])").forEach(function (a) {
      var h = a.getAttribute("href") || "", f = (h.match(/[?&]f=(\d+)/) || [])[1];
      a.classList.toggle("on", !!f && (f === C.fid() || f === (I.PARENT && I.PARENT[C.fid()])));
    });
  }
  function spCount() { var n = q("#pzpSpN"); if (n) n.textContent = known().length + "/" + LIST.length; }
  var _setEdV2 = setEd;
  setEd = function (x, ev) { _setEdV2(x, ev); var b = q("#pzpTheme span"); if (b) b.textContent = x === "lumos" ? "Lumos" : "Nox"; };

  var _bootV2 = boot;
  boot = function () {
    if (!sstore("in") && ON_BOARD && !/[#&]?(soglia)$/.test(location.hash)) H.classList.add("pz-gated");
    try { _bootV2(); } finally { window.PZREADY = true; }
    d.addEventListener("click", function (e) {
      if (e.target.closest("#pzpTheme")) { e.preventDefault(); setEd(ed() === "lumos" ? "nox" : "lumos", e); return; }
      if (e.target.closest("#pzpFind") && C.xFind) { e.preventDefault(); C.xFind(); return; }
      var a = e.target.closest("#pzp a[href]");
      if (a && ON_BOARD) {
        var h = a.getAttribute("href");
        if (/^\/#/.test(h)) { e.preventDefault(); var t = h.slice(1) || "#"; if (location.hash === t || (t === "#" && !location.hash)) go(); else location.hash = t; }
        var tg = q("#pzpk"); if (tg) tg.checked = false;
      }
    });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape") { var tg = q("#pzpk"); if (tg && tg.checked) tg.checked = false; } });
  };
  function gate(force) {
    var g = q("#gate");
    if (!force && (sstore("in") || /^msg\./.test(location.hostname))) { g.hidden = true; H.classList.remove("pz-gated"); return; }
    H.classList.add("pz-gated");
    g.hidden = false;
    g.className = "gate tg";
    g.innerHTML = '<div class="tg-rings" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' +
      '<div class="tg-head" aria-hidden="true" style="--tg:url(' + BASE + 'testa.png)"><img class="tg-l" src="' + BASE + 'testa.png" alt="" decoding="async"><i class="tg-sheen"></i><i class="tg-tmp2"></i><i class="tg-tmp"></i></div>' +
      '<svg class="tg-str" aria-hidden="true"><path id="tgS3"/><path id="tgS2"/><path id="tgS1"/><g id="tgVial"></g></svg>' +
      '<div class="tg-t"><small>Ufficio del Preside · Torre Ovest · ' + T.n + " " + T.m + " " + T.y + ', 23:40</small><h1>Estrai un <em>ricordo</em></h1>' +
      '<p id="tgP">Porta la bacchetta alla fronte, tieni premuto e allontanati piano. Il ricordo viene via come un filo d’argento.</p><div class="tg-bar"><i id="tgBar"></i></div><p class="tg-v" id="tgV"></p></div>' +
      '<button class="g-skip" id="gSkip">o premi un tasto qualsiasi</button>';
    var head = q(".tg-head", g), tmp = q(".tg-tmp", head), S = [q("#tgS1", g), q("#tgS2", g), q("#tgS3", g)], bar = q("#tgBar", g), msg = q("#tgP", g), vv = q("#tgV", g), vg = q("#tgVial", g);
    var Tp = { x: 0, y: 0 }, Pp = null, press = false, done = false, coil = 0, raf = 0, auto = null, prog = 0;
    function temple() { var b = tmp.getBoundingClientRect(); Tp = { x: b.left + b.width / 2, y: b.top + b.height / 2 }; }
    function pts(t) {
      var dx = Pp.x - Tp.x, dy = Pp.y - Tp.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, bend = Math.min(90, L * .2), out = [];
      return [0, .9, -.8].map(function (off, k) {
        var dd = "";
        for (var i = 0; i <= 44; i++) {
          var s = i / 44, sn = Math.sin(s * Math.PI), w = Math.sin(s * 9 - t * .006 + k * 1.7) * (6 + k * 3) * sn;
          var x = Tp.x + dx * s + nx * (bend * sn * (k ? .85 : 1) + w + off * 5 * sn), y = Tp.y + dy * s + ny * (bend * sn + w + off * 5 * sn);
          if (coil > 0) {
            var th = s * 5.4 * Math.PI + t * .004 + k, r = 3 + 34 * Math.pow(1 - s, .9) * (1 - coil * .35);
            x = x + (Pp.x + Math.cos(th) * r - x) * coil; y = y + (Pp.y + Math.sin(th) * r * .9 - y) * coil;
          }
          dd += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
        }
        return dd;
      });
    }
    function draw(t) {
      if (g.hidden) return;
      raf = requestAnimationFrame(draw);
      if (!Pp) { S.forEach(function (p) { p.setAttribute("d", ""); }); return; }
      var ds = pts(t); S.forEach(function (p, k) { p.setAttribute("d", ds[k]); });
      if (press && !done) {
        prog = Math.max(0, Math.min(1, (Math.hypot(Pp.x - Tp.x, Pp.y - Tp.y) - 50) / Math.min(360, innerWidth * .3)));
        bar.style.transform = "scaleX(" + prog.toFixed(3) + ")";
        if (prog >= 1) success();
      }
    }
    function success() {
      if (done) return;
      done = true; press = false;
      g.classList.add("got");
      bar.style.transform = "scaleX(1)";
      msg.textContent = "Il filo si stacca. Piano, piano…";
      var t0 = performance.now();
      (function k(now) { coil = Math.min(1, (now - t0) / 800); coil = 1 - Math.pow(1 - coil, 3); if (coil < 1) requestAnimationFrame(k); })(t0);
      setTimeout(function () {
        vg.innerHTML = '<g transform="translate(' + (Pp.x - 30).toFixed(0) + " " + (Pp.y - 112).toFixed(0) + ')"><path class="tg-vl" d="' + VIALP + '"/><path class="tg-vk" d="M23 2h14v15H23z"/></g>';
        vv.innerHTML = "Un ricordo: «Incantatio, 18 dicembre 1986».";
      }, 650);
      setTimeout(function () { g.classList.add("out"); }, 2300);
      setTimeout(function () { H.classList.remove("pz-gated"); }, 2500);
      setTimeout(function () { g.hidden = true; g.innerHTML = ""; cancelAnimationFrame(raf); sstore("in", "1"); if (LQ) LQ.impulse(1); toast("Sei nel Pensatoio. Scegli un’ampolla, versala nel bacile e cadici dentro. Il menu è a sinistra. Premi <b>/</b> per la bacchetta."); }, 3300);
    }
    function autoRun() {
      if (done || auto) return;
      temple(); press = true; Pp = { x: Tp.x, y: Tp.y };
      var tgt = { x: Math.max(Tp.x + 160, innerWidth * .47), y: innerHeight * .8 }, t0 = performance.now();
      g.classList.add("pull");
      auto = function (now) { var k = Math.min(1, (now - t0) / 1500), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; Pp = { x: Tp.x + (tgt.x - Tp.x) * e, y: Tp.y + (tgt.y - Tp.y) * e }; if (k < 1 && !done) requestAnimationFrame(auto); else success(); };
      requestAnimationFrame(auto);
    }
    g.addEventListener("pointerdown", function (e) {
      if (done || auto || e.target.closest("#gSkip")) return;
      temple(); press = true; Pp = { x: e.clientX, y: e.clientY }; g.classList.add("pull");
      try { g.setPointerCapture(e.pointerId); } catch (x) {}
    });
    g.addEventListener("pointermove", function (e) { if (press && !done && !auto) Pp = { x: e.clientX, y: e.clientY }; });
    g.addEventListener("pointerup", function () {
      if (!press || done || auto) return;
      press = false; g.classList.remove("pull");
      var from = Pp, t0 = performance.now();
      msg.textContent = "Piano: i ricordi si strappano. Riprova, tenendo premuto più a lungo.";
      (function back(now) { var k = Math.min(1, (now - t0) / 380); Pp = { x: from.x + (Tp.x - from.x) * k, y: from.y + (Tp.y - from.y) * k }; bar.style.transform = "scaleX(" + (prog * (1 - k)).toFixed(3) + ")"; if (k < 1) requestAnimationFrame(back); else Pp = null; })(t0);
    });
    q("#gSkip", g).addEventListener("click", autoRun);
    var key = function (e) {
      if (g.hidden || done) { d.removeEventListener("keydown", key); return; }
      if (e.key === "Tab" || e.key === "Shift") return;
      e.preventDefault(); autoRun();
    };
    d.addEventListener("keydown", key);
    requestAnimationFrame(draw);
  }


  /* =====================================================================
     v2 · il Compendio: il sistema, le discipline e gli elenchi, con i filtri
     e lo scorrimento interno, tutto in uno schermo
     ===================================================================== */
  CTABS = [["sistema", "Il sistema", "sy"], ["discipline", "Le discipline", "di"], ["incantesimi", "Incantesimi", "sp"], ["pozioni", "Pozioni", "po"], ["erbologia", "Erbologia", "pl"], ["bestiario", "Bestiario", "be"], ["razze", "Retaggi e doni", "ra"], ["mercato", "Mercato", "me"]];
  var GRADO = ["I", "I", "II", "II", "III", "III", "III", "III", "III", "III"];
  function spDisc(n, sc, tg) {
    var f = fold(n + " " + (tg || ""));
    if (/crucio|imperio|avada|sectumsempra|morsmordre|ardemonio|maledett|oscur|inferi|legilimens/.test(f)) return "maledettore";
    if (/alohomora|colloport|cistem|finite|revelio|protego|salvio|cave inimicum|repello|muffliato|homenum|reparo|evanesco|specialis/.test(f)) return "spezzaincantesimi";
    if (/orchideous|herbivicus|lumos solem|herbifors|aguamenti/.test(f)) return "erborista";
    if (/avis|serpensortia|immobulus|oppugno|ferula|brachiabind/.test(f)) return "magizoologo";
    if (/trasfigur/.test(fold(sc))) return "trasfiguratore";
    if (/guarig/.test(fold(sc))) return "pozionista";
    if (/divina/.test(fold(sc))) return "veggente";
    return "incantatore";
  }
  function cmpData() {
    var D = window.INC_DATA || {};
    if (!D.incantesimi) return null;
    var sp = (D.incantesimi.items || []).map(function (x) { return { n: x.n, it: x.it, g: GRADO[Math.min(9, x.lv || 0)], sc: x.sc, dk: spDisc(x.n, x.sc, x.tg), ds: x.ds }; });
    var po = (D.pozioni.items || []).map(function (x) { return { n: x.n, en: x.en, ra: x.ra, g: GRADO[Math.min(9, x.lv || 0)], ty: x.ty, ds: x.ds, ing: x.ing }; });
    var pl = (D.erbologia.items || []).map(function (x) { return { n: x.n, la: x.la, ty: x.ty, pe: x.pe, ra: x.ra, ds: x.ds, uso: x.uso }; });
    var be = (D.bestiario.items || []).map(function (x) { return { n: x.n, en: x.en, cl: x.cl, ca: x.ca, ha: x.ha, ds: x.ds }; });
    var ra = (D.razze.groups || []).map(function (g) { return { n: g.n, k: g.k, intro: g.intro, items: (g.items || []).map(function (i) { return [i.n, i.w, i.ds]; }) }; });
    var me2 = { intro: D.mercato.intro, rules: D.mercato.rules || [], shops: D.mercato.shops || [] };
    window.INC_CMP = { sp: sp, po: po, pl: pl, be: be, ra: ra, me: me2 };
    DATA_OK = true;
    return window.INC_CMP;
  }
  function chipRow(name, opts) {
    return '<div class="cf-row" data-f="' + name + '">' + opts.map(function (o, i) { return '<button type="button" class="cf' + (i ? "" : " on") + '" data-v="' + esc(o[0]) + '"' + (o[2] ? ' style="--dc:' + o[2] + '"' : "") + ">" + o[1] + "</button>"; }).join("") + "</div>";
  }
  function dName(k) { var x = window.PZ_SYS && PZ_SYS.DK[k]; return x ? x.n : k; }
  function dCol(k) { var x = window.PZ_SYS && PZ_SYS.DK[k]; return x ? x.c : "var(--ink)"; }
  function cmpBody(t) {
    var S = window.PZ_SYS, DATA2 = window.INC_CMP || {}, f = "", b = "";
    if (t === "sistema") {
      b = '<div class="cs-attr">' + S.ATTR.map(function (a) {
        return '<div class="cs-a"><small>' + esc(a.s) + "</small><h3>" + esc(a.n) + "</h3>" + a.act.map(function (x) { return "<p><b>" + esc(x[1]) + "</b>" + esc(x[2]) + "</p>"; }).join("") + "</div>";
      }).join("") + "</div>" +
        S.RULES.map(function (r, i) {
          return '<details class="cs-r"' + (i < 2 ? " open" : "") + '><summary><i>' + C.roman(i + 1) + "</i>" + esc(r[0]) + "</summary><p>" + esc(r[1]) + "</p>" + (r[2].length ? '<dl>' + r[2].map(function (x) { return "<dt>" + esc(x[0]) + "</dt><dd>" + esc(x[1]) + "</dd>"; }).join("") + "</dl>" : "") + "</details>";
        }).join("");
      return { f: '<p class="cf-note">Forged in the Dark, riscritto per il 1986: tre attributi, dodici azioni, otto discipline. Le regole servono a raccontare, non a vincere.</p>', b: '<div class="cs-sys">' + b + "</div>" };
    }
    if (t === "discipline") {
      var L = S.DISC.map(function (x, i) {
        return '<button type="button" class="cd-i' + (i ? "" : " on") + '" data-dk="' + x.k + '" style="--dc:' + x.c + ";--dc2:" + x.c2 + '"><span class="cd-em">' + PZ_FX(x.k, true) + "<i>" + C.roman(i + 1) + "</i></span><b>" + esc(x.n) + "</b><small>" + esc(x.s) + "</small></button>";
      }).join("");
      return { f: '<p class="cf-note">Ogni personaggio ha una disciplina: il tipo di mago che è. Studenti e adulti, tutti allo stesso modo.</p>', b: '<div class="cd"><div class="cd-l">' + L + '</div><article class="cd-d" id="cdD">' + discDetail(S.DISC[0]) + "</article></div>" };
    }
    if (t === "incantesimi") {
      f = chipRow("g", [["", "Tutti i gradi"], ["I", "Grado I"], ["II", "Grado II"], ["III", "Grado III"]]) +
        chipRow("dk", [["", "Tutte le discipline"]].concat(S.DISC.map(function (x) { return [x.k, x.n, x.c]; })));
      b = (DATA2.sp || []).map(function (s) {
        var k = fold(s.n), can = !!SP[k];
        return '<div class="ent" data-g="' + s.g + '" data-dk="' + s.dk + '" style="--dc:' + dCol(s.dk) + '">' + (can ? '<button class="try" data-cast="' + esc(k) + '">Prova</button>' : "") + "<h3>" + esc(s.n) + "</h3><h4>" + esc(s.it) + '</h4><div class="chips"><span class="chip g">Grado ' + s.g + '</span><span class="chip d">' + esc(dName(s.dk)) + '</span></div><p>' + esc(s.ds) + "</p></div>";
      }).join("");
    } else if (t === "pozioni") {
      f = chipRow("g", [["", "Tutte"], ["I", "Grado I"], ["II", "Grado II"], ["III", "Grado III"]]);
      b = (DATA2.po || []).map(function (s) { return '<div class="ent" data-g="' + s.g + '" style="--dc:' + dCol("pozionista") + '"><h3>' + esc(s.n) + "</h3><h4>" + esc([s.en, s.ra].filter(Boolean).join(" · ")) + '</h4><div class="chips"><span class="chip g">Grado ' + s.g + "</span>" + (s.ty ? '<span class="chip">' + esc(s.ty) + "</span>" : "") + "</div><p>" + esc(s.ds) + "</p>" + (s.ing ? '<p class="ing">' + ico("cauldron", 13) + esc(s.ing) + "</p>" : "") + "</div>"; }).join("");
    } else if (t === "erbologia") {
      f = chipRow("pe", [["", "Tutte"], ["1", "Innocue"], ["2", "Da maneggiare"], ["3", "Pericolose"], ["4", "Letali"]]);
      b = (DATA2.pl || []).map(function (s) { var pe = Math.max(1, Math.min(4, +s.pe || 1)); return '<div class="ent" data-pe="' + pe + '" style="--dc:' + dCol("erborista") + '"><h3>' + esc(s.n) + "</h3><h4>" + esc(s.la || "") + '</h4><div class="chips"><span class="chip">' + esc(s.ty || "Pianta") + '</span><span class="chip">' + esc(s.ra || "") + '</span><span class="chip dots">' + "●".repeat(pe) + "○".repeat(4 - pe) + "</span></div><p>" + esc(s.ds) + "</p>" + (s.uso ? '<p class="ing">' + esc(s.uso) + "</p>" : "") + "</div>"; }).join("");
    } else if (t === "bestiario") {
      f = chipRow("cl", [["", "Tutte"], ["X", "X · noiose"], ["XX", "XX · innocue"], ["XXX", "XXX · per maghi esperti"], ["XXXX", "XXXX · pericolose"], ["XXXXX", "XXXXX · letali"]]);
      b = (DATA2.be || []).map(function (s) { return '<div class="ent" data-cl="' + esc(s.cl) + '" style="--dc:' + dCol("magizoologo") + '"><h3>' + esc(s.n) + "</h3><h4>" + esc([s.en, s.ca].filter(Boolean).join(" · ")) + '</h4><div class="chips"><span class="chip g">' + esc(s.cl) + "</span></div><p>" + esc(s.ds) + "</p>" + (s.ha ? '<p class="ing">' + esc(s.ha) + "</p>" : "") + "</div>"; }).join("");
    } else if (t === "razze") {
      f = chipRow("grp", [["", "Tutto"]].concat((DATA2.ra || []).map(function (g) { return [g.k, g.k]; })));
      b = (DATA2.ra || []).map(function (g) { return '<div class="ent sub" data-grp="' + esc(g.k) + '"><h4>' + esc(g.k) + "</h4><h3>" + esc(g.n) + "</h3><p>" + esc(g.intro) + '</p><div class="race-g">' + g.items.map(function (x) { return "<div><b>" + esc(x[0]) + "</b><small>" + esc(x[1]) + "</small><p>" + esc(x[2]) + "</p></div>"; }).join("") + "</div></div>"; }).join("");
    } else {
      var me2 = DATA2.me || { intro: "", rules: [], shops: [] };
      f = chipRow("sh", [["", "Tutte le botteghe"]].concat(me2.shops.map(function (s, i) { return [String(i), s.n]; })));
      b = '<div class="ent sub wide"><h4>Le botteghe</h4><h3>Il Mercato del 1986</h3><p>' + esc(me2.intro) + "</p>" + me2.rules.map(function (r) { return '<p class="ing">' + esc(r) + "</p>"; }).join("") + "</div>" +
        me2.shops.map(function (s, i) { return '<div class="ent shop" data-sh="' + i + '"><h3>' + esc(s.n) + "</h3><h4>" + esc(s.where || "") + "</h4><ul>" + (s.items || []).map(function (x) { return "<li><span>" + esc(x[0]) + "</span><b>" + esc(x[1]) + "</b></li>"; }).join("") + "</ul></div>"; }).join("");
    }
    return { f: f, b: '<div class="cmpd-g" id="cmpG">' + b + "</div>" };
  }
  function discDetail(x) {
    return '<header style="--dc:' + x.c + ";--dc2:" + x.c2 + '"><span class="cd-big">' + PZ_FX(x.k) + '<i class="cd-sig">' + C.roman(PZ_SYS.DISC.indexOf(x) + 1) + "</i></span><div><small>Disciplina</small><h3>" + esc(x.n) + "</h3><p class=\"mot\">«" + esc(x.motto) + "»</p></div></header>" +
      "<p>" + esc(x.d) + '</p><div class="cd-g"><div><small>Si comincia con</small><p>' + x.start.map(function (a) { return "<b>" + esc(a) + "</b> 2"; }).join(" · ") + '</p></div><div><small>La dote</small><p><b>' + esc(x.dote[0]) + "</b> " + esc(x.dote[1]) + '</p></div></div><small class="k">Le altre doti, una per avanzamento</small><ul class="cd-ab">' +
      x.abil.map(function (a) { return "<li><b>" + esc(a[0]) + "</b>" + esc(a[1]) + "</li>"; }).join("") + '</ul><p class="cd-xp"><small>Segna esperienza quando</small>' + esc(x.xp) + "</p>";
  }
  function vCompendio(tab) {
    var t = CTABS.filter(function (x) { return x[0] === tab; })[0] || CTABS[0];
    var r = cmpBody(t[0]);
    var html = '<section class="cmpd v2" id="s-cmp"><div class="wrap"><header class="cmpd-h"><div class="cmpd-t"><small>' + (VK.compendio ? VK.compendio.n + " · " : "") + 'Il Manuale</small><h2>Il <em>Compendio</em></h2></div>' +
      '<nav class="tabs" role="tablist">' + CTABS.map(function (x) { return '<button type="button" role="tab" class="ct' + (x === t ? " on" : "") + '" data-tab="' + x[0] + '">' + x[1] + "</button>"; }).join("") + "</nav></header>" +
      '<div class="cmpd-f" id="cmpF">' + r.f + '</div><div class="cmpd-s" id="cmpS">' + r.b + "</div></div></section>";
    return { html: html, after: function (root) { cmpWire(root, t[0]); } };
  }
  function cmpWire(root, cur) {
    var sec = q("#s-cmp", root) || root;
    function apply() {
      var sel = {};
      qa(".cf-row", sec).forEach(function (row) { var on = q(".cf.on", row); sel[row.getAttribute("data-f")] = on ? on.getAttribute("data-v") : ""; });
      var n = 0;
      qa("#cmpG > .ent", sec).forEach(function (e) {
        var ok = Object.keys(sel).every(function (k) { return !sel[k] || e.getAttribute("data-" + k) === sel[k]; });
        e.hidden = !ok;
        if (ok) n++;
      });
      var c = q(".cf-count", sec);
      if (!c && q("#cmpF .cf-row", sec)) { c = d.createElement("span"); c.className = "cf-count"; q("#cmpF", sec).appendChild(c); }
      if (c) c.textContent = n + (n === 1 ? " voce" : " voci");
    }
    function show(t) {
      cur = t;
      var r = cmpBody(t);
      qa(".ct", sec).forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-tab") === t); });
      q("#cmpF", sec).innerHTML = r.f;
      q("#cmpS", sec).innerHTML = r.b;
      q("#cmpS", sec).scrollTop = 0;
      apply();
      try { history.replaceState(null, "", ON_BOARD ? "#compendio/" + t : location.pathname + "?pag=" + (/^(sistema|discipline)$/.test(t) ? "compendio" : t) + (/^(sistema|discipline)$/.test(t) ? "#" + t : "")); } catch (x) {}
    }
    sec.addEventListener("click", function (e) {
      var tb = e.target.closest(".ct[data-tab]");
      if (tb) { show(tb.getAttribute("data-tab")); return; }
      var cf = e.target.closest(".cf");
      if (cf) { qa(".cf", cf.parentNode).forEach(function (x) { x.classList.toggle("on", x === cf); }); apply(); return; }
      var di = e.target.closest(".cd-i[data-dk]");
      if (di) {
        qa(".cd-i", sec).forEach(function (x) { x.classList.toggle("on", x === di); });
        var D = q("#cdD", sec);
        D.classList.remove("in"); void D.offsetWidth;
        D.innerHTML = discDetail(PZ_SYS.DK[di.getAttribute("data-dk")]);
        D.classList.add("in");
      }
    });
    apply();
  }
  function pageCompendio(tab) {
    var h = (location.hash || "").replace("#", "");
    var t = /^(sistema|discipline)$/.test(h) ? h : PAG === "compendio" || PAG === "" ? "sistema" : CTABS.filter(function (x) { return x[0] === tab; })[0] ? tab : "sistema";
    var r = vCompendio(t);
    return { html: r.html, v: "compendio", after: r.after };
  }

  /* i numeri dei ricordi nei titoli seguono l'ordine nuovo */
  Object.keys(MEM).forEach(function (k) {
    var m = MEM[k], h = m.html, key = k === "cappello" ? "smistamento" : k === "coppa" ? "ritratti" : k;
    if (!h || m.v2) return;
    m.v2 = true;
    m.html = function () { var n = VK[key] ? VK[key].n : ""; return h().replace(/(<small>)[IVX]+ · /, "$1" + (n ? n + " · " : "")); };
  });

  /* lo smistamento: sette domande, e sotto ognuna un modo di guardare la magia.
     Corvonero: un'arte, da studiare per se stessa. Tassorosso: un dono, da spartire.
     Serpeverde: un tesoro, da custodire. Grifondoro: un'arma, uno strumento da usare bene. */
  QS = [
    ["Al primo anno trovi, fra due pagine incollate in biblioteca, un incantesimo che nessuno usa da secoli.", [["Lo provo e lo riprovo finché non capisco fin dove arriva. Poi lo cambio un poco, per vedere cosa succede.", "corvonero"], ["La sera stessa lo insegno a tutto il dormitorio.", "tassorosso"], ["Lo ricopio a mano e rimetto il libro dov’era. Se è sopravvissuto così a lungo, c’è un motivo.", "serpeverde"], ["Mi chiedo subito quando potrebbe tornarmi utile. E intanto mi esercito.", "grifondoro"]]],
    ["Un bambino babbano ti vede far galleggiare una mela sopra il tavolo.", [["Le faccio fare ancora un giro, piano. Un po’ di meraviglia non ha mai fatto male a nessuno.", "tassorosso"], ["Obliviate, con tutta la delicatezza possibile. Ci sono cose che devono restare da questa parte.", "serpeverde"], ["Mi guardo intorno: se ha visto me, può aver visto anche qualcosa di peggio.", "grifondoro"], ["Mi chiedo perché la mela sia salita storta. Lui può aspettare un momento.", "corvonero"]]],
    ["Nella Foresta Proibita trovi una creatura ferita che nessun bestiario descrive.", [["Mi siedo e la guardo per ore. Prima o poi dovrò darle un nome.", "corvonero"], ["La curo come posso e la porto da chi sa farlo meglio di me. Non è mia, ma non sarà sola.", "tassorosso"], ["La lascio dov’è e cancello le mie tracce: se la trovano, non la lasceranno più in pace.", "serpeverde"], ["Bacchetta in mano. Qualcosa l’ha ferita, e potrebbe essere ancora qui.", "grifondoro"]]],
    ["Il professore chiede quale materia non dovrebbe mai sparire da Hogwarts.", [["Difesa contro le Arti Oscure. Il resto non conta, se non sai proteggerlo.", "grifondoro"], ["Incantesimi. È la cosa più vicina a un’arte che abbiamo.", "corvonero"], ["Storia della Magia. Chi non sa da dove viene, non sa nemmeno custodirla.", "serpeverde"], ["Erbologia, o Cura delle Creature. Quelle che si fanno con le mani, e insieme.", "tassorosso"]]],
    ["Ti offrono l’unico libro che contiene ogni incantesimo mai scritto. C’è una condizione, scritta in piccolo.", [["Se ne esiste uno solo, meglio che lo tenga io. Qualcuno deve pur tenerlo al sicuro.", "serpeverde"], ["Lo accetto solo se posso farne copie per chi ne ha bisogno.", "tassorosso"], ["Accetto senza leggere la condizione. Qualunque cosa sia, ne varrà la pena.", "corvonero"], ["Lo voglio, se non altro per sapere cosa potrebbero usare contro di noi.", "grifondoro"]]],
    ["Ti si spezza la bacchetta. Che cosa ti manca di più, nei giorni senza?", [["Poter stare davanti a chi mi sta accanto, se succede qualcosa.", "grifondoro"], ["Le piccole cose che facevo per gli altri senza nemmeno pensarci.", "tassorosso"], ["Gli esperimenti lasciati a metà sul quaderno.", "corvonero"], ["Sentirmi parte di qualcosa di molto più vecchio di me.", "serpeverde"]]],
    ["Fra cent’anni, cosa resta di te?", [["Un incantesimo con il mio nome, che nessuno ha ancora capito fino in fondo.", "corvonero"], ["Una casa dove chiunque poteva bussare.", "tassorosso"], ["Un nome, una famiglia, e un segreto custodito come si deve.", "serpeverde"], ["Una battaglia che non abbiamo perso.", "grifondoro"]]]
  ];
  WHIS = { grifondoro: ["Per te la magia è una spada…", "Sai a cosa serve, e la usi…"], tassorosso: ["Un dono, e lo vuoi spartire…", "Non tieni niente per te, vero?"], corvonero: ["Per te è un’arte, non un mezzo…", "Vuoi vedere fin dove arriva…"], serpeverde: ["Un tesoro, da custodire…", "Tu conservi. E proteggi…"] };
  MOTTO = { grifondoro: ["Leone", "La magia è un’arma: nelle mani giuste, difende."], tassorosso: ["Tasso", "La magia è un dono: si moltiplica solo se si divide."], corvonero: ["Aquila", "La magia è un’arte: si studia per se stessa, e non finisce mai."], serpeverde: ["Serpente", "La magia è un tesoro: va custodita, perché duri."] };

  /* =====================================================================
     v2 · ritratti nuovi con l'animazione della disciplina, post di gioco,
     tiri Forged in the Dark, schedario e scheda
     ===================================================================== */
  function discK(k) { var c = P.PGS[k]; return c && window.PZ_SYS ? PZ_SYS.discOf(c) : null; }
  function por(k, w, h, cls, idle) {
    var c = pg(k), dk = discK(k), src = F(c.img, w || 420, h || 525);
    return '<span class="pz-por' + (cls ? " " + cls : "") + (dk ? " d-" + dk.k : "") + '"' + (dk ? ' style="--dc:' + dk.c + ";--dc2:" + dk.c2 + '"' : "") + ">" + (dk ? PZ_FX(dk.k, idle) : "") +
      '<span class="pz-fr">' + (src ? '<img src="' + esc(src) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">' : '<span class="pz-ini">' + esc((c.n || "?").charAt(0)) + "</span>") + "</span></span>";
  }
  function postWho(k, nick) {
    if (!k || !P.PGS[k]) {
      return '<div class="post-who off"><span class="pz-por sm"><span class="pz-fr"><span class="pz-ini">' + esc((nick || "?").charAt(0)) + '</span></span></span><b>' + esc(nick || "Fuori dal gioco") + '</b><small class="ofg">fuori dal personaggio</small></div>';
    }
    var p = pg(k), dk = discK(k);
    return '<div class="post-who">' + por(k, 420, 525) + "<b>" + esc(p.n) + "</b>" + (dk ? '<em class="dsc" style="--dc:' + dk.c + '">' + esc(dk.n) + "</em>" : "") + "<small>" + esc(p.ruolo) + "</small>" + (p.casa ? sash(p.casa) : "") + '<a class="sl" href="/?t=' + k + '">La scheda</a></div>';
  }
  /* i tiri: [roll]azione|dadi|risultati|posizione|effetto|nota[/roll] */
  var ROLL2 = /\[roll\]([^|\[]*)\|(\d+)\|([\d,\s]+)\|([^|\[]*)\|([^|\[]*)\|([^\[]*)\[\/roll\]/i;
  var D6 = function (v, keep) { return '<span class="d6' + (keep ? " keep" : "") + '" data-v="' + v + '"><svg viewBox="0 0 30 30"><rect x="2" y="2" width="26" height="26" rx="6"/>' + ({ 1: [[15, 15]], 2: [[9, 9], [21, 21]], 3: [[8, 8], [15, 15], [22, 22]], 4: [[9, 9], [21, 9], [9, 21], [21, 21]], 5: [[8, 8], [22, 8], [15, 15], [8, 22], [22, 22]], 6: [[9, 7], [21, 7], [9, 15], [21, 15], [9, 23], [21, 23]] }[v] || []).map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.4"/>'; }).join("") + "</svg></span>"; };
  function fitdOut(dice, n) {
    if (!dice.length) return { k: "ko", t: "Fallimento", v: 0 };
    var zero = n === 0, v = zero ? Math.min.apply(null, dice) : Math.max.apply(null, dice), six = dice.filter(function (x) { return x === 6; }).length;
    if (!zero && six >= 2) return { k: "crit", t: "Critico", v: 6, s: "Ce la fa, e ottiene qualcosa in più." };
    if (v === 6) return { k: "ok", t: "Successo pieno", v: 6, s: "Ce la fa, e bene." };
    if (v >= 4) return { k: "mid", t: "Successo parziale", v: v, s: "Ce la fa, ma a un prezzo." };
    return { k: "ko", t: "Fallimento", v: v, s: "Non ce la fa, e le cose peggiorano." };
  }
  function rollHTML(r, pend) {
    if (!r.fitd) {
      var tot = r.d + r.mod;
      return '<div class="roll old ' + (r.ok ? "ok" : "ko") + '"><div class="rl"><small>Tiro di dado · vecchio sistema</small><b>' + esc(r.lab) + "</b>" + (r.note ? "<p>" + esc(r.note) + "</p>" : "") + '</div><div class="res"><b>' + tot + "</b>" + r.d + " " + sg(r.mod) + "</div></div>";
    }
    var o = fitdOut(r.dice, r.n), kept = false;
    var dice = r.dice.map(function (x) { var k2 = !kept && x === o.v; if (k2) kept = true; return D6(x, k2); }).join("");
    return '<div class="roll fitd ' + o.k + (pend ? " pend" : "") + '"><div class="rd">' + dice + '</div><div class="rl"><small>' + esc(r.n ? r.n + (r.n === 1 ? " dado" : " dadi") : "Nessun punto · 2 dadi, il più basso") + (r.pos ? " · " + esc(r.pos) : "") + (r.eff ? " · effetto " + esc(r.eff) : "") + "</small><b>" + esc(r.lab) + "</b>" + (r.note ? "<p>" + esc(r.note) + "</p>" : "") + '</div><div class="res"><b>' + o.t + "</b><em>" + (o.s || "") + "</em></div></div>";
  }
  function rollsIn(cell) {
    var w = d.createTreeWalker(cell, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = w.nextNode())) if (ROLL2.test(n.nodeValue) || ROLLRE.test(n.nodeValue)) list.push(n);
    list.forEach(function (t) {
      var m2 = t.nodeValue.match(ROLL2), m = m2 ? null : t.nodeValue.match(ROLLRE), box = d.createElement("div"), whole;
      if (m2) {
        whole = m2[0];
        box.innerHTML = rollHTML({ fitd: true, lab: m2[1].trim(), n: +m2[2], dice: m2[3].split(",").map(function (x) { return +x; }).filter(function (x) { return x >= 1 && x <= 6; }), pos: m2[4].trim(), eff: m2[5].trim(), note: m2[6].trim() });
      } else {
        whole = m[0];
        box.innerHTML = rollHTML({ lab: m[1], d: +m[2], mod: +String(m[3]).replace("−", "-"), dc: +m[4] || 0, ok: m[5] === "ok", note: m[6] });
      }
      var rest = t.nodeValue.split(whole);
      t.nodeValue = rest[0];
      t.parentNode.insertBefore(box.firstChild, t.nextSibling);
      if (rest[1]) t.parentNode.insertBefore(d.createTextNode(rest[1]), t.nextSibling.nextSibling);
    });
  }
  /* la busta: si scrive, si tira, si sigilla */
  var ALLACT = [];
  if (window.PZ_SYS) PZ_SYS.ATTR.forEach(function (a) { a.act.forEach(function (x) { ALLACT.push([x[0], x[1], a.n]); }); });
  function compose(host) {
    var ta = q('form textarea[name="Post"]');
    if (!ta || !host || q("#compose")) return;
    var form = ta.form, cur = me(), cc = cur ? pg(cur) : null;
    var box = d.createElement("div");
    box.className = "compose v2";
    box.id = "compose";
    var opts = ALLACT.map(function (a) { var v = cc && cc.act ? cc.act[a[0]] || 0 : 0; return '<option value="' + a[0] + '" data-n="' + v + '">' + esc(a[1]) + " · " + v + "</option>"; }).join("");
    box.innerHTML = postWho(cur, C.txt(q(".menuwrap a[class*=user]"))) + '<div class="cmp-b" id="cmpB"><h4>' + (cur ? "Rispondi come " + esc(pg(cur).n) : "Rispondi") + "</h4>" +
      '<div class="dicep v2" id="dicep"><div class="dp-r"><label>Azione<select id="dAct">' + opts + '</select></label><label>Posizione<select id="dPos"><option>controllata</option><option selected>rischiosa</option><option>disperata</option></select></label><label>Effetto<select id="dEff"><option>limitato</option><option selected>standard</option><option>grande</option></select></label></div>' +
      '<div class="dp-r"><span class="dp-tg"><button type="button" data-b="aiuto" title="Un alleato spende 1 stress">+1 aiuto</button><button type="button" data-b="spinta" title="Spendi 2 stress">+1 spinta</button><button type="button" data-b="dote" title="Una dote della disciplina">+1 dote</button></span><b class="dp-n" id="dN">0 dadi</b><input id="dNote" placeholder="Che cosa fa, in una riga (facoltativo)"><button type="button" class="btn on" id="dGo">Tira</button></div></div>' +
      '<div class="pend" id="pend"></div><div class="cmp-tools"><button class="btn" type="button" id="dTog">' + D6(5).replace('class="d6"', 'class="d6 ic"') + 'Tira i dadi</button><button class="btn" type="button" data-open-spell>' + WAND.replace(/width="24" height="24"/, 'width="18" height="18"') + 'Lancia un incantesimo</button><button class="btn on" type="button" id="send">' + ico("seal", 16) + "Sigilla e spedisci</button></div></div>";
    host.appendChild(box);
    var b = q("#cmpB", box);
    b.insertBefore(form, q("#dicep", box));
    form.classList.add("pz-form");
    var pend = null, bon = {};
    function count() {
      var sel = q("#dAct", box), n = +(sel.options[sel.selectedIndex] || {}).getAttribute("data-n") || 0;
      n += Object.keys(bon).filter(function (k) { return bon[k]; }).length;
      q("#dN", box).textContent = n ? n + (n === 1 ? " dado" : " dadi") : "0 punti · 2 dadi, il più basso";
      return n;
    }
    count();
    q("#dAct", box).addEventListener("change", count);
    q("#dTog", box).addEventListener("click", function () { q("#dicep", box).classList.toggle("open"); });
    q(".dp-tg", box).addEventListener("click", function (e) { var x = e.target.closest("button"); if (!x) return; var k = x.getAttribute("data-b"); bon[k] = !bon[k]; x.classList.toggle("on", bon[k]); count(); });
    q("#dGo", box).addEventListener("click", function () {
      var n = count(), k = Math.max(n, 2), dice = [];
      for (var i = 0; i < (n ? n : 2); i++) dice.push(1 + Math.floor(Math.random() * 6));
      var sel = q("#dAct", box), lab = sel.options[sel.selectedIndex].textContent.split(" · ")[0];
      var extra = Object.keys(bon).filter(function (x) { return bon[x]; });
      pend = { fitd: true, lab: lab + (extra.length ? " (" + extra.join(", ") + ")" : ""), n: n, dice: dice, pos: q("#dPos", box).value, eff: q("#dEff", box).value, note: q("#dNote", box).value.trim() };
      q("#pend", box).innerHTML = rollHTML(pend, true);
      qa("#pend .d6", box).forEach(function (el, j) { el.style.animationDelay = (j * .08) + "s"; });
      void k;
    });
    q("#send", box).addEventListener("click", function () {
      if (!ta.value.replace(/\[pg[:=]\d+\]/i, "").trim()) { toast("La pergamena è vuota. Anche i gufi hanno una dignità."); return; }
      if (pend) ta.value += "\n\n[roll]" + pend.lab.replace(/[|\[\]]/g, " ") + "|" + pend.n + "|" + pend.dice.join(",") + "|" + pend.pos + "|" + pend.eff + "|" + pend.note.replace(/[|\[\]]/g, " ") + "[/roll]";
      b.insertAdjacentHTML("beforeend", '<span class="stamp">I</span>');
      var sub = q('input[type=submit][name=submit], input[type=submit]:not([name=preview]), button[type=submit]', form);
      setTimeout(function () { owlFly(null); if (form.requestSubmit) form.requestSubmit(sub || undefined); else if (sub) sub.click(); else form.submit(); }, 600);
    });
    q("[data-reply]") && q("[data-reply]").addEventListener("click", function (e) { e.preventDefault(); box.scrollIntoView({ behavior: "smooth", block: "center" }); setTimeout(function () { ta.focus(); }, 500); });
  }
  /* la scheda: il ritratto nuovo e la parte di sistema */
  var _vSchV2 = vScheda;
  vScheda = function (id) {
    var r = _vSchV2(id), c = P.PGS[id];
    if (!c) return r;
    var dk = discK(id), S = window.PZ_SYS;
    r.html = r.html.replace(/<div class="sch-por h-[a-z]* lv"><div class="fr">[\s\S]*?<\/div><div class="plate2">/, '<div class="sch-por v2 lv">' + por(id, 700, 875, "xl") + '<div class="plate2">');
    var acts = S.ATTR.map(function (a) {
      return '<div class="fa"><h5>' + esc(a.n) + "</h5>" + a.act.map(function (x) { var v = (c.act || {})[x[0]] || 0; return '<button type="button" class="fr2" data-a="' + x[0] + '" data-v="' + v + '" title="' + esc(x[2]) + '"><span>' + esc(x[1]) + '</span><i>' + [0, 1, 2, 3].map(function (j) { return "<u" + (j < v ? ' class="on"' : "") + "></u>"; }).join("") + "</i></button>"; }).join("") + "</div>";
    }).join("");
    var stress = "";
    for (var i = 0; i < 9; i++) stress += "<u" + (i < (c.stress || 0) ? ' class="on"' : "") + "></u>";
    var card = '<div class="card c7 fitd"' + (dk ? ' style="--dc:' + dk.c + ";--dc2:" + dk.c2 + '"' : "") + '><span class="lbl">La disciplina</span>' +
      '<div class="fd-d"><span class="fd-em">' + (dk ? PZ_FX(dk.k) + "<i>" + C.roman(S.DISC.indexOf(dk) + 1) + "</i>" : "<i>?</i>") + "</span><div><b>" + esc(dk ? dk.n : "Da scegliere") + "</b><em>" + esc(dk ? "«" + dk.motto + "»" : "Scrivi «Disciplina:» nella scheda: Incantatore, Trasfiguratore, Pozionista, Erborista, Magizoologo, Veggente, Spezzaincantesimi o Maledettore.") + "</em></div></div>" +
      (dk ? '<p class="fd-dote"><b>' + esc(dk.dote[0]) + "</b>" + esc(dk.dote[1]) + "</p>" : "") + ((c.doti || []).length ? '<div class="fd-chips">' + c.doti.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</div>" : "") +
      '<span class="lbl" style="display:block;margin:18px 0 10px">Le azioni <small>tocca un’azione per tirare</small></span><div class="fd-act" id="abil">' + acts + "</div>" +
      '<div class="fd-tr"><div><small>Stress</small><span class="st">' + stress + '</span></div><div><small>Traumi</small><b>' + esc((c.traumi || []).join(", ") || "Nessuno") + "</b></div><div><small>Ferite</small><b>" + esc((c.ferite || []).join(", ") || "Nessuna") + "</b></div></div></div>";
    r.html = r.html.replace(/<div class="card c7">[\s\S]*?<\/dl><\/div>(?=<div class="card c5">)/, card);
    r.html = r.html.replace(/<span class="lbl" style="display:block;margin:20px 0 10px">Corruzione<\/span><p class="prior">[\s\S]*?<\/p>/, "");
    var after = r.after;
    r.after = function (root) {
      after(root);
      var ab = q("#abil", root);
      if (ab) ab.addEventListener("click", function (e) {
        var x = e.target.closest(".fr2");
        if (!x) return;
        var n = +x.getAttribute("data-v"), dice = [];
        for (var j = 0; j < (n || 2); j++) dice.push(1 + Math.floor(Math.random() * 6));
        var o = fitdOut(dice, n);
        x.classList.remove("rolled"); void x.offsetWidth; x.classList.add("rolled");
        toast("<b>" + esc(C.txt(q("span", x))) + "</b> · " + dice.join(" · ") + " → <b>" + o.t + "</b>", 3200);
      });
    };
    return r;
  };
  /* lo schedario: il registro con i filtri, uno schermo */
  function vSchedario(status, f) {
    var S = window.PZ_SYS, keys = Object.keys(P.PGS).filter(function (k) { var s = P.PGS[k].status; return status ? s === status : !s || s === "approvata" || s === "png"; });
    var cards = keys.map(function (k, i) {
      var c = P.PGS[k], dk = discK(k);
      return '<a class="rg-c" href="' + (ON_BOARD ? "#scheda/" + k : "/?t=" + k) + '" data-h="' + esc(c.casa || "") + '" data-dk="' + (dk ? dk.k : "") + '" style="--i:' + i + (dk ? ";--dc:" + dk.c : "") + '">' + por(k, 420, 525, "", true) + "<b>" + esc(c.n) + "</b>" + (dk ? '<em class="dsc">' + esc(dk.n) + "</em>" : '<em class="dsc none">disciplina da scegliere</em>') + "<small>" + (c.casa ? sash(c.casa) : "") + "<span>" + esc(c.ruolo) + "</span></small></a>";
    }).join("");
    var subs = typeof subsOf === "function" && !ON_BOARD ? subsOf() : [];
    var html = '<section class="reg v2"><div class="wrap"><header class="cmpd-h"><div class="cmpd-t"><small>' + (VK.schedario ? VK.schedario.n + " · " : "") + "Lo Schedario" + (f && C.NAMES[f] && f !== C.S.schedario ? " · " + esc(C.NAMES[f]) : "") + '</small><h2>Il registro <em>dei maghi</em></h2></div>' +
      (subs.length ? '<nav class="rg-subs">' + subs.map(function (x) { return '<a href="' + esc(x.href) + '">' + esc(x.n) + "<small>" + esc(x.tp) + "</small></a>"; }).join("") + "</nav>" : "") + "</header>" +
      '<div class="cmpd-f">' + chipRow("h", [["", "Tutte le Case"], ["grifondoro", "Grifondoro", "#c8303b"], ["tassorosso", "Tassorosso", "#e2b23a"], ["corvonero", "Corvonero", "#3d6ecf"], ["serpeverde", "Serpeverde", "#2e8b57"]]) +
      chipRow("dk", [["", "Tutte le discipline"]].concat(S.DISC.map(function (x) { return [x.k, x.n, x.c]; }))) + "</div>" +
      '<div class="cmpd-s"><div class="rg-g" id="cmpG">' + cards + '<a class="rg-c add" href="' + (ON_BOARD ? "#smistamento" : "/#smistamento") + '"><span class="pz-por"><span class="pz-fr"><span class="pz-ini">+</span></span></span><b>Il tuo personaggio</b><small><span>prima passa dal Cappello, poi consegna la scheda</span></small></a></div></div></div></section>';
    return { html: html, after: function (root) {
      var sec = q(".reg.v2", root) || root;
      sec.addEventListener("click", function (e) {
        var cf = e.target.closest(".cf");
        if (!cf) return;
        qa(".cf", cf.parentNode).forEach(function (x) { x.classList.toggle("on", x === cf); });
        var sel = {};
        qa(".cf-row", sec).forEach(function (row) { var on = q(".cf.on", row); sel[row.getAttribute("data-f")] = on ? on.getAttribute("data-v") : ""; });
        qa(".rg-c[data-h]", sec).forEach(function (c) { c.hidden = !Object.keys(sel).every(function (k) { return !sel[k] || c.getAttribute("data-" + k) === sel[k]; }); });
      });
    } };
  }
  function pageSchedario(f) {
    var status = f === C.S.cimitero ? "cimitero" : f === C.S.png ? "png" : f === C.S.approvate ? "approvata" : "";
    var r = vSchedario(status, f);
    r.html = r.html.replace(/<\/div><\/section>$/, "</div></section>" + (f === C.S.schedario ? '<section class="plate pz-revs"><div class="wrap"><div class="sh"><small>Sul tavolo dello staff</small><h2>Schede <em>in revisione</em></h2><p>Apri una discussione qui con la tua scheda: lo staff la legge, la commenta e, quando è pronta, la sposta tra le approvate.</p></div><div class="pz-ff pz-rev" id="pzFF"></div></div></section>' : '<section class="plate pz-revs"><div class="wrap"><div class="pz-ff pz-rev" id="pzFF"></div></div></section>'));
    var after = r.after;
    return { html: r.html, v: "schedario", after: function (root) {
      after(root);
      if (!Object.keys(P.PGS || {}).length) {
        var n = 0, w = setInterval(function () {
          if (Object.keys(P.PGS || {}).length || ++n > 60) {
            clearInterval(w);
            if (!Object.keys(P.PGS || {}).length) return;
            var nr = vSchedario(status, f), tmp = d.createElement("div"), old = q(".reg.v2", root);
            tmp.innerHTML = nr.html;
            var fresh = q(".reg.v2", tmp);
            if (old && fresh) { old.parentNode.replaceChild(fresh, old); if (nr.after) nr.after(root); }
          }
        }, 200);
      }
      ffInto(q("#pzFF", root));
      if (f === C.S.schedario) d.body.classList.add("pz-showlist");
    } };
  }

  /* =====================================================================
     v2 · gli incantesimi: un motore di particelle su tela, effetti rifatti
     ===================================================================== */
  var FXC = null, FXX = null, FXP = [], FXRAF = 0, FXDPR = 1, FXHOOK = [], SPR = {};
  function fxCanvas() {
    if (FXC) return FXC;
    FXC = d.createElement("canvas");
    FXC.id = "pzfxc";
    FXC.setAttribute("aria-hidden", "true");
    d.body.appendChild(FXC);
    FXX = FXC.getContext("2d");
    var fit = function () { FXDPR = Math.min(2, window.devicePixelRatio || 1); FXC.width = innerWidth * FXDPR; FXC.height = innerHeight * FXDPR; };
    fit();
    addEventListener("resize", fit);
    return FXC;
  }
  function sprite(r, g, b) {
    var k = r + "," + g + "," + b;
    if (SPR[k]) return SPR[k];
    var c = d.createElement("canvas"), s = 64;
    c.width = c.height = s;
    var x = c.getContext("2d"), gr = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    gr.addColorStop(0, "rgba(255,255,255,1)");
    gr.addColorStop(.18, "rgba(" + k + ",.95)");
    gr.addColorStop(.5, "rgba(" + k + ",.35)");
    gr.addColorStop(1, "rgba(" + k + ",0)");
    x.fillStyle = gr;
    x.fillRect(0, 0, s, s);
    SPR[k] = c;
    return c;
  }
  function fxAdd(p) { p.t = 0; FXP.push(p); fxRun(); return p; }
  function fxHook(fn, ms) { FXHOOK.push({ fn: fn, end: performance.now() + ms, t0: performance.now() }); fxRun(); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function ramp(stops, t) {
    for (var i = 0; i < stops.length - 1; i++) if (t <= stops[i + 1][0]) { var a = stops[i], b = stops[i + 1], u = (t - a[0]) / (b[0] - a[0]); return [lerp(a[1], b[1], u) | 0, lerp(a[2], b[2], u) | 0, lerp(a[3], b[3], u) | 0, lerp(a[4], b[4], u)]; }
    var l = stops[stops.length - 1]; return [l[1], l[2], l[3], l[4]];
  }
  var last = 0;
  function fxRun() {
    if (FXRAF) return;
    fxCanvas();
    last = performance.now();
    FXRAF = requestAnimationFrame(fxTick);
  }
  function fxTick(now) {
    var dt = Math.min(.05, (now - last) / 1000);
    last = now;
    var x = FXX, W = FXC.width, Hh = FXC.height;
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.clearRect(0, 0, W, Hh);
    x.setTransform(FXDPR, 0, 0, FXDPR, 0, 0);
    FXHOOK = FXHOOK.filter(function (h) { var k = (now - h.t0) / (h.end - h.t0); if (k >= 1) return false; h.fn(x, k, dt, now); return true; });
    for (var i = FXP.length - 1; i >= 0; i--) {
      var p = FXP[i];
      p.t += dt;
      if (p.t >= p.life) { FXP.splice(i, 1); continue; }
      var k = p.t / p.life;
      if (p.upd) p.upd(p, dt, k, now);
      p.vx += (p.ax || 0) * dt; p.vy += (p.ay || 0) * dt;
      if (p.drag) { p.vx *= Math.pow(p.drag, dt * 60); p.vy *= Math.pow(p.drag, dt * 60); }
      p.x += p.vx * dt; p.y += p.vy * dt;
      var col = p.ramp ? ramp(p.ramp, k) : p.col, a = (p.alpha == null ? 1 : p.alpha) * (col[3] == null ? 1 : col[3]) * (p.fade === false ? 1 : k < .1 ? k / .1 : 1 - Math.max(0, (k - .55) / .45));
      if (a <= .002) continue;
      var sz = p.size * (p.grow ? lerp(1, p.grow, k) : 1);
      x.globalAlpha = Math.max(0, Math.min(1, a));
      x.globalCompositeOperation = p.blend || "lighter";
      if (p.draw) p.draw(x, p, sz, col, k);
      else x.drawImage(sprite(col[0], col[1], col[2]), p.x - sz / 2, p.y - sz / 2, sz, sz);
    }
    x.globalAlpha = 1;
    x.globalCompositeOperation = "source-over";
    if (FXP.length || FXHOOK.length) FXRAF = requestAnimationFrame(fxTick);
    else { FXRAF = 0; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, Hh); }
  }
  function rr(a, b) { return a + Math.random() * (b - a); }
  function shake(px, ms) { var m = q("#main") || d.body; m.animate([{ transform: "translate(0,0)" }, { transform: "translate(" + px + "px," + (-px / 2) + "px)" }, { transform: "translate(" + (-px) + "px," + (px / 3) + "px)" }, { transform: "translate(" + (px / 2) + "px," + px / 2 + "px)" }, { transform: "translate(0,0)" }], { duration: ms || 420, easing: "ease-out" }); }
  function here() { return { x: (typeof pt !== "undefined" && pt && pt.x) ? pt.x : innerWidth / 2, y: (typeof pt !== "undefined" && pt && pt.y) ? pt.y : innerHeight / 2 }; }
  var FIRE = [[0, 255, 250, 225, .95], [.12, 255, 214, 120, .9], [.32, 255, 140, 40, .8], [.55, 230, 70, 22, .6], [.75, 120, 34, 18, .3], [1, 40, 30, 28, 0]];
  function fxFire(sec) {
    var W = innerWidth, Hh = innerHeight, T = (sec || 3.4) * 1000, t0 = performance.now();
    fxHook(function (x, k, dt, now) {
      var inten = k < .12 ? k / .12 : k > .7 ? 1 - (k - .7) / .3 : 1;
      var n = Math.round(W / 9 * inten * dt * 60 / 6);
      for (var i = 0; i < n; i++) {
        var bx = Math.random() * W, edge = Math.pow(Math.abs(bx / W - .5) * 2, 2);
        fxAdd({ x: bx, y: Hh + 20, vx: rr(-18, 18), vy: -rr(160, 330) * (1 - edge * .35), size: rr(46, 96) * (1 - edge * .3), grow: .18, life: rr(.55, 1.15), ramp: FIRE, seed: Math.random() * 6.28,
          upd: function (p, dt2, kk, nw) { p.vx += Math.sin(p.y * .018 + nw * .004 + p.seed) * 140 * dt2; } });
      }
      if (Math.random() < .5 * inten) fxAdd({ x: Math.random() * W, y: Hh - rr(0, 60), vx: rr(-30, 30), vy: -rr(80, 200), size: rr(3, 6), life: rr(1.4, 2.6), col: [255, 190, 90, 1], seed: Math.random() * 6.28, upd: function (p, dt2, kk, nw) { p.vx += Math.sin(nw * .006 + p.seed) * 80 * dt2; } });
      if (Math.random() < .18 * inten) fxAdd({ x: Math.random() * W, y: Hh * rr(.55, .8), vx: rr(-10, 10), vy: -rr(30, 60), size: rr(140, 260), grow: 1.8, life: rr(2, 3.2), col: [26, 22, 22, .16], blend: "source-over" });
      var g = x.createLinearGradient(0, Hh, 0, Hh * .55);
      g.addColorStop(0, "rgba(255,120,40," + (.32 * inten) + ")");
      g.addColorStop(1, "rgba(255,120,40,0)");
      x.globalCompositeOperation = "lighter";
      x.globalAlpha = .7 + Math.sin(now * .02) * .1;
      x.fillStyle = g;
      x.fillRect(0, Hh * .55, W, Hh * .45);
      x.globalAlpha = 1;
      x.globalCompositeOperation = "source-over";
    }, T);
    void t0;
  }
  function fxBurst(px, py, n, col, sp, size, life, grav) {
    for (var i = 0; i < n; i++) { var a = Math.random() * 6.283, v = rr(sp * .3, sp); fxAdd({ x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v, ay: grav || 0, drag: .96, size: rr(size * .5, size), life: rr(life * .5, life), col: col }); }
  }
  function fxBeam(x1, y1, x2, y2, col, ms) {
    fxHook(function (x, k) {
      var a = k < .25 ? k / .25 : 1 - (k - .25) / .75, ex = lerp(x1, x2, Math.min(1, k * 4)), ey = lerp(y1, y2, Math.min(1, k * 4));
      x.globalCompositeOperation = "lighter";
      for (var w = 14; w > 0; w -= 4) { x.strokeStyle = "rgba(" + col[0] + "," + col[1] + "," + col[2] + "," + (a * (w === 2 ? 1 : .18)) + ")"; x.lineWidth = w; x.lineCap = "round"; x.beginPath(); x.moveTo(x1, y1); var mx = (x1 + ex) / 2 + Math.sin(k * 40) * 6, my = (y1 + ey) / 2 + Math.cos(k * 37) * 6; x.quadraticCurveTo(mx, my, ex, ey); x.stroke(); }
      x.strokeStyle = "rgba(255,255,255," + a + ")"; x.lineWidth = 2; x.beginPath(); x.moveTo(x1, y1); x.lineTo(ex, ey); x.stroke();
      x.globalCompositeOperation = "source-over";
    }, ms || 700);
  }
  function fxRing(px, py, col, r1, ms, w) {
    fxHook(function (x, k) { x.globalCompositeOperation = "lighter"; x.strokeStyle = "rgba(" + col[0] + "," + col[1] + "," + col[2] + "," + (1 - k) + ")"; x.lineWidth = (w || 3) * (1 - k) + .5; x.beginPath(); x.arc(px, py, r1 * (1 - Math.pow(1 - k, 3)), 0, 6.283); x.stroke(); x.globalCompositeOperation = "source-over"; }, ms || 900);
  }
  function bird(x, p, sz) {
    var f = Math.sin(p.t * 18 + p.seed) * .9;
    x.save(); x.translate(p.x, p.y); x.rotate(Math.atan2(p.vy, p.vx));
    x.strokeStyle = "rgba(240,240,240,.95)"; x.lineWidth = 1.6; x.lineCap = "round";
    x.beginPath(); x.moveTo(-sz, -sz * f); x.quadraticCurveTo(-sz * .4, -sz * .1, 0, 0); x.quadraticCurveTo(-sz * .4, sz * .1, -sz, sz * f); x.stroke();
    x.restore();
  }
  function petal(x, p, sz, col) {
    x.save(); x.translate(p.x, p.y); x.rotate(p.rot + p.t * p.spin);
    x.fillStyle = "rgb(" + col[0] + "," + col[1] + "," + col[2] + ")";
    for (var i = 0; i < 5; i++) { x.rotate(1.2566); x.beginPath(); x.ellipse(0, -sz * .5, sz * .28, sz * .5, 0, 0, 6.283); x.fill(); }
    x.fillStyle = "#fff3b0"; x.beginPath(); x.arc(0, 0, sz * .16, 0, 6.283); x.fill();
    x.restore();
  }
  function shard(x, p, sz) {
    x.save(); x.translate(p.x, p.y); x.rotate(p.rot + p.t * p.spin);
    x.fillStyle = "rgba(230,230,230,.9)"; x.beginPath(); x.moveTo(0, -sz); x.lineTo(sz * .6, sz * .4); x.lineTo(-sz * .5, sz * .7); x.closePath(); x.fill();
    x.restore();
  }
  /* gli effetti, uno per incantesimo */
  var FXS = {
    "incendio": function () { var h = q("#hearth"); if (h) { h.classList.add("roar"); setTimeout(function () { h.classList.remove("roar"); }, 4000); } fxFire(3.6); return "Fuoco! Il camino ruggisce e il pavimento scotta."; },
    "lumos": function (a, e) {
      var o = here();
      fxHook(function (x, k) { var a2 = k < .2 ? k / .2 : 1 - (k - .2) / .8, r = 140 + 80 * k; var g = x.createRadialGradient(o.x, o.y, 0, o.x, o.y, r); g.addColorStop(0, "rgba(255,250,235," + (.9 * a2) + ")"); g.addColorStop(.3, "rgba(255,240,200," + (.35 * a2) + ")"); g.addColorStop(1, "rgba(255,240,200,0)"); x.globalCompositeOperation = "lighter"; x.fillStyle = g; x.fillRect(o.x - r, o.y - r, r * 2, r * 2); x.globalCompositeOperation = "source-over"; }, 1500);
      fxBurst(o.x, o.y, 26, [255, 245, 215, 1], 160, 10, 1.1);
      setTimeout(function () { setEd("lumos", e); }, 380);
      return "La punta della bacchetta si accende: edizione del mattino.";
    },
    "nox": function (a, e) {
      fxHook(function (x, k) { var a2 = k < .5 ? k / .5 : 1 - (k - .5) / .5, W = innerWidth, Hh = innerHeight, r = Math.hypot(W, Hh) * (1 - .55 * a2); var g = x.createRadialGradient(W / 2, Hh / 2, r * .25, W / 2, Hh / 2, r); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0," + (.92 * a2) + ")"); x.fillStyle = g; x.fillRect(0, 0, W, Hh); }, 1500);
      setTimeout(function () { setEd("nox", e); }, 650);
      return "Buio. Si legge a lume di candela.";
    },
    "lumos maxima": function () {
      var o = here(), tx = o.x, ty = Math.max(80, o.y - 220);
      fxHook(function (x, k) {
        var cy = lerp(o.y, ty, Math.min(1, k * 2.2)), a2 = k < .45 ? 1 : 1 - (k - .45) / .55, r = 40 + 60 * Math.min(1, k * 2.2) + (k > .45 ? (k - .45) * 2200 : 0);
        var g = x.createRadialGradient(tx, cy, 0, tx, cy, r); g.addColorStop(0, "rgba(255,255,255," + a2 + ")"); g.addColorStop(.25, "rgba(255,250,230," + (.7 * a2) + ")"); g.addColorStop(1, "rgba(255,250,230,0)");
        x.globalCompositeOperation = "lighter"; x.fillStyle = g; x.fillRect(tx - r, cy - r, r * 2, r * 2);
        x.save(); x.translate(tx, cy); x.rotate(k * 1.2); for (var i = 0; i < 12; i++) { x.rotate(.5236); x.fillStyle = "rgba(255,250,235," + (.12 * a2) + ")"; x.beginPath(); x.moveTo(0, 0); x.lineTo(-6, r * 1.4); x.lineTo(6, r * 1.4); x.fill(); } x.restore();
        x.globalCompositeOperation = "source-over";
      }, 2200);
      return "Una sfera di luce sale e si apre. Qualcuno, nel dormitorio, impreca.";
    },
    "aguamenti": function () {
      var o = here(), W = innerWidth, Hh = innerHeight, b = q(".burnx");
      if (b) b.remove();
      fxHook(function (x, k) {
        if (k > .8) return;
        for (var i = 0; i < 9; i++) fxAdd({ x: o.x, y: o.y, vx: rr(260, 420) * (o.x > W / 2 ? -1 : 1) * rr(.7, 1), vy: -rr(260, 460), ay: 900, size: rr(8, 18), life: rr(.9, 1.4), col: [170, 220, 255, .75], upd: function (p) { if (p.y > Hh - 6 && !p.sp) { p.sp = 1; p.vy *= -.25; p.vx *= .5; if (Math.random() < .3) fxRing(p.x, Hh - 4, [190, 230, 255], 30, 700, 1.4); } } });
      }, 2200);
      return "Un getto d’acqua dalla bacchetta. Gazza non sarà contento.";
    },
    "periculum": function () {
      var W = innerWidth, Hh = innerHeight;
      for (var j = 0; j < 4; j++) (function (j) {
        setTimeout(function () {
          var sx = W * rr(.2, .8), ty = Hh * rr(.15, .4);
          fxAdd({ x: sx, y: Hh, vx: rr(-40, 40), vy: -rr(620, 820), size: 22, life: (Hh - ty) / 700, col: [255, 90, 70, 1], fade: false,
            upd: function (p) { fxAdd({ x: p.x, y: p.y, vx: rr(-20, 20), vy: rr(20, 60), size: 10, life: .5, col: [255, 120, 80, .8] }); if (p.t + .02 >= p.life) { fxBurst(p.x, p.y, 70, [255, 70, 60, 1], 320, 14, 1.4, 160); fxRing(p.x, p.y, [255, 80, 70], 120, 700, 2); } } });
        }, j * 320);
      })(j);
      return "Razzi rossi nel cielo: lo staff è stato avvisato. (Non è vero.)";
    },
    "orchideous": function () {
      var o = here(), C2 = [[255, 160, 200], [255, 220, 120], [200, 160, 255], [255, 255, 255], [255, 120, 140]];
      for (var i = 0; i < 46; i++) { var a = Math.random() * 6.283, v = rr(80, 380), c = C2[i % C2.length]; fxAdd({ x: o.x, y: o.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, ay: 260, drag: .97, size: rr(10, 22), life: rr(1.8, 3), col: c.concat([1]), blend: "source-over", rot: Math.random() * 6, spin: rr(-3, 3), draw: petal, grow: .7 }); }
      fxBurst(o.x, o.y, 20, [255, 230, 240, 1], 140, 14, .9);
      return "Fiori, ovunque. Neville sarebbe fiero di te. Fra qualche anno.";
    },
    "avis": function () {
      var o = here();
      for (var i = 0; i < 18; i++) { var a = -Math.PI / 2 + rr(-1.1, 1.1), v = rr(180, 340); fxAdd({ x: o.x + rr(-10, 10), y: o.y + rr(-10, 10), vx: Math.cos(a) * v, vy: Math.sin(a) * v, ay: -40, size: rr(7, 12), life: rr(2.2, 3.4), col: [255, 255, 255, 1], blend: "source-over", seed: Math.random() * 6, draw: bird, upd: function (p, dt2, kk, nw) { p.vx += Math.sin(nw * .003 + p.seed) * 60 * dt2; } }); }
      fxBurst(o.x, o.y, 14, [255, 255, 255, 1], 90, 8, .7);
      return "Uno stormo di uccellini esce dalla bacchetta e se ne va per i fatti suoi.";
    },
    "stupeficium": function () {
      var o = here(), tx = innerWidth * rr(.3, .7), ty = innerHeight * rr(.25, .6);
      fxBeam(o.x, o.y, tx, ty, [255, 50, 60], 650);
      setTimeout(function () { fxBurst(tx, ty, 60, [255, 60, 70, 1], 380, 16, .9); fxRing(tx, ty, [255, 90, 90], 160, 700, 4); shake(10, 420); }, 180);
      return "Un lampo rosso. Qualcosa, laggiù, è andato a gambe all’aria.";
    },
    "expelliarmus": function () {
      var o = here(), tx = innerWidth * rr(.25, .75), ty = innerHeight * rr(.2, .5);
      fxBeam(tx, ty, o.x, o.y, [255, 120, 60], 600);
      setTimeout(function () {
        fxAdd({ x: o.x, y: o.y, vx: rr(-260, 260), vy: -rr(380, 520), ay: 900, size: 34, life: 1.4, col: [240, 240, 240, 1], blend: "source-over", rot: 0, spin: rr(10, 16), fade: false,
          draw: function (x, p, sz) { x.save(); x.translate(p.x, p.y); x.rotate(p.rot + p.t * p.spin); x.strokeStyle = "#e8e8e8"; x.lineWidth = 3; x.lineCap = "round"; x.beginPath(); x.moveTo(-sz / 2, 0); x.lineTo(sz / 2, 0); x.stroke(); x.restore(); } });
        fxBurst(o.x, o.y, 30, [255, 140, 80, 1], 260, 12, .8);
      }, 160);
      return "La bacchetta ti vola via di mano. Era la tua, sì.";
    },
    "protego": function () {
      var o = here();
      fxHook(function (x, k) {
        var a2 = k < .15 ? k / .15 : 1 - Math.max(0, (k - .6) / .4), r = 120 + 10 * Math.sin(k * 30) * (1 - k);
        x.globalCompositeOperation = "lighter";
        var g = x.createRadialGradient(o.x, o.y, r * .6, o.x, o.y, r); g.addColorStop(0, "rgba(200,230,255,0)"); g.addColorStop(.85, "rgba(200,230,255," + (.18 * a2) + ")"); g.addColorStop(1, "rgba(230,245,255," + (.6 * a2) + ")");
        x.fillStyle = g; x.beginPath(); x.arc(o.x, o.y, r, 0, 6.283); x.fill();
        x.strokeStyle = "rgba(220,240,255," + (.35 * a2) + ")"; x.lineWidth = 1;
        for (var i = 0; i < 6; i++) { x.beginPath(); for (var j = 0; j <= 6; j++) { var an = j / 6 * 6.283 + k * .6, rr2 = r * (.35 + i * .11), px = o.x + Math.cos(an) * rr2, py = o.y + Math.sin(an) * rr2; j ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); }
        x.globalCompositeOperation = "source-over";
      }, 2600);
      return "Uno scudo trasparente vibra intorno a te.";
    },
    "glacius": function () {
      var W = innerWidth, Hh = innerHeight, cr = [];
      for (var i = 0; i < 70; i++) { var side = i % 4, s = Math.random(); cr.push({ x: side === 0 ? s * W : side === 1 ? W : side === 2 ? s * W : 0, y: side === 0 ? 0 : side === 1 ? s * Hh : side === 2 ? Hh : s * Hh, a: [Math.PI / 2, Math.PI, -Math.PI / 2, 0][side] + rr(-.6, .6), l: rr(60, 190) }); }
      fxHook(function (x, k) {
        var g2 = k < .35 ? k / .35 : 1, a2 = k < .7 ? 1 : 1 - (k - .7) / .3;
        x.strokeStyle = "rgba(225,240,255," + (.75 * a2) + ")"; x.lineWidth = 1.2; x.globalCompositeOperation = "lighter";
        cr.forEach(function (c) { var L = c.l * g2, ex = c.x + Math.cos(c.a) * L, ey = c.y + Math.sin(c.a) * L; x.beginPath(); x.moveTo(c.x, c.y); x.lineTo(ex, ey); for (var j = 1; j < 4; j++) { var bx = c.x + Math.cos(c.a) * L * j / 4, by = c.y + Math.sin(c.a) * L * j / 4, bl = L * .22 * (1 - j / 5); x.moveTo(bx, by); x.lineTo(bx + Math.cos(c.a + .7) * bl, by + Math.sin(c.a + .7) * bl); x.moveTo(bx, by); x.lineTo(bx + Math.cos(c.a - .7) * bl, by + Math.sin(c.a - .7) * bl); } x.stroke(); });
        var g = x.createRadialGradient(W / 2, Hh / 2, Math.min(W, Hh) * .3, W / 2, Hh / 2, Math.hypot(W, Hh) * .6); g.addColorStop(0, "rgba(200,230,255,0)"); g.addColorStop(1, "rgba(200,230,255," + (.22 * a2 * g2) + ")"); x.fillStyle = g; x.fillRect(0, 0, W, Hh);
        x.globalCompositeOperation = "source-over";
      }, 4200);
      return "La brina si arrampica sugli angoli dello schermo. Brrr.";
    },
    "bombarda": function () {
      var o = here();
      fxBurst(o.x, o.y, 90, [255, 170, 80, 1], 520, 22, 1, 300);
      for (var i = 0; i < 22; i++) { var a = Math.random() * 6.283, v = rr(200, 520); fxAdd({ x: o.x, y: o.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 100, ay: 900, size: rr(5, 11), life: rr(1, 1.8), col: [220, 220, 220, 1], blend: "source-over", rot: Math.random() * 6, spin: rr(-12, 12), draw: shard }); }
      for (var j = 0; j < 8; j++) fxAdd({ x: o.x + rr(-30, 30), y: o.y + rr(-30, 30), vx: rr(-40, 40), vy: -rr(20, 70), size: rr(120, 220), grow: 1.8, life: rr(1.6, 2.6), col: [40, 36, 34, .3], blend: "source-over" });
      fxRing(o.x, o.y, [255, 200, 140], 240, 600, 6);
      shake(16, 600);
      return "BUM. Il Ministero ha appena ricevuto una segnalazione.";
    },
    "fumos": function () {
      var o = here();
      for (var i = 0; i < 40; i++) fxAdd({ x: o.x + rr(-40, 40), y: o.y + rr(-20, 20), vx: rr(-90, 90), vy: rr(-80, 20), drag: .98, size: rr(90, 200), grow: 2.2, life: rr(2.6, 4), col: [120, 120, 124, .18], blend: "source-over" });
      return "Una nuvola di fumo grigio. Ora nessuno ti vede. E tu non vedi nessuno.";
    },
    "ventus": function () {
      var W = innerWidth, Hh = innerHeight, m = q("#main");
      if (m) m.animate([{ transform: "skewX(0)" }, { transform: "skewX(-2deg) translateX(14px)" }, { transform: "skewX(1deg) translateX(-6px)" }, { transform: "skewX(0)" }], { duration: 1400, easing: "ease-out" });
      for (var i = 0; i < 60; i++) fxAdd({ x: -40, y: rr(0, Hh), vx: rr(700, 1100), vy: rr(-80, 80), size: rr(8, 16), life: rr(1, 1.8), col: [210, 210, 200, .9], blend: "source-over", rot: Math.random() * 6, spin: rr(-10, 10), seed: Math.random() * 6, draw: function (x, p, sz) { x.save(); x.translate(p.x, p.y); x.rotate(p.rot + p.t * p.spin); x.fillStyle = "rgba(200,200,190,.85)"; x.beginPath(); x.ellipse(0, 0, sz * .5, sz * .22, 0, 0, 6.283); x.fill(); x.restore(); }, upd: function (p, dt2, kk, nw) { p.vy += Math.sin(nw * .01 + p.seed) * 300 * dt2; } });
      fxHook(function (x, k) { x.strokeStyle = "rgba(255,255,255," + (.12 * (1 - k)) + ")"; x.lineWidth = 1; for (var i = 0; i < 14; i++) { var y = (i / 14) * Hh + Math.sin(k * 8 + i) * 20, x0 = lerp(-W * .4, W, k) + i * 30; x.beginPath(); x.moveTo(x0, y); x.bezierCurveTo(x0 + 120, y - 20, x0 + 220, y + 20, x0 + 340, y); x.stroke(); } }, 1400);
      return "Una folata attraversa la pagina e si porta via un paio di foglie.";
    },
    "obliviate": function () {
      var W = innerWidth, Hh = innerHeight;
      fxHook(function (x, k) {
        var a2 = k < .4 ? k / .4 : 1 - (k - .4) / .6;
        x.fillStyle = "rgba(220,220,225," + (.55 * a2) + ")"; x.fillRect(0, 0, W, Hh);
        x.globalCompositeOperation = "lighter";
        for (var i = 0; i < 5; i++) { x.strokeStyle = "rgba(255,255,255," + (.25 * a2) + ")"; x.lineWidth = 20 - i * 3; x.beginPath(); for (var t = 0; t < 1; t += .01) { var an = t * 12 + k * 8 + i, r = t * Math.hypot(W, Hh) * .5, px = W / 2 + Math.cos(an) * r, py = Hh / 2 + Math.sin(an) * r; t ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); }
        x.globalCompositeOperation = "source-over";
      }, 2600);
      var m = q("#main"); if (m) m.animate([{ filter: "blur(0)" }, { filter: "blur(8px)" }, { filter: "blur(0)" }], { duration: 2600, easing: "ease-in-out" });
      setTimeout(function () { toast("…dove eravamo? Ah, già."); }, 2700);
      return "";
    },
    "finite incantatem": function () {
      var o = here();
      fxRing(o.x, o.y, [255, 255, 255], Math.hypot(innerWidth, innerHeight), 1100, 3);
      FXP.length = 0;
      FXHOOK.length = 0;
      finite();
      return "Tutto torna com’era. Più o meno.";
    },
    "reparo": function () {
      var o = here();
      for (var i = 0; i < 36; i++) { var a = Math.random() * 6.283, r = rr(120, 280), sx = o.x + Math.cos(a) * r, sy = o.y + Math.sin(a) * r; fxAdd({ x: sx, y: sy, vx: (o.x - sx) / .9, vy: (o.y - sy) / .9, size: rr(5, 10), life: .9, col: [230, 230, 230, 1], blend: "source-over", rot: Math.random() * 6, spin: rr(-6, 6), draw: shard }); }
      setTimeout(function () { fxBurst(o.x, o.y, 24, [255, 255, 255, 1], 120, 12, .6); }, 850);
      qa(".oblix").forEach(function (x) { x.remove(); });
      var gz = q("#gzLead"); if (gz && gz.classList.contains("skeeter")) q("#quillBtn").click();
      return "I cocci volano indietro e si rimettono insieme.";
    },
    "accio": null
  };
  FXS["stupefy"] = FXS["stupeficium"];
  /* agganciamo gli effetti nuovi all'elenco degli incantesimi */
  [["incendio", "Incendio"], ["lumos", "Lumos"], ["nox", "Nox"], ["lumos maxima", "Lumos Maxima"], ["aguamenti", "Aguamenti"], ["periculum", "Periculum"], ["orchideous", "Orchideous"], ["obliviate", "Obliviate"], ["finite incantatem", "Finite Incantatem"], ["reparo", "Reparo"]].forEach(function (s) {
    if (SP[s[0]] && FXS[s[0]]) SP[s[0]][2] = MOTION ? FXS[s[0]] : SP[s[0]][2];
  });
  [["avis", "Avis"], ["stupeficium", "Stupeficium"], ["expelliarmus", "Expelliarmus"], ["protego", "Protego"], ["glacius", "Glacius"], ["bombarda", "Bombarda"], ["fumos", "Fumos"], ["ventus", "Ventus"]].forEach(function (s) {
    if (SP[s[0]]) return;
    var e = [s[0], s[1], function (a, ev) { return MOTION ? FXS[s[0]](a, ev) : s[1] + ": l’effetto si vede solo con le animazioni attive."; }];
    LIST.push(e);
    SP[s[0]] = e;
  });
  SP["stupefy"] = SP["stupeficium"];
  SP["finite"] = SP["finite incantatem"];
  function burn() { if (MOTION) fxFire(3); }
  window.PZFXN = function () { return [FXP.length, FXHOOK.length, FXC ? FXC.width + "x" + FXC.height : 0]; };

  /* ---------- i post di gioco, rifatti: la tessera del personaggio a sinistra, il ricordo a destra ---------- */
  var HC2 = { grifondoro: "#ff6a55", tassorosso: "#ffcc5c", corvonero: "#86a8ff", serpeverde: "#4cd08a" };
  function p2box(n, on) { var s = ""; for (var i = 0; i < n; i++) s += "<b" + (i < on ? ' class="on"' : "") + "></b>"; return s; }
  function tessera(k, nick) {
    if (!k || !P.PGS[k]) {
      return '<aside class="p2-c off"><div class="p2-card"><span class="p2-ini">' + esc((nick || "?").charAt(0)) + '</span><b class="p2-n">' + esc(nick || "Fuori dal gioco") + '</b><span class="p2-d">fuori dal personaggio</span></div></aside>';
    }
    var p = pg(k), dk = discK(k), hk = p.casa || "", act = p.act || {}, tr = (p.traumi || []).filter(function (x) { return !/^(nessun[oa]?|nulla|-|—|no)$/i.test(String(x).trim()); }).length, st = p.stress || 0;
    var at = (window.PZ_SYS ? PZ_SYS.ATTR : []).map(function (a) { return '<span title="' + esc(a.s || "") + '"><small>' + esc(a.n) + "</small><b>" + a.act.filter(function (x) { return (act[x[0]] || 0) > 0; }).length + "</b></span>"; }).join("");
    return '<aside class="p2-c"><div class="p2-card' + (hk ? " h-" + hk : "") + '">' + (hk ? '<span class="p2-rib">' + esc(houseN(hk)) + "</span>" : "") + '<i class="p2-clip" aria-hidden="true"></i>' + por(k, 480, 600) +
      '<b class="p2-n">' + esc(p.n) + '</b><span class="p2-d">' + (dk ? "<em>" + esc(dk.n) + "</em>" : "") + (p.ruolo ? (dk ? " · " : "") + esc(p.ruolo) : "") + "</span>" +
      (at ? '<div class="p2-at">' + at + "</div>" : "") +
      '<div class="p2-tr"><span>Stress</span><i>' + p2box(9, st) + "</i><em>" + st + '/9</em></div><div class="p2-tr"><span>Traumi</span><i>' + p2box(4, tr) + "</i><em>" + tr + "/4</em></div>" +
      '<a class="p2-sl" href="/?t=' + k + '">La scheda <span>→</span></a></div></aside>';
  }
  /* il corpo del post: striscia di immagini in apertura, riga del luogo, battute colorate */
  function p2dress(body) {
    var kids = [].slice.call(body.childNodes), imgs = [], i = 0;
    function blank(n) { return n.nodeType === 3 ? !n.textContent.trim() : n.nodeName === "BR"; }
    function isImg(n) { return n.nodeName === "IMG" || (n.nodeName === "A" && n.children.length === 1 && n.firstElementChild.nodeName === "IMG" && !n.textContent.trim()); }
    for (; i < kids.length; i++) { var n = kids[i]; if (blank(n)) continue; if (isImg(n)) { imgs.push(n); continue; } break; }
    if (imgs.length >= 2) {
      var strip = d.createElement("div"); strip.className = "p2-mood";
      imgs.forEach(function (n) { strip.appendChild(n); });
      kids.slice(0, i).forEach(function (n) { if (n.parentNode === body && blank(n)) body.removeChild(n); });
      body.insertBefore(strip, body.firstChild);
    }
    var first = null;
    [].slice.call(body.childNodes).some(function (n) { if (blank(n) || (n.classList && n.classList.contains("p2-mood"))) return false; first = n; return true; });
    if (first && first.nodeType === 1 && /^(I|EM)$/.test(first.nodeName) && first.textContent.trim().length < 170) {
      var loc = d.createElement("p"); loc.className = "p2-loc";
      body.insertBefore(loc, first); loc.appendChild(first);
      var nx = loc.nextSibling; while (nx && nx.nodeName === "BR") { var r = nx; nx = nx.nextSibling; body.removeChild(r); }
      body.classList.add("has-loc");
    }
  }
  function postsLive(host) {
    var list = qa(".topic li.post");
    list.forEach(function (li, i) {
      if (li.getAttribute("data-pz")) return;
      li.setAttribute("data-pz", "1");
      var cell = bodyCellOf(li);
      if (!cell) return;
      var nick = C.txt(q(".nick a", li)), when = C.txt(q(".when, .date, .post_date", li)) || C.txt(q(".mini_buttons", li)).replace(/\s+/g, " ").slice(0, 40);
      var raw = li.textContent || "", m = raw.match(/\[pg[:=](\d{5,12})\]/i);
      var k = li.getAttribute("data-pg") || (m ? m[1] : "");
      var has = k && P.PGS[k], p = has ? pg(k) : null, dk = has ? discK(k) : null;
      var art = d.createElement("article");
      art.className = "post p2" + (has ? "" : " off");
      art.id = "post" + i;
      art.style.setProperty("--hc", (p && HC2[p.casa]) || "var(--ink)");
      if (dk) { art.style.setProperty("--dc", dk.c); art.style.setProperty("--dc2", dk.c2); }
      var acts = d.createElement("span");
      acts.className = "pz-acts";
      qa(".mini_buttons a, .buttons a, .rt a, .post_buttons a", li).forEach(function (a) { if (C.txt(a) || q("img", a)) acts.appendChild(a); });
      art.innerHTML = tessera(k, nick) + '<div class="p2-b"><div class="p2-m"><span class="no">N° ' + (i + 1) + "</span><span>" + esc(when) + '</span></div><div class="p2-t"></div><div class="p2-f"></div></div>';
      q(".p2-m", art).appendChild(acts);
      var body = d.createElement("div");
      body.className = "pz-body " + (cell.className || "");
      while (cell.firstChild) body.appendChild(cell.firstChild);
      q(".p2-t", art).appendChild(body);
      p2dress(body);
      rollsIn(body);
      var chars = (body.textContent || "").replace(/\s+/g, " ").trim().length, place = C.NAMES && C.NAMES[F0] ? C.NAMES[F0] : "";
      q(".p2-f", art).innerHTML = (has ? "<span>" + esc(p.n) + "</span>" : "<span>fuori dal gioco</span>") + (place ? '<span class="pl">' + esc(place) + "</span>" : "");
      li.insertBefore(art, li.firstChild);
      li.classList.add("pz-post");
    });
  }

  /* ---------- il profilo: un fascicolo vero del Ministero ---------- */
  function dossier() {
    var pr = q(".profile");
    if (!pr || q(".pzf")) return;
    var nickEl = q(".left .nick", pr);
    if (!nickEl) return;
    var mid = String(C.param("MID") || ""), nick = C.txt(nickEl), img = q(".left h2 .avatar img", pr), src = img ? img.getAttribute("src") : "";
    var grp = C.txt(q(".profile-group dd", pr)) || "Mago registrato", st = C.txt(q(".u_status dd", pr)), on = /online/i.test(st);
    var rows = qa("ul.main_list dl", pr).filter(function (dl) { return !dl.closest("#tab102") && !dl.classList.contains("profile-group"); }).map(function (dl) {
      var dt = C.txt(q("dt", dl)), dd = q("dd", dl);
      if (!dt || !dd || !C.txt(dd) || /script/i.test(dt)) return "";
      return '<div class="pzf-row"><label>' + esc(dt) + "</label><span>" + dd.innerHTML + "</span></div>";
    }).join("");
    var posts = q(".left .mini_buttons a.member_posts", pr), mp = "/?act=Msg&CODE=04&MID=" + encodeURIComponent(mid);
    var today = new Date(), tday = today.getDate() + " " + ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"][today.getMonth()] + " 1986";
    var crest = '<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27"/><circle cx="30" cy="30" r="22" stroke-dasharray="2 3"/><path d="M17 41V20l13 13 13-13v21"/><path d="M22 46h16"/></svg>';
    var sec = d.createElement("section");
    sec.className = "pzf";
    sec.innerHTML = '<div class="pzf-folder"><div class="pzf-tab"><span>Fascicolo n° ' + esc(mid.slice(-5)) + "</span><b>" + esc(nick) + '</b></div><div class="pzf-paper">' +
      '<header class="pzf-lh">' + crest + '<div class="pzf-lh-t"><small>Ministero della Magia</small><b>Ufficio Registrazione Maghi e Streghe</b><span>Livello 2 · Whitehall, Londra</span></div><div class="pzf-no"><small>Pratica</small><b>' + esc(mid.slice(-5)) + "</b><span>" + esc(tday) + "</span></div></header>" +
      '<div class="pzf-body"><figure class="pzf-photo"><i class="pzf-clip" aria-hidden="true"></i>' + (src ? '<img src="' + esc(src) + '" alt="">' : '<span class="pzf-noimg">' + esc(nick.charAt(0)) + "</span>") + "<figcaption>Foto segnaletica · si muove</figcaption></figure>" +
      '<div class="pzf-fields"><p class="pzf-k">Nome registrato</p><h1 class="pzf-name">' + esc(nick) + '</h1><div class="pzf-rows"><div class="pzf-row"><label>Qualifica</label><span>' + esc(grp) + '</span></div><div class="pzf-row"><label>Stato</label><span class="' + (on ? "on" : "") + '">' + (on ? "Al castello, in questo momento" : esc(st || "Fuori dal castello")) + "</span></div>" + rows + "</div></div>" +
      '<div class="pzf-sec pzf-pgs"><h3><span>Allegato A</span> Personaggi a carico</h3><div class="pzf-slot" id="pzfPgs"><p class="pzf-none">Nessun personaggio allegato al fascicolo.</p></div></div>' +
      '<div class="pzf-stamp s1" aria-hidden="true">Registrato</div><div class="pzf-stamp s2" aria-hidden="true">Bacchetta in regola</div></div>' +
      '<footer class="pzf-sign"><div><span>Il funzionario incaricato</span><b class="sig">Mafalda Hopkirk</b></div><div class="pzf-acts">' + (mid && mid !== C.myId() ? '<a class="on" href="' + mp + '">' + ico("owl", 15) + "Manda un gufo</a>" : "") + (posts ? '<a href="' + esc(posts.getAttribute("href")) + '">' + ico("scroll", 15) + "I suoi messaggi</a>" : "") + "</div></footer>" +
      "</div></div>";
    pr.parentNode.insertBefore(sec, pr);
    pr.classList.add("pzf-src");
    var tries = 0, iv = setInterval(function () {
      tries++;
      var pgs = q(".inc-prof-pgs .inc-reg-g"), tr = q("#profile-tracker");
      if (pgs && !q("#pzfPgs .inc-reg-g") && pgs.children.length && !q(".inc-empty", pgs)) { q("#pzfPgs").innerHTML = ""; q("#pzfPgs").appendChild(pgs); }
      if (tries > 40 || q("#pzfPgs .inc-reg-g")) clearInterval(iv);
    }, 250);
  }
  var _bootE = boot;
  boot = function () {
    _bootE();
    if (/^profile$/i.test(String(C.param("act") || ""))) {
      var n = 0, w = setInterval(function () { n++; if (q(".profile .left .nick") || n > 30) { clearInterval(w); try { dossier(); } catch (e) {} } }, 120);
    }
  };

  /* ---------- Compendio: sigilli per ogni incantesimo, bestiario a schede, mercato fuori ---------- */
  CTABS = CTABS.filter(function (t) { return t[0] !== "mercato"; });
  function hsh(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function sigil(name) {
    var h = hsh(name), r = function (n) { h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0; return h % n; };
    var n = 3 + r(5), rot = r(360), out = '<circle cx="30" cy="30" r="26" class="o"/><circle cx="30" cy="30" r="21" class="o2"/>', pts = [];
    for (var i = 0; i < n; i++) { var a = (rot + i * 360 / n) * Math.PI / 180, rr = 13 + r(8); pts.push([30 + Math.cos(a) * rr, 30 + Math.sin(a) * rr]); }
    out += '<path class="s" d="M' + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join("L") + 'Z"/>';
    var k = r(3);
    if (k === 0) out += '<path class="s" d="M30 9v42M9 30h42"/>';
    else if (k === 1) out += '<circle class="s" cx="30" cy="30" r="' + (5 + r(5)) + '"/>';
    else out += '<path class="s" d="M' + pts[0][0].toFixed(1) + " " + pts[0][1].toFixed(1) + "Q30 30 " + pts[pts.length - 1][0].toFixed(1) + " " + pts[pts.length - 1][1].toFixed(1) + '"/>';
    pts.forEach(function (p, j) { if (j % 2 === 0) out += '<circle class="p" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="1.8"/>'; });
    return '<svg class="sigil" viewBox="0 0 60 60" aria-hidden="true">' + out + "</svg>";
  }
  var BC = { X: "#9a9a9a", XX: "#4cd08a", XXX: "#ffcc5c", XXXX: "#ff8a3c", XXXXX: "#ff3355" };
  var BL = { X: "noiosa", XX: "innocua, si può addomesticare", XXX: "un mago competente se la cava", XXXX: "pericolosa", XXXXX: "letale, nota come assassina di maghi" };
  var GLY = {
    ala: '<path d="M8 40c10-2 16-8 20-18 2 8 8 12 16 12-6 4-14 6-22 6z"/><path d="M28 22c4-8 12-12 22-12-4 6-6 12-14 16"/>',
    acqua: '<path d="M6 34c6-6 12-6 18 0s12 6 18 0 8-4 12-2"/><path d="M6 44c6-6 12-6 18 0s12 6 18 0 8-4 12-2"/><path d="M26 26c2-8 8-12 14-12-2 4-2 8 2 12"/>',
    spirito: '<path d="M30 10c-9 0-14 7-14 16v20l5-4 4 4 5-4 5 4 4-4 5 4V26c0-9-5-16-14-16z"/><circle cx="25" cy="25" r="2"/><circle cx="35" cy="25" r="2"/>',
    zampa: '<circle cx="30" cy="36" r="8"/><circle cx="18" cy="24" r="4"/><circle cx="26" cy="17" r="4"/><circle cx="35" cy="17" r="4"/><circle cx="43" cy="24" r="4"/>',
    piccolo: '<path d="M14 38c0-10 7-18 16-18s16 8 16 18"/><path d="M22 22l-4-8M38 22l4-8"/><circle cx="25" cy="30" r="1.8"/><circle cx="35" cy="30" r="1.8"/><path d="M14 38h32"/>'
  };
  function glyphOf(s) {
    var t = fold([s.n, s.en, s.ca, s.ha].join(" "));
    if (/drag|ippogrif|fenice|thestral|uccell|gufo|grifone|occamy|billywig|snaso alato|alat|piuma/.test(t)) return "ala";
    if (/acqu|lago|mare|fiume|marid|avvincin|kelpie|plimpy|sirena|kappa|stagno/.test(t)) return "acqua";
    if (/dissennat|molliccio|poltergeist|fantasm|spirit|lethifold|ombra|inferi/.test(t)) return "spirito";
    if (/snaso|puffskein|gnomo|folletto|fata|piccol|knarl|crup|porlock|doxy/.test(t)) return "piccolo";
    return "zampa";
  }
  var _cmpBodyF = cmpBody;
  cmpBody = function (t) {
    var r = _cmpBodyF(t);
    if (t === "incantesimi") {
      r.b = r.b.replace(/(<div class="ent"[^>]*>)((?:<button[^>]*>Prova<\/button>)?)<h3>([^<]*)<\/h3>/g, function (m, a, b, n) { return a + b + '<span class="sig-w">' + sigil(n) + "</span><h3>" + n + "</h3>"; });
      r.b = r.b.replace('class="cmpd-g"', 'class="cmpd-g spg"');
    }
    if (t === "bestiario") {
      var D2 = cmpData() || {}, be = D2.be || [];
      window.__pzBE = be;
      r.b = '<div class="cmpd-g bst" id="cmpG">' + be.map(function (s, i) {
        var cl = String(s.cl || "X").trim().toUpperCase(), lv = Math.min(5, cl.length), col = BC[cl] || "#9a9a9a";
        return '<div role="button" tabindex="0" class="ent bc" data-cl="' + esc(s.cl) + '" data-bi="' + i + '" style="--bc:' + col + '"><span class="bc-pic"><svg viewBox="0 0 60 60" aria-hidden="true">' + GLY[glyphOf(s)] + '</svg></span><b class="bc-n">' + esc(s.n) + '</b><span class="bc-t">' + esc(s.ca || s.en || "") + '</span><span class="bc-d">' + "●".repeat(lv) + '<i>' + "●".repeat(5 - lv) + "</i></span></div>";
      }).join("") + "</div>";
    }
    return r;
  };
  function bstOpen(i) {
    var be = window.__pzBE || [], s = be[i];
    if (!s) return;
    var cl = String(s.cl || "X").trim().toUpperCase(), lv = Math.min(5, cl.length), col = BC[cl] || "#9a9a9a", m = q("#bstM");
    if (!m) { m = d.createElement("div"); m.id = "bstM"; m.className = "bstm"; d.body.appendChild(m); }
    m.style.setProperty("--bc", col);
    m.innerHTML = '<div class="bstm-b" role="dialog" aria-label="' + esc(s.n) + '"><button type="button" class="bstm-x" aria-label="Chiudi">×</button><div class="bstm-pic"><svg viewBox="0 0 60 60" aria-hidden="true">' + GLY[glyphOf(s)] + '</svg></div><div class="bstm-t"><span class="bstm-k"><i></i>Classificazione M.A.M. · ' + esc(cl) + "</span><h3>" + esc(s.n) + "</h3>" + (s.en ? "<em>" + esc(s.en) + "</em>" : "") +
      '<span class="bc-d">' + "●".repeat(lv) + "<i>" + "●".repeat(5 - lv) + "</i><small>" + esc(BL[cl] || "") + "</small></span><p>" + esc(s.ds || "") + '</p><div class="bstm-i">' + (s.ha ? "<div><small>Dove vive</small><span>" + esc(s.ha) + "</span></div>" : "") + (s.ca ? "<div><small>Specie</small><span>" + esc(s.ca) + "</span></div>" : "") + '<div><small>Compagno</small><span>' + (lv <= 2 ? "Possibile, se il personaggio la sa trattare" : lv === 3 ? "Solo con un Magizoologo" : "No, salvo decisione dello staff") + "</span></div></div>" +
      '<div class="bstm-n"><button type="button" data-bn="' + ((i - 1 + be.length) % be.length) + '">← Precedente</button><button type="button" data-bn="' + ((i + 1) % be.length) + '">Successiva →</button></div></div></div>';
    m.hidden = false;
    H.classList.add("pz-modal");
  }
  d.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".ent.bc[data-bi]");
    if (b) { bstOpen(+b.getAttribute("data-bi")); return; }
    var n = e.target.closest && e.target.closest("#bstM [data-bn]");
    if (n) { bstOpen(+n.getAttribute("data-bn")); return; }
    var m = q("#bstM");
    if (m && !m.hidden && (e.target === m || e.target.closest(".bstm-x"))) { m.hidden = true; H.classList.remove("pz-modal"); }
  });
  d.addEventListener("keydown", function (e) { var m = q("#bstM"); if (e.key === "Escape" && m && !m.hidden) { m.hidden = true; H.classList.remove("pz-modal"); } });

  /* ---------- i post: niente righe vuote prima del testo ---------- */
  var _p2dressF = p2dress;
  p2dress = function (body) {
    var els = [].slice.call(body.children);
    if (els.length === 1 && els[0].nodeName === "TABLE" && !body.textContent.replace(els[0].textContent, "").trim()) {
      var best = null; [].slice.call(els[0].querySelectorAll("td")).forEach(function (td) { if (!best || td.textContent.length > best.textContent.length) best = td; });
      if (best) { while (best.firstChild) body.insertBefore(best.firstChild, els[0]); body.removeChild(els[0]); }
    }
    function blankNode(n) { return n && ((n.nodeType === 3 && !n.textContent.replace(/\u00a0/g, " ").trim()) || n.nodeName === "BR" || (n.nodeType === 1 && /^(P|DIV|SPAN)$/.test(n.nodeName) && !n.textContent.trim() && !n.querySelector("img,iframe,video"))); }
    while (blankNode(body.firstChild)) body.removeChild(body.firstChild);
    while (blankNode(body.lastChild)) body.removeChild(body.lastChild);
    _p2dressF(body);
    var art = body.closest("article");
    if (art && !art.classList.contains("off") && !q(".p2-cap", body)) {
      var w = d.createTreeWalker(body, NodeFilter.SHOW_TEXT, null), tn;
      while ((tn = w.nextNode())) {
        if (tn.parentNode.closest(".p2-loc, .p2-mood, .roll, .quote, blockquote")) continue;
        var mm = tn.textContent.match(/^([\s«"“'‘—–-]*)([A-Za-zÀ-ÿ])/);
        if (!mm) { if (tn.textContent.trim()) break; continue; }
        var lead = mm[1].replace(/^\s+/, "").length, rest = tn.splitText(mm[1].length - lead), cap = d.createElement("span");
        rest.splitText(lead + 1); cap.className = "p2-cap" + (lead ? " q" : ""); cap.textContent = rest.textContent; rest.parentNode.replaceChild(cap, rest);
        body.classList.add("has-cap");
        break;
      }
    }
  };

  /* ---------- Diagon Alley: il mercato come funzione a parte ---------- */
  var COIN = { G: 493, F: 29, Z: 1 };
  function toZ(p) { var z = 0, m, re = /(\d+(?:[.,]\d+)?)\s*([GFZ])/gi; while ((m = re.exec(String(p || "")))) z += parseFloat(m[1].replace(",", ".")) * COIN[m[2].toUpperCase()]; return Math.round(z); }
  function fromZ(z) { var g = Math.floor(z / 493), f = Math.floor((z % 493) / 29), zz = z % 29; return [g ? g + " G" : "", f ? f + " F" : "", zz || (!g && !f) ? zz + " Z" : ""].filter(Boolean).join(" "); }
  var GRIN = 81321854, GRINF = 65123332;
  function ledger(cb) {
    try { var c = JSON.parse(sessionStorage.getItem("pz:grin") || "null"); if (c && Date.now() - c.t < 60000) return cb(c.m); } catch (e) {}
    function get(u) { return fetch(u, { credentials: "same-origin" }).then(function (r) { return r.text(); }); }
    get("/?t=" + GRIN).then(function (h) {
      var sts = [0], m, re = /[?&;]st=(\d+)/g;
      while ((m = re.exec(h))) if (sts.indexOf(+m[1]) < 0) sts.push(+m[1]);
      return Promise.all(sts.slice(0, 12).map(function (st) { return st ? get("/?t=" + GRIN + "&st=" + st) : h; }));
    }).then(function (pages) {
      var spent = {};
      pages.join(" ").replace(/<[^>]+>/g, " ").replace(/\[ricevuta\]([^|\[]+)\|([^\[]*?)\|([^\[]+)\[\/ricevuta\]/gi, function (_, n, it, tot) { var k = fold(n.trim()); spent[k] = (spent[k] || 0) + toZ(tot); return ""; });
      try { sessionStorage.setItem("pz:grin", JSON.stringify({ t: Date.now(), m: spent })); } catch (e) {}
      cb(spent);
    }).catch(function () { cb({}); });
  }
  function shop() { var nd = window.INC && window.INC.u && window.INC.u.needData; (nd ? nd() : Promise.resolve()).then(function () { cmpData(); ledger(function (spent) { shopOpen(spent || {}); }); }); }
  function shopOpen(spent) {
    var D2 = cmpData() || {}, me2 = D2.me || { shops: [] }, k = me(), p = k && P.PGS[k] ? pg(k) : null, used = p ? spent[fold(p.n)] || 0 : 0, purse = p ? Math.max(0, toZ(p.gal) - used) : 0, cart = [];
    var m = q("#shopM");
    if (!m) { m = d.createElement("div"); m.id = "shopM"; m.className = "shopm"; d.body.appendChild(m); }
    function paint(si) {
      var s = me2.shops[si] || { items: [] }, tot = cart.reduce(function (a, x) { return a + x.z; }, 0);
      m.innerHTML = '<div class="shopm-b" role="dialog" aria-label="Diagon Alley"><button type="button" class="bstm-x" aria-label="Chiudi">×</button><header class="shopm-h"><div><small>Londra · dietro il Paiolo Magico</small><h3>Diagon <em>Alley</em></h3></div><div class="shopm-purse"><small>' + (p ? esc(p.n) + " · borsellino" : "Nessun personaggio") + "</small><b>" + (p ? fromZ(Math.max(0, purse - tot)) : "—") + "</b>" + (used ? "<em>già spesi " + fromZ(used) + " alla Gringott</em>" : "") + "</div></header>" +
        '<div class="shopm-c"><nav class="shopm-s">' + me2.shops.map(function (x, i) { return '<button type="button" data-si="' + i + '" class="' + (i === si ? "on" : "") + '"><b>' + esc(x.n) + "</b><small>" + esc(x.where || "") + "</small></button>"; }).join("") + '</nav><ul class="shopm-l">' + (s.items || []).map(function (it, j) {
          var nm = it.n || it[0], pr = it.p || it[1] || it.pr || "", z = toZ(pr);
          return '<li><span><b>' + esc(nm) + "</b>" + (it.d ? "<small>" + esc(it.d) + "</small>" : "") + '</span><em>' + esc(pr) + '</em><button type="button" data-add="' + j + '"' + (z ? "" : " disabled") + ">Prendi</button></li>";
        }).join("") + '</ul></div><footer class="shopm-f"><div class="shopm-cart">' + (cart.length ? cart.map(function (x, i) { return '<span>' + esc(x.n) + ' <button type="button" data-rm="' + i + '">×</button></span>'; }).join("") : "<i>Il sacchetto è vuoto.</i>") + '</div><b>' + (tot ? fromZ(tot) : "") + '</b><button type="button" class="shopm-pay"' + (cart.length && p ? "" : " disabled") + ">Firma la ricevuta</button></footer></div>";
      m.setAttribute("data-si", si);
    }
    m.onclick = function (e) {
      var si = +(m.getAttribute("data-si") || 0), b = e.target.closest("button");
      if (e.target === m || (b && b.classList.contains("bstm-x"))) { m.hidden = true; H.classList.remove("pz-modal"); return; }
      if (!b) return;
      if (b.hasAttribute("data-si")) { paint(+b.getAttribute("data-si")); return; }
      if (b.hasAttribute("data-add")) { var it = (me2.shops[si].items || [])[+b.getAttribute("data-add")], nm = it.n || it[0], pr = it.p || it[1] || it.pr || ""; cart.push({ n: nm, z: toZ(pr) }); paint(si); return; }
      if (b.hasAttribute("data-rm")) { cart.splice(+b.getAttribute("data-rm"), 1); paint(si); return; }
      if (b.classList.contains("shopm-pay")) {
        var code = "[ricevuta]" + p.n + "|" + cart.map(function (x) { return x.n; }).join("; ") + "|" + fromZ(cart.reduce(function (a, x) { return a + x.z; }, 0)) + "[/ricevuta]";
        if (cart.reduce(function (a, x) { return a + x.z; }, 0) > purse) { toast("Il borsellino non basta: togli qualcosa dal sacchetto."); return; }
        try { sessionStorage.setItem("pz:receipt", code); sessionStorage.removeItem("pz:grin"); } catch (x) {}
        location.assign("/?act=Post&CODE=02&f=" + GRINF + "&t=" + GRIN);
      }
    };
    paint(0);
    m.hidden = false;
    H.classList.add("pz-modal");
  }
  d.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("#pzpShop")) { e.preventDefault(); shop(); } });

  /* la risposta nel registro della Gringott arriva con la ricevuta già scritta */
  var _bootG = boot;
  boot = function () {
    _bootG();
    try {
      var rc = sessionStorage.getItem("pz:receipt");
      if (rc && /^post$/i.test(String(C.param("act") || "")) && String(C.param("t")) === String(GRIN)) {
        var n = 0, w = setInterval(function () {
          var ta = q('textarea[name="Post"]');
          if (ta || ++n > 40) {
            clearInterval(w);
            if (!ta) return;
            ta.value = (ta.value ? ta.value + "\n" : "") + rc;
            sessionStorage.removeItem("pz:receipt");
            try { ta.focus(); } catch (e) {}
            toast("Ricevuta pronta: premi Invia e la Gringott la scala dal borsellino.");
          }
        }, 150);
      }
    } catch (e) {}
  };

  boot();
};
if (window.INC && window.INC.ready && !window.PZAPP.done) window.PZAPP();
