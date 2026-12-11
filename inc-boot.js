/* Incantatio - avvio (incantatiogdr.forumfree.it), v9 "Il Pensatoio".
   Si carica per primo dal riquadro "in cima": tema (Nox/Lumos) e ingresso riservato:
   chi non ha un account vede solo il bacile del Pensatoio, con i ricordi chiusi dentro. */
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
  var bg = lum ? "#f3f2ee" : "#0b0c10", ink = lum ? "#1a1d23" : "#eef0f4", mute = lum ? "#6a707b" : "#8e95a3", sil = lum ? "#48536a" : "#d9e0ea", sil2 = lum ? "#8a93a3" : "#9ba6b8", hair = lum ? "rgba(36,44,60,.18)" : "rgba(196,208,228,.2)";
  var css = document.createElement("style");
  css.textContent =
    "html.inc-locked,html.inc-locked body{overflow:hidden!important;background:" + bg + "!important}" +
    "html.inc-locked body>*:not(#inc-gate){display:none!important}" +
    "#inc-gate{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;padding:20px;background:radial-gradient(900px 560px at 50% 30%," + (lum ? "rgba(255,255,255,.8)" : "rgba(176,196,230,.13)") + ",transparent 65%)," + bg + ";color:" + ink + ";font-family:'Cormorant Garamond',Garamond,Georgia,serif;text-align:center}" +
    "#inc-gate .ig-b0{position:relative;width:min(420px,78vw);aspect-ratio:1;margin:0 auto 26px}" +
    "#inc-gate .ig-in{position:absolute;inset:10%;border-radius:50%;overflow:hidden;box-shadow:0 0 0 1px " + sil2 + ",0 0 0 10px " + bg + ",0 0 0 11px " + hair + ",0 40px 90px -30px rgba(0,0,0,.8),inset 0 0 60px rgba(0,0,0,.6)}" +
    "#inc-gate .ig-ph{position:absolute;inset:0;background:url(https://images.unsplash.com/photo-1660991001601-6d89b1ec3bf2?w=900&q=60&auto=format&fit=crop) center/cover;filter:grayscale(1) brightness(.75)}" +
    "#inc-gate .ig-in::after{content:'';position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,transparent 30%,rgba(10,12,18,.7) 74%)}" +
    "#inc-gate .ig-mist{position:absolute;inset:-20%;background:radial-gradient(closest-side at 35% 40%,rgba(220,230,245,.3),transparent),radial-gradient(closest-side at 68% 64%,rgba(200,215,240,.2),transparent);mix-blend-mode:screen;animation:igd 36s linear infinite}" +
    "#inc-gate svg{position:absolute;inset:0;width:100%;height:100%;fill:none;animation:igs 160s linear infinite}" +
    "#inc-gate svg circle{stroke:" + hair + "}#inc-gate svg text{fill:" + sil2 + ";font:600 13px 'Cinzel',Georgia,serif;letter-spacing:.3em}" +
    "#inc-gate small{display:block;color:" + mute + ";font:600 11px/1.3 'Cinzel',Georgia,serif;letter-spacing:.22em;text-transform:uppercase}" +
    "#inc-gate h1{margin:10px 0 0;font:italic 300 clamp(64px,13vw,104px)/.9 'Cormorant Garamond',Garamond,Georgia,serif;color:" + ink + "}" +
    "#inc-gate .ig-s{margin:4px 0 14px;color:" + sil2 + ";font:400 clamp(30px,6vw,42px)/1 'Mrs Saint Delafield',cursive}" +
    "#inc-gate p{max-width:440px;margin:0 auto 22px;color:" + mute + ";font:italic 19px/1.45 'Cormorant Garamond',Georgia,serif}" +
    "#inc-gate .ig-a{display:flex;gap:10px;justify-content:center}" +
    "#inc-gate a{display:inline-flex;align-items:center;justify-content:center;min-width:140px;height:42px;padding:0 20px;border:1px solid " + hair + ";border-radius:999px;color:" + ink + ";font:600 12px/1 'Cinzel',Georgia,serif;letter-spacing:.14em;text-transform:uppercase;text-decoration:none;transition:.2s}" +
    "#inc-gate a.on{background:" + sil + ";border-color:" + sil + ";color:" + bg + "}#inc-gate a:hover{border-color:" + sil2 + "}" +
    "@keyframes igs{to{transform:rotate(360deg)}}@keyframes igd{0%{transform:translate(-6%,-4%) rotate(0)}50%{transform:translate(5%,4%) rotate(180deg)}100%{transform:translate(-6%,-4%) rotate(360deg)}}" +
    "@media (prefers-reduced-motion:reduce){#inc-gate svg,#inc-gate .ig-mist{animation:none}}";
  document.head.appendChild(css);
  var g = document.createElement("div");
  g.id = "inc-gate";
  g.innerHTML = '<div><div class="ig-b0"><div class="ig-in"><div class="ig-ph"></div><i class="ig-mist"></i></div>' +
    '<svg viewBox="0 0 400 400" aria-hidden="true"><defs><path id="ig-rp" d="M200 200m-178 0a178 178 0 1 1 356 0a178 178 0 1 1-356 0"/></defs><circle cx="200" cy="200" r="197"/><circle cx="200" cy="200" r="161"/><text><textPath href="#ig-rp" textLength="1112" lengthAdjust="spacing">MEMORIA · RICORDO · MCMLXXXVI · INCANTATIO · ARGENTO VIVO · PENSATOIO · NOX · LUMOS · </textPath></text></svg></div>' +
    "<small>Gran Bretagna magica · 1986</small><h1>Incantatio</h1><div class=\"ig-s\">i ricordi del 1986</div>" +
    "<p>I ricordi di questo Pensatoio si aprono solo a chi ha un account ForumFree.</p>" +
    '<div class="ig-a"><a class="on" href="/?act=Login">Accedi</a><a href="https://accounts.forumfree.it/?act=Reg&amp;cid=1089982">Registrati</a></div></div>';
  b.appendChild(g);
})();
