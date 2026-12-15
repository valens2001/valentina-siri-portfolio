/* a drawn arrow: phones would otherwise show ↗ as an emoji */
const ARR = `<svg class="arr" viewBox="0 0 10 10" aria-hidden="true"><path d="M2.2 7.8 7.6 2.4M3.4 2.2h4.4v4.4" fill="none" stroke="currentColor" stroke-width="1.1"/></svg>`;
/* Funcionamiento de la página (animaciones, filtros, idiomas, páginas de proyecto).
   Normalmente no hace falta tocar este archivo: el contenido está en content.js */
{

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = s => document.querySelector(s);
const grid = $("#grid"), nm = $("#nm"), word = $("#word"), slot = $("#slot"), bar = $("#bar"), filtersEl = $("#filters"), together = $("#together");
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const tr = v => (v && typeof v === "object") ? (v[lang] ?? v.en ?? "") : (v ?? "");

/* language: remembered per visitor, otherwise follows the browser */
let lang = "en";
try { lang = localStorage.getItem("vs-lang") || ""; } catch (e) {}
if (lang !== "en" && lang !== "es") lang = (navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en";

word.innerHTML = [...NAME].map((c,k) => `<span class="ch" style="--k:${k}"><i>${c === " " ? "&nbsp;" : esc(c)}</i></span>`).join("");

/* cards: image only; title + detail on hover.
   The Work page for one service shows its own list (SERVICE_ITEMS): project cards, and videos that play right there. */
function workCard(w, i, href){
  const media = w.mp4
    ? `<video src="${esc(w.mp4)}" poster="img/${esc(w.img)}.jpg" muted loop playsinline preload="metadata"></video>`
    : `<img src="img/${esc(w.img)}.jpg" alt="" loading="lazy">`;
  return `<a class="card" href="${esc(href || w.url)}" data-i="${i}" data-ar="${w.ar}"${w.vid && !href ? ` data-vid="${esc(w.vid)}"` : ""}>
    <div class="thumb" style="aspect-ratio:${w.ar}">${media}
      <div class="over">${href
        ? `<span class="tags">${String(tr(w.s)).split("/").map(t => `<span>${esc(t.trim())}</span>`).join("")}</span>` // service pages: the tags as labels; the name is under the picture
        : `<b>${esc(tr(w.t))}</b><small>${esc(tr(w.s))}</small>`}</div>
    </div>${href ? `<div class="vmore"><span>${esc(tr(w.t))}</span><b>${esc(UI[lang].seeProject)} <i aria-hidden="true">→︎</i></b></div>` : ""}</a>`;
}
function videoCard(it){
  let media, w, h, title, more;
  if (it.loc) { // a video from the Motion list whose file is here
    const wk = WORKS.find(x => x.img === it.loc);
    w = wk.lw; h = wk.lh; title = tr(wk.t); more = it.more || "#p-" + wk.img;
    media = `<video src="img/p/videos/${esc(wk.local)}" poster="img/p/videos/${esc(wk.local.replace(/\.\w+$/, "-poster.jpg"))}" controls playsinline preload="none"></video>`;
  } else if (it.vid) { // an Adobe video from the Motion list
    const i = WORKS.findIndex(x => x.img === it.vid), wk = WORKS[i];
    [w, h] = VIDEO_SIZE[wk.img] || [16, 9];
    media = videoTile(wk.vid, w, h, `img/${wk.img}.jpg`, "row");
    title = tr(wk.t); more = it.more || "#p-" + wk.img;
  } else {
    w = it.w; h = it.h; title = tr(it.t); more = it.more;
    media = `<video src="img/p/${esc(it.v)}" poster="img/p/${esc(it.v.replace(/\.\w+$/, "-poster.jpg"))}" controls playsinline preload="none"></video>`;
  }
  return `<div class="card vcard" data-ar="${w}/${h}"><div class="thumb${w > h ? " wide" : ""}" style="aspect-ratio:${w}/${h}">${media}</div>
    <a class="vmore" href="${esc(more)}" aria-label="${esc(title)} — ${esc(UI[lang].more)}" title="${esc(UI[lang].more)}"><span>${esc(title)}</span><b>${esc(UI[lang].seeProject)} <i aria-hidden="true">→︎</i></b></a></div>`;
}
/* a picture from a project, its title and a "+", opening that part of the project */
function photoCard(it){
  return `<a class="card pcard" href="${esc(it.link)}" data-ar="4/3" aria-label="${esc(tr(it.t))}">
    <div class="thumb" style="aspect-ratio:4/3"><img src="img/p/${esc(it.ph)}" alt="" loading="lazy"></div>
    <div class="vmore"><span>${esc(tr(it.t))}</span><b>${esc(UI[lang].seeProject)} <i aria-hidden="true">→︎</i></b></div></a>`;
}
/* a carousel of a project's photos: moves on by itself every few seconds, arrows to move it by hand */
function carouselCard(it){
  const pics = Array.from({length: it.n}, (_, k) => `<img src="img/ai/${esc(it.photos)}/${k + 1}.jpg" alt="" loading="lazy" width="1080" height="1350">`).join("");
  return `<div class="card pcard carousel" data-ar="4/5" data-i="0">
    <div class="thumb" style="aspect-ratio:4/5"><a class="ctrack" href="${esc(it.link)}" aria-label="${esc(tr(it.t))}">${pics}</a>
      <button class="cbtn prev" type="button" aria-label="${lang === "es" ? "Anterior" : "Previous"}">←</button>
      <button class="cbtn next" type="button" aria-label="${lang === "es" ? "Siguiente" : "Next"}">→︎</button></div>
    <a class="vmore" href="${esc(it.link)}"><span>${esc(tr(it.t))}</span><b>${esc(UI[lang].seeProject)} <i aria-hidden="true">→︎</i></b></a></div>`;
}
function carGo(c, step){
  const tr8 = c.querySelector(".ctrack"), imgs = tr8.children;
  if (!imgs.length) return;
  const w = imgs[0].getBoundingClientRect().width + 6;
  const fit = Math.max(1, Math.floor((tr8.parentElement.clientWidth + 6) / w)); // how many show at once
  const last = Math.max(0, imgs.length - fit);
  let i = +c.dataset.i + step;
  if (i > last) i = 0; else if (i < 0) i = last; // round and round
  c.dataset.i = i;
  tr8.style.transform = `translateX(${-i * w}px)`;
}
grid.addEventListener("click", e => {
  const b = e.target.closest(".cbtn"); if (!b) return;
  e.preventDefault();
  const c = b.closest(".carousel"); c.dataset.t = Date.now(); // touched: wait a while before moving on by itself
  carGo(c, b.classList.contains("next") ? 1 : -1);
});
setInterval(() => document.querySelectorAll("#grid .carousel").forEach(c => {
  if (c.matches(":hover") || Date.now() - (+c.dataset.t || 0) < 6000 || reduce) return;
  const r = c.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
  carGo(c, 1);
}), 3000);
addEventListener("resize", () => document.querySelectorAll("#grid .carousel").forEach(c => carGo(c, 0)));
let cards = [], cardSet = "";
function buildCards(set){
  if (set === cardSet) return;
  cardSet = set;
  if (!set) grid.innerHTML = WORKS.map((w, i) => workCard(w, i)).join("");
  else grid.innerHTML = (SERVICE_ITEMS[set] || []).map(it => it.photos ? carouselCard(it) : it.ph ? photoCard(it) : it.p ? workCard(WORKS.find(x => x.img === it.p), WORKS.findIndex(x => x.img === it.p), it.link || "#p-" + it.p) : videoCard(it)).join("");
  cards = [...grid.querySelectorAll(".card")];
  grid.classList.toggle("uni", !!set); // a service page is an even grid: every tile the same shape
  grid.dataset.set = set || ""; // styles.css gives some services their own tile shape
  ncols = 0;
  grid.querySelectorAll("video:not([controls])").forEach(v => vio.observe(v));
}
/* only one video plays at a time */
grid.addEventListener("play", e => {
  grid.querySelectorAll("video[controls]").forEach(v => { if (v !== e.target) v.pause(); });
  if (e.target.controls) e.target.closest(".thumb")?.classList.add("on"); // once playing, the whole frame shows, nothing cut off
}, true);

/* masonry: each card goes to the shortest column, so the wall reads left to right, then down */
let ncols = 0;
function layout(force){
  const n = innerWidth <= 420 ? 1 : innerWidth <= 700 ? 2 : 3;
  if (n === ncols && !force) return;
  ncols = n;
  if (cardSet) { grid.replaceChildren(...cards); return; } // even grid, laid out by CSS
  const cols = Array.from({length:n}, () => { const c = document.createElement("div"); c.className = "col"; return c; });
  const h = new Array(n).fill(0);
  cards.forEach(c => {
    if (c.hidden) { cols[0].appendChild(c); return; }
    const [a,b] = c.dataset.ar.split("/").map(Number);
    const k = h.indexOf(Math.min(...h));
    cols[k].appendChild(c); h[k] += b / a + 0.05;
  });
  grid.replaceChildren(...cols);
}

/* videos play only while on screen */
const vio = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target;
  if (e.isIntersecting && !reduce) { const pr = v.play(); if (pr) pr.catch(() => {}); } else v.pause();
}), {threshold: 0.15});

