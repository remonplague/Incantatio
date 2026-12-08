/* Incantatio - avvio (incantatiogdr.forumfree.it), v5 "Inchiostro".
   Si carica per primo dal riquadro "in cima": tema (Nox/Lumos) e ingresso riservato:
   chi non ha un account vede solo il muro di mattoni dietro il Paiolo Magico, in bianco e nero. */
(function () {
  var H = document.documentElement;
  H.classList.add("inc-skin");
  var t = null;
  try { t = JSON.parse(localStorage.getItem("inc:theme") || "null"); } catch (e) {}
  H.classList.add(t === "lumos" ? "inc-lumos" : "inc-nox");
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy)/i.test(location.search)) return;
  H.classList.add("inc-locked");
  var lum = t === "lumos";
  var bg = lum ? "#f6f5f1" : "#0a0a0a", ink = lum ? "#111110" : "#edece7", b1 = lum ? "#dcdbd5" : "#1b1b1b", b2 = lum ? "#d2d1ca" : "#151515", mo = lum ? "#b9b8b1" : "#050505";
  var tile = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="96" height="72"><rect width="96" height="72" fill="' + mo + '"/><rect x="3" y="3" width="90" height="30" fill="' + b1 + '"/><rect x="-45" y="39" width="90" height="30" fill="' + b2 + '"/><rect x="51" y="39" width="90" height="30" fill="' + b1 + '"/><path d="M10 9h34M60 46h22" stroke="rgba(127,127,127,.12)" stroke-width="2"/></svg>') + '")';
  var css = document.createElement("style");
  css.textContent =
    "html.inc-locked body>*:not(#inc-gate){display:none!important}" +
    "html.inc-locked body{overflow:hidden!important;padding:0!important;margin:0!important;background:" + bg + "!important}" +
    "#inc-gate{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:" + tile + " center/96px 72px," + bg + ";font-family:'EB Garamond',Georgia,serif;color:" + ink + "}" +
    "#inc-gate::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 46% 62% at 50% 52%,transparent 40%," + bg + " 100%);opacity:.85}" +
    "#inc-gate .ig-arch{position:relative;width:min(460px,88vw);height:min(600px,84vh);border-radius:230px 230px 0 0;overflow:hidden;border:1px solid " + ink + ";outline:1px solid " + ink + ";outline-offset:8px;box-shadow:0 30px 80px rgba(0,0,0,.5);background:" + bg + "}" +
    "#inc-gate .ig-ph{position:absolute;inset:0;background:url(https://images.unsplash.com/photo-1590929034342-fd0eb9c97fdd?w=1000&q=60&auto=format&fit=crop) center/cover;filter:grayscale(1) contrast(1.1) brightness(" + (lum ? ".95" : ".7") + ");animation:igz 30s ease-in-out infinite alternate}" +
    "#inc-gate .ig-ph::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 20%," + bg + " 78%)}" +
    "#inc-gate .ig-t{position:absolute;left:0;right:0;bottom:0;padding:0 34px 36px;text-align:center}" +
    "#inc-gate small{display:block;font:12px/1.3 'IM Fell English SC',Georgia,serif;letter-spacing:.2em;opacity:.75}" +
    "#inc-gate h1{margin:6px 0 4px;font:400 clamp(54px,12vw,86px)/1 'UnifrakturMaguntia',serif;color:" + ink + "}" +
    "#inc-gate p{margin:10px 0 20px;font:italic 17px/1.45 'IM Fell English',Georgia,serif;opacity:.9}" +
    "#inc-gate .ig-b{display:flex;gap:10px;justify-content:center}" +
    "#inc-gate a{display:inline-flex;align-items:center;justify-content:center;min-width:130px;height:40px;padding:0 18px;border:1px solid " + ink + ";font:15px/1 'IM Fell English SC',Georgia,serif;letter-spacing:.14em;text-decoration:none;color:" + ink + ";transition:all .2s}" +
    "#inc-gate a.on,#inc-gate a:hover{background:" + ink + ";color:" + bg + "}" +
    "#inc-gate .ig-w{position:absolute;inset:0;z-index:3;display:grid;grid-template-columns:repeat(5,1fr);pointer-events:none}" +
    "#inc-gate .ig-w i{background:" + tile + " center/96px 72px;animation:igo 1.6s cubic-bezier(.7,0,.2,1) forwards;animation-delay:calc(.12s * var(--k))}" +
    "@keyframes igo{to{transform:translateX(calc(var(--d) * 110%));opacity:0}}" +
    "@keyframes igz{to{transform:scale(1.1) translateY(-2%)}}" +
    "@media (prefers-reduced-motion:reduce){#inc-gate .ig-w{display:none}#inc-gate .ig-ph{animation:none}}";
  document.head.appendChild(css);
  var g = document.createElement("div");
  g.id = "inc-gate";
  g.innerHTML = '<div class="ig-arch"><div class="ig-ph"></div><div class="ig-w" aria-hidden="true"><i style="--k:2;--d:-1"></i><i style="--k:1;--d:-1"></i><i style="--k:0;--d:-1"></i><i style="--k:1;--d:1"></i><i style="--k:2;--d:1"></i></div>' +
    '<div class="ig-t"><small>Gran Bretagna magica · 1986</small><h1>Incantatio</h1>' +
    "<p>Tre mattoni in su, due di lato, e il muro si apre.<br>Per il resto basta un account ForumFree.</p>" +
    '<div class="ig-b"><a class="on" href="/?act=Login">Accedi</a><a href="https://accounts.forumfree.it/?act=Reg&amp;cid=1089982">Registrati</a></div></div></div>';
  b.appendChild(g);
})();
