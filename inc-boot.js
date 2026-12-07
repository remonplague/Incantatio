/* Incantatio - avvio (incantatiogdr.forumfree.it). Codice di Skylark. Tutti i diritti riservati.
   Si carica per primo dal riquadro "in cima": prepara i dati salvati, il tema e l'ingresso riservato
   (il muro di mattoni che si apre, come quello dietro il pub). */
(function () {
  /* I dati salvati nel browser prendono il prefisso "inc:", cosi' non si mescolano con quelli
     di altri forum sulle pagine condivise di msg.forumfree.it */
  try {
    var P = /^(wg|al|olf)[-_]/, S = Storage.prototype;
    ['getItem', 'setItem', 'removeItem'].forEach(function (m) {
      var o = S[m];
      S[m] = function (k) {
        var a = [].slice.call(arguments);
        if (typeof k === 'string' && P.test(k)) a[0] = 'inc:' + k;
        return o.apply(this, a);
      };
    });
  } catch (e) {}
  var H = document.documentElement;
  /* segnale per la base di emergenza in "Colori e stili": la grafica completa e' arrivata */
  H.classList.add('olf-skin', 'inc-skin');
  /* tema: Nox (predefinito) o Lumos */
  try { if (localStorage.getItem('wg-theme') === 'light') H.classList.add('wg-light'); } catch (e) {}
  /* ingresso riservato: chi non ha un account vede solo il muro */
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy)/i.test(location.search)) return;
  H.classList.add('al-locked');
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var brick = '#5b3a2a', mortar = '#1a120d';
  /* un mattone su due sfalsato: la piastrella del muro, disegnata in SVG */
  var tile = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="96" height="72"><rect width="96" height="72" fill="#5b3a2a"/><rect x="3" y="3" width="90" height="30" fill="#62402e"/><rect x="-45" y="39" width="90" height="30" fill="#573727"/><rect x="51" y="39" width="90" height="30" fill="#653f2d"/><path d="M0 1.5H96M0 37.5H96M1.5 0V36M49.5 36V72" stroke="#1a120d" stroke-width="3"/><path d="M8 8h40M58 44h26" stroke="rgba(255,255,255,.05)" stroke-width="2"/></svg>') + '")';
  var css = document.createElement('style');
  css.textContent =
    '#al-gate{display:none}' +
    'html.al-locked body>*:not(#al-gate){display:none!important}' +
    'html.al-locked body{overflow:hidden!important;padding:0!important;background:#0b0806!important}' +
    'html.al-locked body::before,html.al-locked body::after{content:none!important}' +
    'html.al-locked #al-gate{display:block;position:fixed;inset:0;z-index:9;overflow:hidden;background:#0b0806;font-family:Spectral,Georgia,serif;color:#f4ecd8}' +
    /* il muro: mattoni disegnati con i gradienti, luce di lampione dall\'alto */
    '#al-gate .ig-wall{position:absolute;inset:0;background:' +
      'radial-gradient(ellipse 55% 45% at 50% 0,rgba(255,200,120,.18),transparent 70%),' +
      'radial-gradient(ellipse 80% 70% at 50% 55%,transparent 30%,rgba(5,4,3,.85)),' +
      tile + ' 0 0/96px 72px,' + brick + '}' +
    '#al-gate .ig-wall::after{content:"";position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'220\' height=\'220\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'.9\' numOctaves=\'3\'/%3E%3CfeColorMatrix values=\'0 0 0 0 .1 0 0 0 0 .06 0 0 0 0 .03 0 0 0 .55 0\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E");mix-blend-mode:multiply}' +
    /* l\'arco che si apre: dietro, la luce della strada magica */
    '#al-gate .ig-arch{position:absolute;left:50%;top:50%;width:min(520px,92vw);height:min(620px,88vh);transform:translate(-50%,-50%);border-radius:260px 260px 6px 6px;overflow:hidden;box-shadow:0 0 0 3px ' + mortar + ',0 0 80px 10px rgba(255,190,110,.18)}' +
    '#al-gate .ig-light{position:absolute;inset:0;background:linear-gradient(180deg,rgba(30,20,10,.15),rgba(10,8,6,.85) 70%,#0b0806),url("https://images.unsplash.com/photo-1590929034342-fd0eb9c97fdd?w=1200&q=60&auto=format&fit=crop") center 40%/cover no-repeat;filter:saturate(.9) brightness(.8) sepia(.25)}' +
    '#al-gate .ig-light::after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 60% 40% at 50% 30%,rgba(255,210,140,.28),transparent 70%)}' +
    '#al-gate .ig-bricks{position:absolute;inset:0;z-index:3}' +
    '#al-gate .ig-b{position:absolute;width:93px;height:33px;background:' + brick + ' linear-gradient(118deg,rgba(255,255,255,.04),rgba(0,0,0,.12));box-shadow:inset 0 0 0 1px rgba(0,0,0,.25);transition:transform 1.1s cubic-bezier(.6,.05,.2,1),opacity .9s ease}' +
    '#al-gate.is-open .ig-b{opacity:0}' +
    /* il contenuto, dentro l\'arco */
    '#al-gate .ig-box{position:absolute;left:50%;top:50%;z-index:2;width:min(440px,84vw);transform:translate(-50%,-44%);text-align:center;opacity:0;transition:opacity 1s ease .7s,transform 1.2s cubic-bezier(.2,.8,.2,1) .6s}' +
    '#al-gate.is-open .ig-box{opacity:1;transform:translate(-50%,-50%)}' +
    '#al-gate .ig-k{margin:0 0 12px;font:400 11px/1.4 "Courier Prime","Courier New",monospace;letter-spacing:.16em;text-transform:uppercase;color:rgba(244,236,216,.75)}' +
    '#al-gate h1{margin:0;font:400 74px/.95 "Libre Caslon Display",Georgia,serif;color:#f8f0dc;text-shadow:0 4px 30px rgba(0,0,0,.7)}' +
    '#al-gate .ig-s{margin:6px 0 0;font:400 30px/1 "Pinyon Script",cursive;color:#e9c97f}' +
    '#al-gate p.ig-t{margin:20px auto 26px;max-width:380px;font:italic 400 17px/1.55 "Libre Caslon Text",Georgia,serif;color:rgba(244,236,216,.9)}' +
    '#al-gate .ig-act{display:flex;gap:10px;justify-content:center}' +
    '#al-gate a.ig-btn{flex:1;max-width:180px;display:inline-block;padding:14px 16px 13px;font:600 11px/1 "Josefin Sans","Segoe UI",sans-serif;letter-spacing:.2em;text-transform:uppercase;text-decoration:none;border:1px solid rgba(233,201,127,.6);border-radius:2px;color:#f4ecd8;background:rgba(11,8,6,.5);transition:box-shadow .25s,border-color .25s}' +
    '#al-gate a.ig-btn.is-main{background:linear-gradient(180deg,#f2d99a,#d2ab62 38%,#9c7433 55%,#c99c52 75%,#efd28e);border-color:#9c7433;color:#1a1208}' +
    '#al-gate a.ig-btn:hover{box-shadow:0 0 0 3px rgba(233,201,127,.15),0 0 26px rgba(82,224,160,.25)}' +
    '#al-gate small.ig-f{display:block;margin-top:24px;font:400 10px/1.5 "Courier Prime",monospace;letter-spacing:.12em;text-transform:uppercase;color:rgba(244,236,216,.55)}' +
    '#al-gate .ig-tap{position:absolute;z-index:4;left:50%;bottom:6vh;transform:translateX(-50%);font:italic 400 14px/1 "Libre Caslon Text",Georgia,serif;color:rgba(244,236,216,.6);transition:opacity .6s}' +
    '#al-gate.is-open .ig-tap{opacity:0}' +
    '@media (max-width:560px){#al-gate h1{font-size:50px}#al-gate .ig-arch{border-radius:200px 200px 6px 6px}}';
  document.head.appendChild(css);
  var g = document.createElement('div');
  g.id = 'al-gate';
  g.innerHTML = '<div class="ig-wall"></div><div class="ig-arch"><div class="ig-light"></div><div class="ig-bricks"></div></div>' +
    '<div class="ig-box"><p class="ig-k">Gran Bretagna magica &middot; 1986</p>' +
    '<h1>Incantatio</h1><p class="ig-s">cinque anni dopo</p>' +
    '<p class="ig-t">Tre mattoni in su, due di lato, e il muro si apre. Per il resto basta un account ForumFree: accedi, oppure registrati, e scegli la tua strada.</p>' +
    '<div class="ig-act"><a class="ig-btn is-main" href="/?act=Login">Accedi</a>' +
    '<a class="ig-btn" href="https://accounts.forumfree.it/?act=Reg&amp;cid=1089982">Registrati</a></div>' +
    '<small class="ig-f">gdr play by forum &middot; Harry Potter &middot; personaggi originali</small></div>' +
    '<p class="ig-tap">il muro riconosce chi arriva&hellip;</p>';
  b.appendChild(g);
  /* i mattoni dell'arco, che poi si spostano di lato */
  var wrap = g.querySelector('.ig-bricks'), arch = g.querySelector('.ig-arch'),
    r = arch.getBoundingClientRect(), W = r.width || 520, Hh = r.height || 620, cx = W / 2, list = [];
  for (var y = 0, row = 0; y < Hh; y += 36, row++) {
    for (var x = (row % 2 ? -48 : 0); x < W; x += 96) {
      var e = document.createElement('i');
      e.className = 'ig-b';
      e.style.left = x + 'px';
      e.style.top = y + 'px';
      var side = (x + 46 < cx) ? -1 : 1, dist = Math.abs(x + 46 - cx) / cx;
      e.setAttribute('data-s', side);
      e.style.transitionDelay = (0.15 + (1 - dist) * 0.25 + (row % 4) * 0.04).toFixed(2) + 's';
      wrap.appendChild(e);
      list.push(e);
    }
  }
  function open() {
    list.forEach(function (e) {
      var s = +e.getAttribute('data-s');
      e.style.transform = 'translateX(' + (s * (W * 0.62)) + 'px) rotate(' + (s * 4) + 'deg) scale(.86)';
    });
    g.classList.add('is-open');
  }
  if (RM) open(); else setTimeout(open, 700);
})();