/* cascade reveal, strictly one card at a time, every time a card comes into view (scrolling down or up).
   Cards waiting to appear sit in a queue; the nearest to the edge they come in from goes first,
   left to right within a row. A card leaving the screen resets, so it plays again next time. */
let queue = [], timer = null;
function key(el){
  const r = el.getBoundingClientRect();
  const fromTop = el.dataset.from === "top";
  return [fromTop ? -Math.round(r.bottom / 60) : Math.round(r.top / 60), r.left];
}
function pump(){
  if (!queue.length) { timer = null; return; }
  queue.sort((a,b) => { const x = key(a), y = key(b); return (x[0] - y[0]) || (x[1] - y[1]); });
  const el = queue.shift();
  el.classList.add("in");
  timer = setTimeout(pump, queue.length > 5 ? 60 : 140); // catches up if you scroll fast
}
const io = new IntersectionObserver(es => {
  es.forEach(e => {
    const el = e.target;
    if (e.isIntersecting) {
      if (!el.classList.contains("in") && !queue.includes(el)) queue.push(el);
    } else {
      queue = queue.filter(q => q !== el);
      el.classList.remove("in");
      const top = e.rootBounds ? e.rootBounds.top : 0;
      el.dataset.from = e.boundingClientRect.bottom <= top + 1 ? "top" : "bottom"; // it will come back from where it left
    }
  });
  if (queue.length && !timer) timer = setTimeout(pump, 0);
}, {rootMargin: "0px 0px -4% 0px", threshold: 0});
function reveal(){
  queue = []; clearTimeout(timer); timer = null;
  cards.forEach(c => { c.classList.remove("in"); c.dataset.from = "bottom"; io.unobserve(c); });
  if (reduce) { cards.forEach(c => c.classList.add("in")); return; }
  requestAnimationFrame(() => cards.forEach(c => { if (!c.hidden) io.observe(c); }));
}

/* edge to edge: size a line of type so it spans the full screen width */
function spanWidth(el){
  el.style.fontSize = "100px";
  const px = 100 * document.documentElement.clientWidth / el.scrollWidth;
  el.style.fontSize = px.toFixed(2) + "px";
  return px;
}
let bigPx = 100;
function fit(){
  bigPx = spanWidth(word);
  slot.style.height = (bigPx * 0.92) + "px";
  spanWidth(together);
}

/* scroll: the name stays put until the work reaches its base, then the work pushes it up into the bar */
let docked = true, introDone = true;
document.body.classList.add("intro-done");
function skipIntro(){
  if (introDone) return;
  introDone = true; docked = true;
  document.body.classList.add("intro-done");
}
const worksEl = $("#works"), credit = $("#credit");
function place(){
  const small = 30, barY = innerWidth <= 700 ? 28 : 30;
  const barH = bar.offsetHeight;
  const homeY = slot.offsetTop + slot.offsetHeight / 2;
  const restBottom = homeY + bigPx * 0.5;
  let p = 1;
  if (!docked) {
    const worksTop = worksEl.offsetTop - scrollY;
    p = Math.min(1, Math.max(0, (restBottom - worksTop) / (restBottom - barH)));
  }
  const y = homeY + (barY - homeY) * p;
  const s = 1 + (small / bigPx - 1) * p;
  nm.style.transform = `translate(-50%, -50%) translateY(${y}px) scale(${s})`;
  credit.style.setProperty("--co", Math.max(0, 1 - p * 4).toFixed(3));
  document.body.classList.toggle("scrolling", p > 0);
  bar.classList.toggle("show", p > 0.92);
  /* once the name reaches the bar, the title card is removed: scrolling up now stops at the first row of work */
  if (!docked && p >= 1 && !introDone) {
    introDone = true; docked = true;
    const before = grid.getBoundingClientRect().top;
    document.body.classList.add("intro-done");
    const after = grid.getBoundingClientRect().top;
    scrollTo({top: Math.max(0, scrollY + after - before), behavior: "instant"});
  }
}
addEventListener("scroll", () => requestAnimationFrame(place), {passive:true});
addEventListener("resize", () => { fit(); checkBar(); place(); layout(); fitInfo(); });
document.fonts && document.fonts.ready.then(fitInfo);
document.querySelector(".me").addEventListener("load", fitInfo);

