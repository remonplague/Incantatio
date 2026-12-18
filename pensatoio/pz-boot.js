/* Incantatio - avvio (incantatiogdr.forumfree.it), "Il Pensatoio".
   Si carica per primo dal riquadro "in cima": tema (Nox/Lumos) e ingresso riservato:
   chi non ha un account vede solo il bacile, con la superficie ferma. */
(function () {
  var H = document.documentElement;
  H.classList.add("inc-skin", "pz");
  var t = null;
  try { t = JSON.parse(localStorage.getItem("incp:ed") || "null"); } catch (e) {}
  if (t !== "lumos" && t !== "nox") { try { t = JSON.parse(localStorage.getItem("inc:theme") || "null"); } catch (e) {} }
  H.classList.add(t === "lumos" ? "inc-lumos" : "inc-nox");
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy)/i.test(location.search)) return;
  H.classList.add("inc-locked");
  var lum = t === "lumos";
  var bg = lum ? "#f0f0f0" : "#050505", ink = lum ? "#101010" : "#f0f0f0", mute = lum ? "#5c5c5c" : "#8c8c8c",
    hair = lum ? "rgba(16,16,16,.16)" : "rgba(240,240,240,.16)", red = lum ? "#d0102c" : "#ff2a44",
    sil = lum ? "linear-gradient(180deg,#3a3a3a,#000 60%,#2c2c2c)" : "linear-gradient(180deg,#fff,#b8b8b8 48%,#f4f4f4 52%,#8d8d8d)",
    disp = "'Bodoni Moda','Cormorant Garamond',Didot,Georgia,serif", sc = "'Josefin Sans',Futura,'Century Gothic',sans-serif", body = "'EB Garamond',Garamond,Georgia,serif";
  var css = document.createElement("style");
  css.textContent =
    "html.inc-locked,html.inc-locked body{overflow:hidden!important;background:" + bg + "!important}" +
    "html.inc-locked body>*:not(#inc-gate){display:none!important}" +
    "#inc-gate{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;padding:20px;overflow:hidden;background:radial-gradient(1000px 620px at 50% 38%," + (lum ? "#fff" : "rgba(240,240,240,.08)") + ",transparent 66%)," + bg + ";color:" + ink + ";font-family:" + body + ";text-align:center}" +
    "#inc-gate::before{content:'';position:absolute;inset:0;opacity:" + (lum ? ".05" : ".08") + ";background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\");pointer-events:none}" +
    "#inc-gate .ig-w{position:relative;width:min(860px,100%)}" +
    "#inc-gate .ig-b0{position:relative;width:min(360px,70vw,42vh);aspect-ratio:1;margin:0 auto 18px}" +
    "#inc-gate .ig-in{position:absolute;inset:16%;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 50% 42%," + (lum ? "#fff,#c9c9c9 70%,#9a9a9a" : "#2a2a2a,#0a0a0a 68%,#000") + ");box-shadow:0 0 0 1px " + hair + ",0 0 0 12px " + bg + ",0 0 0 13px " + hair + ",0 50px 90px -40px rgba(0,0,0,.9),inset 0 0 70px " + (lum ? "rgba(0,0,0,.25)" : "rgba(0,0,0,.9)") + "}" +
    "#inc-gate .ig-sw{position:absolute;inset:-30%;background:conic-gradient(from 0deg," + (lum ? "transparent,rgba(0,0,0,.18),transparent 30%,rgba(0,0,0,.1),transparent 60%,rgba(0,0,0,.16),transparent" : "transparent,rgba(240,240,240,.22),transparent 30%,rgba(240,240,240,.12),transparent 60%,rgba(240,240,240,.18),transparent") + ");filter:blur(18px);animation:igs 26s linear infinite}" +
    "#inc-gate .ig-mist{position:absolute;inset:-20%;background:radial-gradient(closest-side at 36% 42%," + (lum ? "rgba(255,255,255,.9)" : "rgba(240,240,240,.2)") + ",transparent),radial-gradient(closest-side at 66% 62%," + (lum ? "rgba(255,255,255,.6)" : "rgba(240,240,240,.12)") + ",transparent);animation:igd 34s linear infinite}" +
    "#inc-gate .ig-in i.ig-dot{position:absolute;left:50%;top:50%;width:7px;height:7px;margin:-3.5px;border-radius:50%;background:" + red + ";box-shadow:0 0 18px 4px " + red + ";animation:igp 3.4s ease-in-out infinite}" +
    "#inc-gate svg{position:absolute;inset:0;width:100%;height:100%;fill:none;animation:igs 180s linear infinite reverse}" +
    "#inc-gate svg circle{stroke:" + hair + "}#inc-gate svg circle.r{stroke:" + red + ";stroke-dasharray:1 7;opacity:.7}" +
    "#inc-gate svg text{fill:" + mute + ";font:400 12.5px " + sc + ";letter-spacing:.42em}" +
    "#inc-gate .ig-k{display:flex;align-items:center;justify-content:center;gap:14px;color:" + mute + ";font:400 11.5px/1 " + sc + ";letter-spacing:.34em;text-transform:uppercase}" +
    "#inc-gate .ig-k::before,#inc-gate .ig-k::after{content:'';width:34px;height:2px;background:" + red + "}" +
    "#inc-gate h1{margin:14px 0 0;font:400 clamp(44px,9vw,96px)/.95 " + disp + ";letter-spacing:.1em;margin-right:-.1em;text-transform:uppercase;background:" + sil + ";-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:" + ink + "}" +
    "#inc-gate .ig-s{margin:10px 0 18px;color:" + ink + ";font:italic 400 clamp(20px,3.4vw,26px)/1.2 " + disp + "}" +
    "#inc-gate p{max-width:440px;margin:0 auto 26px;color:" + mute + ";font:400 17px/1.55 " + body + "}" +
    "#inc-gate .ig-a{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}" +
    "#inc-gate a{display:inline-flex;align-items:center;justify-content:center;min-width:150px;height:44px;padding:0 22px;border:1px solid " + hair + ";border-radius:999px;color:" + ink + ";font:400 12.5px/1 " + sc + ";letter-spacing:.26em;text-transform:uppercase;text-decoration:none;transition:.25s}" +
    "#inc-gate a.on{background:" + ink + ";border-color:" + ink + ";color:" + bg + "}" +
    "#inc-gate a:hover{border-color:" + red + ";box-shadow:0 0 26px -8px " + red + "}" +
    "#inc-gate .ig-f{margin-top:30px;color:" + mute + ";font:italic 400 14px/1.4 " + disp + ";opacity:.8}" +
    "@keyframes igs{to{transform:rotate(360deg)}}@keyframes igd{0%{transform:translate(-6%,-4%) rotate(0)}50%{transform:translate(5%,4%) rotate(180deg)}100%{transform:translate(-6%,-4%) rotate(360deg)}}" +
    "@keyframes igp{0%,100%{opacity:.35;transform:scale(.7)}50%{opacity:1;transform:scale(1.15)}}" +
    "@media (prefers-reduced-motion:reduce){#inc-gate svg,#inc-gate .ig-sw,#inc-gate .ig-mist,#inc-gate .ig-dot{animation:none}}";
  document.head.appendChild(css);
  var g = document.createElement("div");
  g.id = "inc-gate";
  g.innerHTML = '<div class="ig-w"><div class="ig-b0"><div class="ig-in"><i class="ig-sw"></i><i class="ig-mist"></i><i class="ig-dot"></i></div>' +
    '<svg viewBox="0 0 400 400" aria-hidden="true"><defs><path id="ig-rp" d="M200 200m-172 0a172 172 0 1 1 344 0a172 172 0 1 1-344 0"/></defs><circle cx="200" cy="200" r="196"/><circle class="r" cx="200" cy="200" r="186"/><circle cx="200" cy="200" r="150"/>' +
    '<text><textPath href="#ig-rp" textLength="1076" lengthAdjust="spacing">MEMORIA · PRAETERITORVM · QVOD · VIDISTI · MANET · MCMLXXXVI · </textPath></text></svg></div>' +
    '<div class="ig-k">Ministero della Magia · Gran Bretagna · 1986</div><h1>Incantatio</h1><div class="ig-s">Il bacile è fermo. I ricordi si aprono solo a chi ha un account.</div>' +
    "<p>Entra con il tuo account ForumFree per chinarti sul Pensatoio.</p>" +
    '<div class="ig-a"><a class="on" href="/?act=Login">Accedi</a><a href="https://accounts.forumfree.it/?act=Reg&amp;cid=1089982">Registrati</a></div>' +
    '<div class="ig-f">dove il 1986 non è mai finito</div></div>';
  b.appendChild(g);
})();
