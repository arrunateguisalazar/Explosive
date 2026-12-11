/* SYNTASIS · núcleo de tienda (compartido por las 3 plantillas)
   Aplica la marca, arma ficha de producto, bolsa y pedido por WhatsApp.
   Sin dependencias; usa Lenis (MIT) si está cargado. */
(() => {
const BASE = document.documentElement.dataset.base || "../";
const MS = window.MARCAS || {};
const ids = Object.keys(MS);
let pick = new URLSearchParams(location.search).get("marca");
try { pick = pick || localStorage.getItem("syn-marca"); } catch (e) {}
const M = MS[pick] || MS[ids[0]];
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const src = p => /^(https?:|data:|blob:|\/)/.test(p) ? p : BASE + p;
const money = v => M.moneda + " " + Number(v).toFixed(2);
const UI = Object.assign({
  agregar:"Agregar a la bolsa", pedir:"Pedir por WhatsApp", bolsa:"Su bolsa", vacia:"Su bolsa está vacía. Elija una prenda para empezar.",
  enviar:"Enviar pedido por WhatsApp", total:"Total", talla:"Talla", color:"Color", cantidad:"Cantidad", agotado:"Agotado",
  agregado:"Agregado a su bolsa", nombre:"Su nombre", distrito:"Distrito o ciudad de entrega", ver:"Ver", quitar:"Quitar",
  ejemplo:"Datos de ejemplo: precios, stock, fechas y número de WhatsApp."
}, M.ui || {});

/* íconos de redes: Simple Icons (CC0) */
const ICON = {"instagram": "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077", "tiktok": "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z", "whatsapp": "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"};

/* ---------- marca ---------- */
function brand() {
  const r = document.documentElement.style, c = M.colores, f = M.fuentes;
  r.setProperty("--oscuro", c.oscuro); r.setProperty("--claro", c.claro);
  r.setProperty("--acento", c.acento); r.setProperty("--acento-tinta", c.acentoTinta);
  r.setProperty("--f-logo", `"${f.logo}", serif`); r.setProperty("--f-tit", `"${f.titulos}", "Arial Narrow", sans-serif`);
  r.setProperty("--f-txt", `"${f.texto}", system-ui, -apple-system, "Segoe UI", sans-serif`);
  if (f.google) { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = `https://fonts.googleapis.com/css2?${f.google}&display=swap`; document.head.appendChild(l); }
  document.documentElement.dataset.marca = M.id;
  document.title = M.nombre + " · " + (document.title.split("·").pop().trim());
  // enlaces de texto: data-t="heroTitulo" | data-t="nombre"
  $$("[data-t]").forEach(el => { const k = el.dataset.t; const v = k in M.textos ? M.textos[k] : M[k]; if (v != null) el.textContent = v; });
  $$("[data-logo]").forEach(el => {
    el.innerHTML = M.logo.imagen ? `<img src="${esc(src(M.logo.imagen))}" alt="${esc(M.nombre)}">` : esc(M.logo.texto);
    el.setAttribute("aria-label", M.nombre);
  });
  $$("[data-m]").forEach(el => { const p = M.medios[el.dataset.m]; if (!p) return;
    if (el.tagName === "VIDEO") { el.poster = src(M.medios.poster || M.medios.portada); el.src = src(p); }
    else el.src = src(p); });
  $$("[data-redes]").forEach(el => { const wa = el.dataset.redes === "wa" ? [{ n: "WhatsApp", u: `https://wa.me/${M.whatsapp}`, icono: "whatsapp", usuario: "+" + M.whatsapp.replace(/^51/, "51 ").replace(/(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3") }] : [];
    el.innerHTML = [...M.redes, ...wa].map(x => `<a class="red" href="${esc(x.u)}" target="_blank" rel="noopener" aria-label="${esc(x.n)}">${ICON[x.icono] ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[x.icono]}"/></svg>` : ""}<span>${esc(el.dataset.full ? (x.usuario || x.n) : x.n)}</span></a>`).join(""); });
  $$("[data-anuncio]").forEach(el => marquee(el, M.textos.anuncio));
  $$("[data-ejemplo]").forEach(el => { el.hidden = !M.ejemplo; el.textContent = UI.ejemplo; });
  $$("[data-pasos]").forEach(el => el.innerHTML = M.textos.pasos.map((p, i) => `<li><b>${esc(p[0])}</b><span>${esc(p[1])}</span></li>`).join(""));
  $$("[data-faq]").forEach(el => el.innerHTML = M.textos.faq.map(q => `<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join(""));
  $$("[data-anio]").forEach(el => el.textContent = new Date().getFullYear());
}

/* ---------- utilidades visuales ---------- */
function marquee(el, items, sep = "✦") {
  const run = items.map(t => `<span>${esc(t)}</span><i aria-hidden="true">${sep}</i>`).join("");
  el.innerHTML = `<div class="mq-in">${run}${run}</div>`; el.setAttribute("aria-label", items.join(". "));
}
function split(el) { // letras con índice para animaciones escalonadas
  const t = el.textContent; el.setAttribute("aria-label", t);
  el.innerHTML = t.split(" ").map(w => `<span class="w" aria-hidden="true">${[...w].map(ch => `<span class="ch">${esc(ch)}</span>`).join("")}</span>`).join(" ");
  $$(".ch", el).forEach((s, i) => s.style.setProperty("--i", i));
}
function countdown(el, iso) {
  const T = new Date(iso).getTime();
  const tick = () => { let s = Math.max(0, Math.floor((T - Date.now()) / 1000));
    const d = Math.floor(s / 86400); s %= 86400; const h = Math.floor(s / 3600); s %= 3600; const m = Math.floor(s / 60); s %= 60;
    el.innerHTML = [[d,"días"],[h,"horas"],[m,"min"],[s,"seg"]].map(x => `<span><b>${String(x[0]).padStart(2,"0")}</b><small>${x[1]}</small></span>`).join(""); };
  tick(); setInterval(tick, 1000);
}
function sparks(btn) {
  if (still || !btn) return; const r = btn.getBoundingClientRect();
  for (let i = 0; i < 10; i++) { const s = document.createElement("i"); s.className = "spark";
    s.style.left = r.left + r.width / 2 + "px"; s.style.top = r.top + r.height / 2 + "px";
    const a = (i / 10) * Math.PI * 2; s.style.setProperty("--x", Math.cos(a) * 46 + "px"); s.style.setProperty("--y", Math.sin(a) * 46 + "px");
    document.body.appendChild(s); setTimeout(() => s.remove(), 650); }
}
function toast(msg) { let t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role","status"); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("on"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("on"), 1800); }

/* ---------- titulares que siempre caben (fuentes anchas o nombres largos) ---------- */
function fit() {
  $$(".giant, h2, .big, .cname, .fit-t").forEach(el => { if (el.closest(".nofit")) return;
    el.style.fontSize = ""; const cw = el.clientWidth; if (!cw) return;
    const wide = Math.max(el.scrollWidth, ...$$(".w", el).map(w => w.getBoundingClientRect().width));
    if (wide > cw + 1) el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * cw / wide * .97).toFixed(1) + "px";
  });
}

/* ---------- scroll suave (Lenis, MIT) ---------- */
let lenis = null;
function smooth() {
  if (still || !window.Lenis) return;
  lenis = new Lenis({ lerp: .11, smoothWheel: true, anchors: { offset: -64 } });
  if (window.gsap && window.ScrollTrigger) { // sincroniza con GSAP ScrollTrigger si la página lo usa
    lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  } else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
}

/* ---------- catálogo ---------- */
const P = id => M.productos.find(p => p.id === id);
const priceLabel = p => p.precioTexto || money(p.precio);
function card(pid, ci, opts = {}) {
  const p = P(pid), c = p.colores[ci];
  const tag = c.agotado ? `<span class="tag out">${UI.agotado}</span>` : (opts.tag ? `<span class="tag">${esc(opts.tag)}</span>` : "");
  return `<button class="card" type="button" data-p="${esc(pid)}" data-c="${ci}" style="--hex:${esc(c.hex)}">
    <span class="ph"><img src="${esc(src(c.fotos[0]))}" alt="${esc(p.nombre + " " + c.n)}" loading="lazy">${c.fotos[1] ? `<img class="alt" src="${esc(src(c.fotos[1]))}" alt="" loading="lazy">` : ""}${tag}</span>
    <span class="cap"><b>${esc(opts.titulo || (p.colores.length > 1 ? c.n : p.nombre))}</b></span>
    <span class="sub"><i class="dot"></i><span>${esc(p.colores.length > 1 ? p.nombre : c.n)}</span><span class="pr">${esc(priceLabel(p))}</span></span>
  </button>`;
}
function bindCards(root = document) { root.addEventListener("click", e => { const b = e.target.closest(".card[data-p]"); if (b) open(b.dataset.p, +b.dataset.c); }); }

/* ---------- ficha de producto + bolsa (diálogos compartidos) ---------- */
const shell = `
<dialog class="sheet" id="ficha" aria-labelledby="f-n">
  <div class="sh-in">
    <button class="x" type="button" data-close aria-label="Cerrar">✕</button>
    <div class="sh-gal" id="f-gal" tabindex="0" aria-label="Fotos del producto"></div>
    <div class="sh-body">
      <p class="sh-cat" id="f-cat"></p>
      <h3 id="f-n"></h3>
      <p class="sh-pr" id="f-pr"></p>
      <p class="sh-d" id="f-d"></p>
      <div class="opt"><span class="lab">${UI.color}: <b id="f-cn"></b></span><div class="sws" id="f-sw" role="radiogroup" aria-label="${UI.color}"></div></div>
      <div class="opt"><span class="lab">${UI.talla}</span><div class="szs" id="f-sz" role="radiogroup" aria-label="${UI.talla}"></div><p class="fit" id="f-fit"></p></div>
      <div class="opt row"><span class="lab">${UI.cantidad}</span><div class="qty"><button type="button" id="f-m" aria-label="Menos">−</button><output id="f-q">1</output><button type="button" id="f-p" aria-label="Más">+</button></div></div>
      <div class="acts"><button class="b b-main" type="button" id="f-add">${UI.agregar}</button><a class="b b-wa" id="f-wa" target="_blank" rel="noopener">${UI.pedir}</a></div>
    </div>
  </div>
</dialog>
<dialog class="sheet bag" id="bolsa" aria-labelledby="b-t">
  <div class="sh-in">
    <button class="x" type="button" data-close aria-label="Cerrar">✕</button>
    <div class="sh-body">
      <h3 id="b-t">${UI.bolsa}</h3>
      <div id="b-list"></div>
      <div class="pack" id="b-pack" hidden><p id="b-promo"></p><div class="pbar"><i id="b-bar"></i></div></div>
      <div class="tot"><span>${UI.total}</span><b id="b-tot"></b></div>
      <label class="fld"><span>${UI.nombre}</span><input id="b-nom" autocomplete="name"></label>
      <label class="fld"><span>${UI.distrito}</span><input id="b-dis" autocomplete="address-level2"></label>
      <a class="b b-wa full" id="b-send" target="_blank" rel="noopener">${UI.enviar}</a>
      <p class="mini" data-ejemplo></p>
    </div>
  </div>
</dialog>`;

let cur = { pid: null, ci: 0, sz: null, q: 1 };
let bag = [];
const KEY = "syn-bolsa-" + M.id;
try { bag = JSON.parse(localStorage.getItem(KEY) || "[]").filter(i => P(i.pid)); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch (e) {} };

function showDlg(d) { if (!d.open) { d.showModal(); lenis && lenis.stop(); document.documentElement.classList.add("modal"); } }
function closeDlg(d) { d.classList.add("closing"); setTimeout(() => { d.classList.remove("closing"); d.close(); }, still ? 0 : 260); }

function open(pid, ci = 0) {
  const p = P(pid); cur = { pid, ci, sz: p.tallas[Math.min(1, p.tallas.length - 1)], q: 1 };
  fill(); showDlg($("#ficha")); $("#f-gal").scrollTo(0, 0);
}
function fill() {
  const p = P(cur.pid), c = p.colores[cur.ci];
  $("#ficha").style.setProperty("--hex", c.hex);
  $("#f-cat").textContent = p.categoria + (p.etiqueta ? " · " + p.etiqueta : "");
  $("#f-n").textContent = p.nombre; $("#f-pr").textContent = priceLabel(p); $("#f-d").textContent = p.desc;
  $("#f-cn").textContent = c.n + (c.agotado ? ` (${UI.agotado.toLowerCase()})` : "");
  $("#f-gal").innerHTML = c.fotos.map((f, i) => `<img src="${esc(src(f))}" alt="${esc(p.nombre + " " + c.n + ", foto " + (i + 1))}">`).join("");
  $("#f-sw").innerHTML = p.colores.map((x, i) => `<button type="button" role="radio" class="sw${x.agotado ? " off" : ""}" aria-checked="${i === cur.ci}" aria-label="${esc(x.n)}" title="${esc(x.n)}" style="--hex:${esc(x.hex)}" data-i="${i}"></button>`).join("");
  $("#f-sz").innerHTML = p.tallas.map(s => `<button type="button" role="radio" class="sz" aria-checked="${s === cur.sz}" data-s="${esc(s)}">${esc(s)}</button>`).join("");
  $("#f-fit").textContent = (p.guia && p.guia[cur.sz]) || "";
  $("#f-q").textContent = cur.q;
  $("#f-add").disabled = !!c.agotado;
  $("#f-wa").href = waLink([{ pid: cur.pid, ci: cur.ci, sz: cur.sz, q: cur.q }]);
}
function add(btn) {
  const f = bag.find(i => i.pid === cur.pid && i.ci === cur.ci && i.sz === cur.sz);
  f ? f.q += cur.q : bag.push({ pid: cur.pid, ci: cur.ci, sz: cur.sz, q: cur.q });
  save(); renderBag(); sparks(btn); toast(UI.agregado); bump();
}
function addMany(list, btn) {
  list.forEach(n => { const f = bag.find(i => i.pid === n.pid && i.ci === n.ci && i.sz === n.sz); f ? f.q += n.q : bag.push({ ...n }); });
  save(); renderBag(); sparks(btn); toast(UI.agregado); bump();
}
function showBag() { renderBag(); showDlg($("#bolsa")); }
function calc(items) {
  const o = M.oferta; let total = 0, units = 0;
  items.forEach(i => { const p = P(i.pid); if (o && o.productos.includes(i.pid)) units += i.q; else total += p.precio * i.q; });
  if (o && units) { const unit = P(o.productos[0]).precio; total += Math.floor(units / o.cantidad) * o.total + (units % o.cantidad) * unit; }
  return { total, units };
}
function renderBag() {
  const n = bag.reduce((a, i) => a + i.q, 0);
  $$("[data-count]").forEach(el => { el.textContent = n; el.hidden = !n; });
  const L = $("#b-list"); if (!L) return;
  L.innerHTML = bag.length ? bag.map((i, k) => { const p = P(i.pid), c = p.colores[i.ci];
    return `<div class="li"><img src="${esc(src(c.fotos[0]))}" alt=""><div><b>${esc(p.nombre)}</b><small>${esc(c.n)} · ${UI.talla} ${esc(i.sz)}</small>
      <div class="qty sm"><button type="button" data-k="${k}" data-d="-1" aria-label="Menos">−</button><output>${i.q}</output><button type="button" data-k="${k}" data-d="1" aria-label="Más">+</button></div></div>
      <button class="rm" type="button" data-rm="${k}">${UI.quitar}</button></div>`; }).join("") : `<p class="empty">${UI.vacia}</p>`;
  const { total, units } = calc(bag), o = M.oferta;
  $("#b-tot").textContent = money(total);
  $("#b-pack").hidden = !(o && units);
  if (o && units) { const rest = units % o.cantidad, packs = Math.floor(units / o.cantidad);
    $("#b-promo").textContent = rest ? `Le faltan ${o.cantidad - rest} para completar ${packs ? "otro" : "su"} pack: ${o.texto}` : `${packs} pack${packs > 1 ? "s" : ""} completo${packs > 1 ? "s" : ""}: ${o.texto}`;
    $("#b-bar").style.width = (rest ? rest / o.cantidad * 100 : 100) + "%"; }
  $("#b-send").href = waLink(bag); $("#b-send").toggleAttribute("aria-disabled", !bag.length);
}
function waLink(items) {
  const nom = ($("#b-nom") || {}).value || "", dis = ($("#b-dis") || {}).value || "";
  const lines = items.map(i => { const p = P(i.pid), c = p.colores[i.ci]; return `• ${i.q} x ${p.nombre}, ${c.n}, talla ${i.sz}`; });
  const msg = [`Hola ${M.nombre}, quisiera hacer este pedido:`, ...lines, `Total referencial: ${money(calc(items).total)}`,
    nom && `Nombre: ${nom}`, dis && `Entrega en: ${dis}`, "¿Me confirman stock y forma de pago? Gracias."].filter(Boolean).join("\n");
  return `https://wa.me/${M.whatsapp}?text=${encodeURIComponent(msg)}`;
}
function bump() { $$("[data-count]").forEach(el => { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }); }

function mountShell() {
  document.body.insertAdjacentHTML("beforeend", shell);
  const F = $("#ficha"), B = $("#bolsa");
  [F, B].forEach(d => {
    d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-close]")) closeDlg(d); });
    d.addEventListener("cancel", e => { e.preventDefault(); closeDlg(d); });
    d.addEventListener("close", () => { if (!F.open && !B.open) { lenis && lenis.start(); document.documentElement.classList.remove("modal"); } });
  });
  $("#f-sw").addEventListener("click", e => { const b = e.target.closest(".sw"); if (b) { cur.ci = +b.dataset.i; fill(); $("#f-gal").scrollTo(0, 0); } });
  $("#f-sz").addEventListener("click", e => { const b = e.target.closest(".sz"); if (b) { cur.sz = b.dataset.s; fill(); } });
  $("#f-m").onclick = () => { cur.q = Math.max(1, cur.q - 1); fill(); };
  $("#f-p").onclick = () => { cur.q = Math.min(20, cur.q + 1); fill(); };
  $("#f-add").onclick = e => add(e.currentTarget);
  $("#b-list").addEventListener("click", e => {
    const d = e.target.closest("[data-d]"), r = e.target.closest("[data-rm]");
    if (d) { const i = bag[+d.dataset.k]; i.q += +d.dataset.d; if (i.q < 1) bag.splice(+d.dataset.k, 1); }
    if (r) bag.splice(+r.dataset.rm, 1);
    if (d || r) { save(); renderBag(); }
  });
  ["b-nom", "b-dis"].forEach(id => $("#" + id).addEventListener("input", () => $("#b-send").href = waLink(bag)));
  $("#b-send").addEventListener("click", e => { if (!bag.length) e.preventDefault(); });
  document.addEventListener("click", e => { if (e.target.closest("[data-bolsa]")) { renderBag(); showDlg(B); } });
}

/* ---------- arranque ---------- */
brand(); mountShell(); renderBag(); bindCards(); smooth();
if (document.fonts) { document.fonts.ready.then(fit); document.fonts.addEventListener("loadingdone", fit); }
addEventListener("load", fit); setTimeout(fit, 1200);
let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(fit, 150); });
window.T = { M, UI, P, $, $$, esc, src, money, card, open, addMany, fit, showBag, split, marquee, countdown, sparks, toast, still, fine, get lenis() { return lenis; } };
document.documentElement.classList.add("ready");
})();