/* entrance: wait for the serif, then the letters melt into shape; scrolling unlocks once the name is formed */
let started = false;
const blurEl = document.getElementById("gooBlur");
function block(e){ e.preventDefault(); }
function blockKeys(e){ if (["ArrowDown","ArrowUp","PageDown","PageUp"," ","Home","End"].includes(e.key)) e.preventDefault(); }
function unlock(){
  document.documentElement.classList.remove("locked");
  removeEventListener("wheel", block, {passive:false});
  removeEventListener("touchmove", block, {passive:false});
  removeEventListener("keydown", blockKeys);
}
function start(){
  if (started) return; started = true;
  fit(); place();
  nm.classList.add("go"); document.body.classList.add("ready");
  document.documentElement.classList.remove("locked");
}
(document.fonts ? document.fonts.load(`400 100px "Instrument Serif"`).then(() => document.fonts.ready) : Promise.resolve()).then(start, start);
setTimeout(start, 1800);

/* routes: home, #graphic-design, #motion, #about */
let active = null; // no filter selected = everything in the section
function renderFilters(route){
  const keep = filtersEl.scrollLeft;
  filtersEl.innerHTML = route && route.filters ? route.filters.map(([k,l]) => `<button class="pill" type="button" data-f="${k}" aria-pressed="${k === active}">${esc(tr(l))}</button>`).join("") : "";
  filtersEl.scrollLeft = keep;
  // on a phone the row scrolls sideways: bring the chosen filter into view
  const on = filtersEl.querySelector('[aria-pressed="true"]');
  if (on && filtersEl.scrollWidth > filtersEl.clientWidth) filtersEl.scrollTo({left: on.offsetLeft - (filtersEl.clientWidth - on.offsetWidth) / 2, behavior: "instant"});
}
function applyFilter(route){
  buildCards(route && route.svc && active && SERVICE_ITEMS[active] ? active : "");
  if (!cardSet) cards.forEach(c => {
    const w = WORKS[+c.dataset.i];
    c.hidden = route && route.svc ? false
      : !(!route || !route.d || (w.d === route.d && (!active || w.f.includes(active))));
  });
  layout(true);
  reveal();
}
function checkBar(){} // the bar no longer changes shape: filters sit above the work, not in the bar
let lastView = "home";
const routeParts = () => location.hash.slice(1).split("/");
function applyRoute(){
  const [key, sub] = routeParts();
  const pslug = key.startsWith("p-") && PROJECTS[key.slice(2)] ? key.slice(2) : null;
  const route = ROUTES[key] || null;
  const view = pslug ? "project" : route ? route.view : "home";
  if (view !== lastView) active = null;
  if (route && route.svc) active = sub && route.filters.some(f => f[0] === sub) ? sub : null;
  if (view !== "home") skipIntro(); // the big title card only ever shows on a first visit to the home page
  docked = view !== "home" || introDone;
  document.body.dataset.view = view;
  if (!pslug) { document.body.classList.remove("light"); document.querySelectorAll("#pbody video").forEach(v => v.pause()); }
  document.querySelectorAll(".pills .pill").forEach(a => a.setAttribute("aria-current", a.dataset.route === key || (pslug !== null && a.dataset.route === "graphic-design")));
  renderFilters(route);
  if (view !== "about" && view !== "project") applyFilter(route);
  if (pslug) {
    renderProject(pslug);
    // each visit opens on the filter its link asks for (#p-crudda/pistacho), or on "All"
    pfilter = sub && (PROJECTS[pslug].filters || []).some(f => f[0] === sub) ? sub : null;
    applyPFilter();
    if (sub && sub[0] === "@") setTimeout(() => {
      const a = document.querySelector(`#pbody [data-anchor="${CSS.escape(sub.slice(1))}"]`);
      if (a) scrollTo({top: a.getBoundingClientRect().top + scrollY - bar.offsetHeight - 30, behavior: "instant"});
    }, 60);
  }
  const spot = HOME_SPOTS[key] ? key : null;
  if (view === "home" && !spot) homeShow(); else homeHide();
  if (spot) { history.replaceState(null, "", location.pathname); goSpot(spot); }
  else if (view !== lastView || pslug) scrollTo({top: 0, behavior: "instant"});
  lastView = view;
  fit(); checkBar(); place(); fitInfo();
}
filtersEl.addEventListener("click", e => {
  const b = e.target.closest("[data-f]"); if (!b) return;
  active = active === b.dataset.f ? null : b.dataset.f; // clicking the selected filter again clears it
  const route = ROUTES[routeParts()[0]];
  if (route && route.svc) history.replaceState(null, "", "#work" + (active ? "/" + active : ""));
  renderFilters(route); applyFilter(route); checkBar(); place();
});
document.querySelectorAll(".pills .pill").forEach(a => a.addEventListener("click", e => {
  if (location.hash === "#" + a.dataset.route) { e.preventDefault(); history.pushState(null, "", location.pathname); applyRoute(); }
}));
addEventListener("hashchange", applyRoute);
$("#menu").addEventListener("click", () => { const o = bar.classList.toggle("open"); $("#menu").setAttribute("aria-expanded", o); });
$("#pills").addEventListener("click", () => { bar.classList.remove("open"); $("#menu").setAttribute("aria-expanded", "false"); });
$("#brand").addEventListener("click", e => { e.preventDefault(); nm.click(); });
nm.addEventListener("click", e => {
  e.preventDefault();
  skipIntro();
  if (location.hash) { history.pushState(null, "", location.pathname); applyRoute(); }
  else { place(); scrollTo({top: 0, behavior: reduce ? "auto" : "smooth"}); }
});

/* ---- project pages ---- */
WORKS.forEach(w => {
  if (PROJECTS[w.img]) return;
  if (w.local) PROJECTS[w.img] = {bg: "dark", tint: "", desc: w.desc || "", items: [["../videos/" + w.local, w.lw, w.lh]]};
  else if (w.vid) { const [vw, vh] = VIDEO_SIZE[w.img] || [16, 9]; PROJECTS[w.img] = {bg: "dark", tint: "", desc: w.desc || "", items: [["adobe", w.vid, vw, vh]]}; }
});
let curProject = null;
const workOf = slug => WORKS.find(w => w.img === slug);
const pio = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("in", e.isIntersecting)), {rootMargin: "0px 0px -6% 0px"}); // comes in again each time
function videoTile(vid, w, h, poster, extra){
  const tall = h / w > 1.4 && extra === "single";
  return `<button class="pv${tall ? " tall" : ""}" data-play="${esc(vid)}" style="aspect-ratio:${w}/${h}" aria-label="${esc(UI[lang].watch)}">${poster ? `<img src="${esc(poster)}" alt="" loading="lazy">` : ""}<span class="play" aria-hidden="true"></span></button>`;
}
/* one picture or video of a project page. it = ["file.jpg", width, height] (sizes optional) */
const isVid = f => /\.(mp4|webm|mov)$/i.test(f);
function media(it, slug, single){
  let [f, w, h, alt] = Array.isArray(it) ? it : [it];
  if (alt && alt[lang]) f = alt[lang]; // a version of the picture with its text in the page's language
  const src = `img/p/${slug}/${f}`;
  const dims = w && h ? ` width="${w}" height="${h}"` : "";
  // a tall video on its own is kept within one screen height, so it can be seen whole
  const cap = single && isVid(f) && w && h && h / w > 1.05 ? ` style="max-width:min(100%,calc(92svh * ${(w / h).toFixed(4)}))"` : "";
  if (isVid(f)) {
    const poster = src.replace(/\.\w+$/, "-poster.jpg");
    // pieces made from GIFs just play on a loop; real videos get controls
    if (/-anim\.\w+$/.test(f)) return `<div class="pm pvid anim"${cap}><video src="${esc(src)}" poster="${esc(poster)}"${dims} muted loop playsinline preload="none" crossorigin="anonymous"></video></div>`;
    return `<div class="pm pvid"${cap}><video src="${esc(src)}" poster="${esc(poster)}"${dims} muted loop playsinline preload="none" crossorigin="anonymous"></video>
      <div class="vc"><button class="vb pp" type="button" aria-label="Play / pause"><span></span></button><input class="seek" type="range" min="0" max="1000" value="0" step="1" aria-label="Seek"><span class="vt">0:00</span><button class="vb snd" type="button" aria-pressed="false" aria-label="Sound"><span></span></button></div></div>`;
  }
  return `<div class="pm"${cap}><img src="${esc(src)}"${dims} alt="" loading="lazy" decoding="async" crossorigin="anonymous"></div>`;
}
/* no line ends with a single word left alone: the last two words of each paragraph stay together */
const keep2 = s => String(s).split("\n").map(p => p.replace(/\s+(\S+)\s*$/, "\u00a0$1")).join("\n");
let pfilter = null;
function renderProject(slug){
  if (curProject !== slug) pfilter = null;
  curProject = slug;
  const w = workOf(slug), P = PROJECTS[slug];
  $("#ptitle").textContent = tr(w.t);
  $("#psub").innerHTML = String(tr(w.s)).split("/").map(t => `<span>${esc(t.trim())}</span>`).join("");
  $("#pdesc").textContent = keep2(tr(P.desc || ""));
  $("#pfil").innerHTML = (P.filters || []).length ? [["", UI[lang].all], ...P.filters].map(([k, l]) => `<button class="pill" type="button" data-pf="${esc(k)}" aria-pressed="${(pfilter ?? "") === k}">${esc(tr(l))}</button>`).join("") : "";
  let g = "";
  $("#pbody").innerHTML = P.items.map(b => {
    if (b[0] === "g") { g = b[1]; return ""; }
    const ga = g ? ` data-g="${esc(g)}"` : "";
    if (Array.isArray(b[0])) return `<div class="prow pr"${ga}>${b.map(x => `<div style="--f:${x[1] && x[2] ? (x[1] / x[2]).toFixed(4) : 1}">${media(x, slug, false)}</div>`).join("")}</div>`;
    if (b[0] === "t") return `<h2 class="pt pr"${ga}${b[2] ? ` data-anchor="${esc(b[2])}"` : ""}>${esc(keep2(tr(b[1])))}</h2>`;
    if (b[0] === "a") return `<span class="anchor"${ga} data-anchor="${esc(b[1])}"></span>`;
    if (b[0] === "adobe") return `<div class="pr"><div class="pm" style="max-width:min(100%,calc(86svh * ${(b[2] / b[3]).toFixed(4)}))">${videoTile(b[1], b[2], b[3], `img/${slug}.jpg`, "row")}</div></div>`;
    return `<div class="pr"${ga}>${media(b, slug, true)}</div>`;
  }).join("");
  applyPFilter();
  const isV = x => x.vid || x.local;
  const order = WORKS.filter(x => isV(w) ? isV(x) : x.d === "gd").map(x => x.img);
  const next = order[(order.indexOf(slug) + 1) % order.length];
  $("#pnext").href = "#p-" + next;
  $("#pnextT").textContent = tr(workOf(next).t); // read by screen readers; the pictures show the project
  // a few small pictures of the next project
  const pics = (workOf(next).vid || workOf(next).local) ? [] : PROJECTS[next].items.filter(x => x[0] !== "t" && x[0] !== "g" && x[0] !== "a").flatMap(x => Array.isArray(x[0]) ? x : [x]).map(x => Array.isArray(x) ? x[0] : x)
    .map(f => isVid(f) ? f.replace(/\.\w+$/, "-poster.jpg") : f).slice(0, 4);
  $("#pnextI").innerHTML = (workOf(next).vid || workOf(next).local)
    ? WORKS.filter(x => x.vid || x.local).slice(0).sort((a, b) => (a.img === next ? -1 : b.img === next ? 1 : 0)).slice(0, 4).map(x => `<img src="img/${esc(x.img)}.jpg" alt="" loading="lazy">`).join("")
    : pics.map(f => `<img src="img/p/${esc(next)}/${esc(f)}" alt="" loading="lazy">`).join("");
  document.querySelectorAll("#pbody .pr").forEach(el => reduce ? el.classList.add("in") : pio.observe(el));
  document.querySelectorAll("#pbody video").forEach(v => pvio.observe(v));
  document.querySelectorAll("#pbody img, #pbody video").forEach(m => {
    const go = () => sample(m);
    if (m.tagName === "IMG") { m.complete && m.naturalWidth ? go() : m.addEventListener("load", go, {once: true}); }
    else { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => sample(m, im); im.src = m.poster; }
  });
  setTheme(P);
}
/* project filters: show one part of the project; clicking the selected one again shows everything */
function applyPFilter(){
  document.querySelectorAll("#pbody [data-g]").forEach(el => { el.hidden = pfilter !== null && el.dataset.g !== pfilter; });
  document.querySelectorAll("#pfil [data-pf]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.pf === (pfilter ?? ""))));
  document.querySelectorAll("#pbody [hidden] video").forEach(v => v.pause());
}
document.addEventListener("click", e => {
  const b = e.target.closest("#pfil [data-pf]"); if (!b) return;
  const k = b.dataset.pf || null;
  pfilter = pfilter === k ? null : k;
  applyPFilter(); requestAnimationFrame(follow);
});
/* videos play only while on screen */
const pvio = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target;
  if (e.isIntersecting) { if (v.preload === "none") v.preload = "auto"; if (!v.closest(".held")) v.play().catch(() => {}); }
  else v.pause();
}), {rootMargin: "200px 0px"});
const fmt = t => isFinite(t) ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}` : "0:00";
document.addEventListener("click", e => {
  const b = e.target.closest("#pbody .vb"); if (!b) return;
  const box = b.closest(".pvid"), v = box.querySelector("video");
  if (b.classList.contains("pp")) {
    if (v.paused) { box.classList.remove("held"); v.play().catch(() => {}); } else { box.classList.add("held"); v.pause(); } // "held" = paused by hand, so scrolling won't restart it
    return;
  }
  const on = v.muted; // turning one on mutes every other video
  document.querySelectorAll("#pbody video").forEach(x => { x.muted = true; x.parentElement.querySelector(".snd")?.setAttribute("aria-pressed", "false"); });
  v.muted = !on; b.setAttribute("aria-pressed", String(on));
  if (on && v.paused) { box.classList.remove("held"); v.play().catch(() => {}); }
});
document.addEventListener("input", e => {
  const r = e.target.closest("#pbody .seek"); if (!r) return;
  const v = r.closest(".pvid").querySelector("video");
  if (v.duration) v.currentTime = r.value / 1000 * v.duration;
});
["timeupdate", "play", "pause", "loadedmetadata"].forEach(ev => document.addEventListener(ev, e => {
  const v = e.target; if (!(v instanceof HTMLVideoElement) || !v.closest("#pbody")) return;
  const box = v.closest(".pvid");
  box.classList.toggle("playing", !v.paused);
  const r = box.querySelector(".seek"); if (!r) return;
  if (v.duration && document.activeElement !== r) { r.value = Math.round(v.currentTime / v.duration * 1000); }
  r.style.setProperty("--p", (r.value / 10) + "%");
  box.querySelector(".vt").textContent = fmt(v.currentTime) + " / " + fmt(v.duration);
}, true));

/* ---- page colour: a near-white or near-black, tinted with the colours of whatever is on screen ---- */
const hex2rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
function rgb2hsl([r, g, b]){
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}
let theme = null;
function tint(rgb){
  if (!theme.tint) return theme.bg === "dark" ? "#000" : "#fff";
  let [h, s] = rgb2hsl(rgb);
  const [bh, bs] = rgb2hsl(hex2rgb(theme.tint));
  if (s < .12) { h = bh; s = bs; } // greys take the project's own colour
  return theme.bg === "dark"
    ? `hsl(${h.toFixed(0)} ${(Math.min(s, .6) * 38).toFixed(1)}% 7%)`
    : `hsl(${h.toFixed(0)} ${(Math.min(s, .7) * 45).toFixed(1)}% 94%)`;
}
function setTheme(P){
  theme = P;
  document.body.classList.toggle("light", P.bg === "light");
  document.body.style.setProperty("--pbg", tint(hex2rgb(P.tint || "#000000")));
  requestAnimationFrame(follow);
}
const cv = document.createElement("canvas"); cv.width = cv.height = 12;
const cx = cv.getContext("2d", {willReadFrequently: true});
function sample(el, src){
  try {
    cx.clearRect(0, 0, 12, 12); cx.drawImage(src || el, 0, 0, 12, 12);
    const d = cx.getImageData(0, 0, 12, 12).data; let r = 0, g = 0, b = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 128) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
    if (n) el.closest(".pm").dataset.rgb = [r / n, g / n, b / n].map(Math.round).join(",");
  } catch (e) {} // a picture from another site can't be read; the project colour stays
  follow();
}
function follow(){
  if (document.body.dataset.view !== "project" || !theme) return;
  const mid = innerHeight / 2;
  const row = [...document.querySelectorAll("#pbody .pr")].find(el => { const r = el.getBoundingClientRect(); return r.top <= mid && r.bottom >= mid; });
  const cs = row ? [...row.querySelectorAll(".pm[data-rgb]")].map(m => m.dataset.rgb.split(",").map(Number)) : [];
  const rgb = cs.length ? [0, 1, 2].map(k => cs.reduce((a, c) => a + c[k], 0) / cs.length) : hex2rgb(theme.tint || "#000000");
  document.body.style.setProperty("--pbg", tint(rgb));
}
addEventListener("scroll", () => requestAnimationFrame(follow), {passive: true});
/* play an Adobe video inside its tile. Where the page may not show other sites
   (like this preview), offer to open it in a new tab instead. */
const embedUrl = vid => `https://www-ccv.adobe.io/v1/player/ccv/${encodeURIComponent(vid)}/embed?bgcolor=%23191919&lazyLoading=false&api_key=BehancePro2View`;
function play(tile){
  const vid = tile.dataset.play;
  if (tile.querySelector("iframe,.out")) return;
  const fallback = () => {
    tile.querySelector("iframe")?.remove();
    if (!tile.querySelector(".out")) tile.insertAdjacentHTML("beforeend", `<a class="out" href="${esc(embedUrl(vid))}" target="_blank" rel="noopener">${esc(UI[lang].watch)}</a>`);
  };
  const onBlock = e => { if (String(e.blockedURI || "").includes("ccv.adobe.io")) { fallback(); document.removeEventListener("securitypolicyviolation", onBlock); } };
  document.addEventListener("securitypolicyviolation", onBlock);
  const f = document.createElement("iframe");
  f.src = embedUrl(vid); f.allow = "autoplay; fullscreen"; f.allowFullscreen = true; f.title = "Video";
  tile.appendChild(f);
}
document.addEventListener("click", e => {
  const t = e.target.closest("[data-play]");
  if (t && !e.target.closest(".out")) { e.preventDefault(); play(t); }
});
/* video cards in the grid open a pop-up player */
const lb = $("#lb"), lbin = $("#lbin");
let lastFocus = null;
function openVideo(w){
  const [vw, vh] = VIDEO_SIZE[w.img] || [16, 9];
  lb.style.setProperty("--mw", Math.round(Math.min(1200, 84 * innerHeight / 100 * vw / vh)) + "px");
  lbin.innerHTML = videoTile(w.vid, vw, vh, `img/${w.img}.jpg`, "row");
  lastFocus = document.activeElement;
  lb.hidden = false; document.documentElement.style.overflow = "hidden";
  $("#lbx").focus();
}
function closeVideo(){
  lb.hidden = true; lbin.innerHTML = ""; document.documentElement.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}
grid.addEventListener("click", e => {
  const c = e.target.closest(".card[data-vid]"); if (!c) return;
  e.preventDefault(); openVideo(WORKS[+c.dataset.i]);
});
$("#lbx").addEventListener("click", closeVideo);
lb.addEventListener("click", e => { if (e.target === lb) closeVideo(); });
addEventListener("keydown", e => { if (e.key === "Escape" && !lb.hidden) closeVideo(); });


/* ================= HOME =================
   1. rows of pictures drifting sideways on their own, with "Created by Valentina Siri" (the bar stays hidden here)
   2. scrolling down: the greeting, as wide as the screen; it tilts very slightly with the mouse
   3. "My work": the services, dim until the mouse is on one; then it lights up and shows a picture
   4. featured projects drift sideways on their own; the wheel moves them while the mouse is over them */
const gal = $("#gal"), plane = $("#galPlane"), hiT = $("#hiT"), svcL = $("#svcL"), svPic = $("#svPic"), svImg = $("#svImg"), featEl = $("#feat"), track = $("#featTrack");
const himg = n => `img/home/${n}.jpg`;
const mouse = {x: .5, y: .5};
addEventListener("pointermove", e => { if (e.pointerType === "mouse") { mouse.x = e.clientX / innerWidth; mouse.y = e.clientY / innerHeight; } }, {passive: true});

function buildGal(){
  // deal the pictures out project by project, so neighbours always come from different projects
  const by = {};
  HOME.gallery.forEach(p => { const k = p[0].split("/").pop().split("-")[0]; (by[k] = by[k] || []).push(p); });
  const keys = Object.keys(by).sort((a, b) => by[b].length - by[a].length), used = {};
  const take = k => { used[k] = (used[k] || 0) + 1; return by[k][(used[k] - 1) % by[k].length]; };
  const rows = [[0, 160], [1, 210], [2, 145]]; // seconds per full turn: slow
  plane.innerHTML = rows.map(([r, dur]) => {
    const pics = [];
    let last = null;
    for (let k = 0; pics.length < 12; k++) {
      // the project shown least so far goes next (big projects a bit more often), never the same as the last one (nor the first, at the loop's seam)
      const order = keys.map((key, i) => [key, (used[key] || 0) / Math.sqrt(by[key].length) + ((i * 5 + r * 3 + k) % keys.length) * .013])
        .sort((a, b) => a[1] - b[1]).map(x => x[0]);
      const pick = order.find(key => key !== last && !(pics.length === 11 && pics[0] && key === pics[0][3])) || order[0];
      const p = take(pick); pics.push([...p, pick]); last = pick;
    }
    const one = pics.map(([f, w, h]) => `<img src="${himg(f)}" width="${w}" height="${h}" alt="" style="aspect-ratio:${Math.max(.75, Math.min(1.9, w / h)).toFixed(3)}">`).join("");
    return `<div class="gr gr${r}"><div class="grt" style="--dur:${dur}s">${one}${one}</div></div>`;
  }).join("");
}
/* the name comes up letter by letter as soon as the page opens */
{
  const nm = $("#galNm");
  if (nm) nm.innerHTML = [...nm.textContent].map((ch, i) => `<span style="--k:${i}">${ch === " " ? "&nbsp;" : esc(ch)}</span>`).join("");
  const go = () => setTimeout(() => document.body.classList.add("galIn"), 200);
  document.readyState === "complete" ? go() : addEventListener("load", go);
  setTimeout(() => document.body.classList.add("galIn"), 2500); // in any case, even if a picture is slow
}
/* "Valentina Siri" across the whole width, edge to edge */
function fitGalName(){
  const b = $("#galNm"); if (!b) return;
  b.style.fontSize = "100px";
  const w = b.scrollWidth, avail = b.parentElement.clientWidth;
  b.style.fontSize = (100 * avail / w).toFixed(2) + "px";
}
addEventListener("resize", fitGalName);
/* scrolling down, the letters sink one after another behind the light band (a quick cascade), then "created by" goes */
{
  const nm = $("#galNm"), g = $("#gal");
  const sink = () => {
    if (!nm || document.body.dataset.view !== "home") return;
    const r1 = g.querySelector(".gr"), start = r1 ? r1.offsetHeight : 0; // waits until the first row of pictures has gone by
    const T = Math.max(0, scrollY - start) / (innerHeight * .45) * 2.1, cl = v => Math.max(0, Math.min(1, v));
    const ls = [...nm.querySelectorAll("span")];
    ls.forEach((s, k) => {
      const p = cl(T - (ls.length - 1 - k) * .06); // from the last letter back to the first
      s.style.translate = p ? `0 ${(p * p * 1.05).toFixed(3)}em` : "";
    });
    g.style.setProperty("--sunk", cl((T - 1.55) / .45).toFixed(3));
  };
  addEventListener("scroll", () => requestAnimationFrame(sink), {passive: true});
}
document.fonts && document.fonts.ready.then(fitGalName);
/* the bar stays out of the way while the opening pictures fill the screen */
function barTop(){ document.body.classList.toggle("galTop", document.body.dataset.view === "home" && scrollY < innerHeight * .55); }
addEventListener("scroll", barTop, {passive: true});

/* the greeting: sans words; the name and the job in the serif */
function renderHero(){
  let i = 0;
  const key = (name, cls) => { const k = HOME.keys[name]; return k ? `<img class="${cls}" src="img/keys/${esc(name)}.png" alt="" style="--s:${k.s};--r:${k.r}deg">` : ""; };
  hiT.innerHTML = (HOME.heroPic ? `<span class="hpic"><img src="${esc(HOME.heroPic)}" alt=""></span>` : "") + tr(HOME.hero).split("/").map(line => {
    line = line.trim();
    const sans = line[0] === "#"; if (sans) line = line.slice(1);
    return `<span class="hl${sans ? " sans" : ""}">${line.split(/\s+/).map(tok => {
      const km = tok.match(/^\[(\w+)(?:\+(\w+))?\]$/); // [heart] = a key between the words; [ai+ps] = ai with ps tucked under it
      if (km) return `<span class="kin" style="--i:${i++};--s:${(HOME.keys[km[1]] || {s: 1}).s}">${km[2] ? key(km[2], "kunder") : ""}${key(km[1], "kmain")}</span>`;
      const sf = /^\*.*\*[.,!?]?$/.test(tok);
      return `<span class="hw"><span style="--i:${i++}"${sf ? ' class="sf"' : ""}>${esc(tok.replace(/\*/g, "").replace(/_/g, "\u00a0"))}</span></span>`;
    }).join(" ")}</span>`;
  }).join("");
  fitHero();
}
/* one size for every line, so the longest spans the width (with margins at the sides); if that gets too tall for the screen, it shrinks */
function fitHero(){
  const lines = [...hiT.querySelectorAll(".hl")];
  const vw = document.documentElement.clientWidth, W = vw - 2 * Math.max(vw * .1, 20);
  lines.forEach(l => { l.style.fontSize = "100px"; l.style.width = ""; });
  const one = Math.min(...lines.map(l => 100 * W / l.scrollWidth)); // one size for all lines: the longest fills the width
  let sizes = lines.map(() => one);
  const tall = sizes.reduce((a, s) => a + s * 1.02, HOME.heroPic ? sizes[0] * 1.25 : 0), room = innerHeight * .56;
  if (tall > room) sizes = sizes.map(s => s * room / tall);
  lines.forEach((l, k) => l.style.fontSize = sizes[k].toFixed(2) + "px");
  hiT.style.setProperty("--fs", sizes[0].toFixed(2) + "px"); // the photo above follows the size of the words
  // justified: every line spans the same width, its first and last words lined up with the other lines'
  const span = Math.max(...lines.map(l => l.scrollWidth));
  lines.forEach(l => l.style.width = span + "px");
}
addEventListener("resize", fitHero);
document.fonts && document.fonts.ready.then(fitHero);
new IntersectionObserver(es => es.forEach(e => { if (document.body.dataset.view === "home") document.body.classList.toggle("hiIn", e.isIntersecting); }), {threshold: .25}).observe($("#hi"));
/* a very slight 3D tilt that follows the mouse */
const tilt = {x: 0, y: 0};
let tRaf = 0;
function tiltTick(){
  tRaf = 0;
  if (document.body.dataset.view !== "home" || reduce) return;
  tilt.x += ((mouse.x - .5) - tilt.x) * .06; tilt.y += ((mouse.y - .5) - tilt.y) * .06;
  hiT.style.setProperty("--mx", tilt.x.toFixed(3)); hiT.style.setProperty("--my", tilt.y.toFixed(3));
  hiT.style.transform = `perspective(1400px) rotateY(${(tilt.x * 7).toFixed(2)}deg) rotateX(${(-tilt.y * 5).toFixed(2)}deg) translate3d(${(tilt.x * 14).toFixed(1)}px, ${(tilt.y * 8).toFixed(1)}px, 0)`;
  tRaf = requestAnimationFrame(tiltTick);
}
new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { if (!tRaf) tRaf = requestAnimationFrame(tiltTick); } else if (tRaf) { cancelAnimationFrame(tRaf); tRaf = 0; } })).observe($("#hi"));

/* services ("My work"): they come up dim, one by one; the one under the mouse lights up and shows a picture */
function renderServices(){
  svcL.innerHTML = SERVICES.map(s => `<li><a class="sv" href="#work/${s.k}" data-k="${s.k}"><span>${esc(tr(s.t))}</span></a></li>`).join("");
  SERVICES.forEach(s => s.pics.forEach(p => { const im = new Image(); im.src = himg(p); }));
  svcL.querySelectorAll(".sv").forEach(a => reduce ? a.classList.add("in") : svio.observe(a));
}
let svq = [], svt = null;
function svPump(){
  if (!svq.length) { svt = null; return; }
  svq.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
  svq.shift().classList.add("in");
  svt = setTimeout(svPump, 160);
}
const svio = new IntersectionObserver(es => {
  // they come up every time they scroll into view, and reset when they leave
  es.forEach(e => {
    if (e.isIntersecting) { if (!e.target.classList.contains("in") && !svq.includes(e.target)) svq.push(e.target); }
    else { svq = svq.filter(q => q !== e.target); e.target.classList.remove("in"); }
  });
  if (svq.length && !svt) svt = setTimeout(svPump, 0);
}, {rootMargin: "0px 0px -8% 0px"});
const sp = {x: 0, y: 0, tx: 0, ty: 0, on: false};
let spRaf = 0, spLast = null, spN = 0;
function spTick(){
  sp.x += (sp.tx - sp.x) * .16; sp.y += (sp.ty - sp.y) * .16;
  svPic.style.transform = `translate(${sp.x.toFixed(1)}px, ${sp.y.toFixed(1)}px) translate(-50%, -50%)`;
  spRaf = sp.on || Math.abs(sp.tx - sp.x) > .5 ? requestAnimationFrame(spTick) : 0;
}
svcL.addEventListener("pointerover", e => {
  const a = e.target.closest(".sv"); if (!a || !a.classList.contains("in")) return;
  if (a !== spLast) {
    spLast = a; const s = SERVICES.find(x => x.k === a.dataset.k);
    svImg.src = himg(s.pics[spN++ % s.pics.length]);
    svPic.classList.remove("pop"); void svPic.offsetWidth; svPic.classList.add("pop");
  }
  if (!sp.on) { sp.on = true; sp.x = sp.tx = e.clientX; sp.y = sp.ty = e.clientY; }
  svPic.classList.add("on");
  if (!spRaf) spRaf = requestAnimationFrame(spTick);
});
svcL.addEventListener("pointermove", e => { sp.tx = e.clientX; sp.ty = e.clientY; });
svcL.addEventListener("pointerleave", () => { sp.on = false; spLast = null; svPic.classList.remove("on"); });

/* featured: a row that keeps drifting sideways on its own. With the mouse over it, the wheel moves it
   sideways instead of scrolling the page; anywhere else the page scrolls as usual. A finger can drag it. */
let setW = 0, drift = 0, fLast = 0, fRaf = 0, push = 0;
function renderFeatured(){
  const one = FEATURED.map(f => `<a class="fc" href="${esc(f.url)}"${f.logo ? ` data-logo="${esc(f.logo)}"` : ""} style="--ar:${(f.w / f.h).toFixed(4)}" draggable="false">
    <img src="${himg(f.img)}" width="${f.w}" height="${f.h}" alt="" loading="lazy" draggable="false">
    <span class="fcI"><b>${esc(tr(f.t))}</b> — ${esc(tr(f.s))}</span><span class="fcA" aria-hidden="true">${ARR}</span></a>`).join("");
  track.innerHTML = one + one + one; // repeated, so it can keep going round
  track.querySelectorAll(".fc").forEach((a, i) => { if (i >= FEATURED.length) { a.setAttribute("aria-hidden", "true"); a.tabIndex = -1; } });
}
function featSize(){
  const cards = track.querySelectorAll(".fc");
  if (cards.length < FEATURED.length * 2) return;
  setW = cards[FEATURED.length].offsetLeft - cards[0].offsetLeft;
  featDraw();
}
function featDraw(){
  if (!setW) return;
  const x = (drift % setW + setW) % setW;
  track.style.transform = `translateX(${(-x).toFixed(1)}px)`;
}
function featTick(now){
  fRaf = 0;
  if (document.body.dataset.view !== "home") return;
  const dt = fLast ? Math.min(64, now - fLast) : 0; fLast = now;
  if (!reduce) drift += dt * .045;             // about 45 px a second on its own
  const step = push * .18; drift += step; push -= step; // the wheel's push, eased
  featDraw();
  fRaf = requestAnimationFrame(featTick);
}
new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { fLast = 0; if (!fRaf) fRaf = requestAnimationFrame(featTick); }
  else if (fRaf) { cancelAnimationFrame(fRaf); fRaf = 0; }
})).observe(featEl);
/* over a featured card, the mouse pointer becomes that project's logo, which follows the mouse */
const fcur = document.createElement("img");
fcur.id = "fcur"; fcur.alt = ""; fcur.setAttribute("aria-hidden", "true");
document.body.appendChild(fcur);
FEATURED.forEach(f => { if (f.logo) new Image().src = `img/logos/${f.logo}.png`; }); // ready before the first hover
/* the whole section shows a logo, never the pink arrow: over a card its own logo, elsewhere the last one shown */
let fLogo = FEATURED.find(f => f.logo)?.logo;
featEl.addEventListener("pointermove", e => {
  if (e.pointerType !== "mouse") return;
  document.documentElement.classList.add("inFeat");
  const c = e.target.closest(".fc[data-logo]");
  if (c) fLogo = c.dataset.logo;
  if (!fLogo) return;
  const src = `img/logos/${fLogo}.png`;
  if (!fcur.src.endsWith(src)) fcur.src = src;
  fcur.style.transform = `translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%)`;
  fcur.classList.add("on");
});
featEl.addEventListener("pointerleave", () => { fcur.classList.remove("on"); document.documentElement.classList.remove("inFeat"); });
let fXY = [0, 0];
featEl.addEventListener("pointermove", e => { fXY = [e.clientX, e.clientY]; });
addEventListener("scroll", () => { // scrolled out from under a still mouse: back to the usual cursor
  if (!fcur.classList.contains("on")) return;
  const r = featEl.getBoundingClientRect();
  if (fXY[1] < r.top || fXY[1] > r.bottom) { fcur.classList.remove("on"); document.documentElement.classList.remove("inFeat"); }
}, {passive: true});

track.addEventListener("wheel", e => {
  e.preventDefault();
  push += (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode === 1 ? 32 : 1);
}, {passive: false});
let dragX = null, dragged = false;
track.addEventListener("pointerdown", e => { dragX = e.clientX; dragged = false; });
addEventListener("pointermove", e => { if (dragX === null) return; const d = e.clientX - dragX; if (Math.abs(d) > 4) dragged = true; drift -= d; dragX = e.clientX; featDraw(); });
addEventListener("pointerup", () => { dragX = null; });
track.addEventListener("click", e => { if (dragged) { e.preventDefault(); dragged = false; } }, true);
addEventListener("resize", featSize);

function renderHome(){ renderHero(); renderServices(); renderFeatured(); requestAnimationFrame(featSize); }
function homeShow(){
  if (!plane.children.length) buildGal();
  requestAnimationFrame(() => { fitHero(); fitGalName(); featSize(); barTop(); });
}
function homeHide(){ document.body.classList.remove("galTop"); document.body.classList.add("hiIn"); }
/* nav links to parts of the home page: #services, #featured, #contact */
const HOME_SPOTS = {services: "#svc", featured: "#feat", contact: "#contact"};
function goSpot(key){
  const el = $(HOME_SPOTS[key]); if (!el) return;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const y = key === "contact" ? document.documentElement.scrollHeight : el.getBoundingClientRect().top + scrollY - bar.offsetHeight - 10;
    scrollTo({top: y, behavior: reduce ? "auto" : "smooth"});
  }));
}

/* ---- everything that changes with the language ---- */
function renderAbout(){
  const u = UI[lang];
  $("#bio").innerHTML = BIO[lang].map(p => `<p>${esc(p)}</p>`).join("");
  $("#exp").innerHTML = EXPERIENCE.map(x => {
    const s = tr(x.start), e = x.end === null ? u.present : tr(x.end);
    const dates = s && e ? `${s} – ${e}` : (s || "");
    return `<li><b>${ARR}${esc(x.co)}</b>${tr(x.role) ? `<span>${esc(tr(x.role))}</span>` : ""}${dates ? `<span class="dt">${esc(dates)}</span>` : ""}</li>`;
  }).join("");
  $("#edu").innerHTML = EDUCATION.map(x => `<li><b>${ARR}${esc(x.school)}</b><span>${esc(tr(x.what))}</span>${tr(x.when) ? `<span class="dt">${esc(tr(x.when))}</span>` : ""}</li>`).join("");
  $("#coursesBlk").hidden = !COURSES.length;
  $("#courses").innerHTML = COURSES.map(x => `<li><b>${esc(tr(x.name))}</b>${x.by ? `<span>${esc(x.by)}</span>` : ""}${tr(x.when) ? `<span class="dt">${esc(tr(x.when))}</span>` : ""}</li>`).join("");
  $("#tools").innerHTML = TOOLS.map(t => `<li>${esc(t)}</li>`).join("");
  $("#langsList").innerHTML = LANGS.map(l => `<li><b>${esc(tr(l.name))}</b><span class="dt">${esc(tr(l.level))}</span></li>`).join("");
}
/* grow the info columns' type until the tallest is about as tall as the About column (4-column layout only) */
function fitCols(info){
  info.style.removeProperty("--fs");
  if (innerWidth <= 820) return;
  const target = info.querySelector(".stack:not(.grow)").offsetHeight;
  const cols = [...info.querySelectorAll(".stack.grow")];
  let best = 14;
  for (let fs = 14; fs <= 30; fs += 0.5) {
    info.style.setProperty("--fs", fs + "px");
    if (Math.max(...cols.map(c => c.offsetHeight)) > target) break;
    best = fs;
  }
  info.style.setProperty("--fs", best + "px");
}
function fitInfo(){
  const info = document.querySelector(".info");
  const about = document.body.dataset.view === "about";
  const onePage = about && innerWidth > 700;
  document.documentElement.classList.toggle("fitpage", onePage);
  info.style.removeProperty("transform"); info.style.removeProperty("width"); info.style.removeProperty("margin-bottom");
  if (!about) { info.style.removeProperty("--fs"); return; }
  fitCols(info);
  if (!onePage) return;
  /* shrink the whole sheet (keeping its full width) until it fits above the footer */
  const sec = document.querySelector(".about"), cs = getComputedStyle(sec);
  const avail = innerHeight - document.querySelector("footer").offsetHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
  let k = 1;
  for (let i = 0; i < 5; i++) {
    const h = info.offsetHeight;
    const next = Math.min(1, k * avail / (h * k));
    if (Math.abs(next - k) < 0.005) break;
    k = next;
    info.style.width = (100 / k) + "%";
    info.style.transform = `scale(${k})`;
    fitCols(info);
  }
  info.style.marginBottom = (-(1 - k) * info.offsetHeight) + "px"; // the scaled sheet takes only its scaled height
}
function setLang(l){
  lang = l;
  try { localStorage.setItem("vs-lang", l); } catch (e) {}
  document.documentElement.lang = l;
  document.querySelectorAll("[data-t]").forEach(el => el.textContent = UI[l][el.dataset.t]);
  document.querySelectorAll("[data-setlang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.setlang === l));
  { const r = ROUTES[routeParts()[0]] || null; cardSet = null; renderFilters(r); if (document.body.dataset.view !== "home") applyFilter(r); else buildCards(""); }
  renderHome();
  renderAbout();
  if (curProject && document.body.dataset.view === "project") renderProject(curProject);
  fit(); checkBar(); place(); fitInfo();
}
document.querySelectorAll("[data-setlang]").forEach(b => b.addEventListener("click", () => setLang(b.dataset.setlang)));

setLang(lang);
applyRoute();
}
