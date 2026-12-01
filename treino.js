/* Página de treino do Plano de Vida (estilo aplicativo).
   Usa: window.EXERCICIOS, window.MUSCULOS (exercicios.js), window.PV3D (viewer.js) e as funções/estado do index.html. */
(function () {
"use strict";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const EXS = () => window.EXERCICIOS || [], exById = id => EXS().find(e => e.id === id), MUS = () => window.MUSCULOS || {};
const H = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const mmss = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };

/* ================= plano ================= */
const FASES = [
  { n: "Fase 1 · Base", curto: "Base", per: "dez/2026 a jan/2027", ini: "2026-12-01", ate: "2027-02-01", meta: "Criar o hábito e aprender os movimentos.", resumo: ["Esteira: caminhada rápida de 30 a 40 min", "Força: 2 voltas com 6 exercícios"] },
  { n: "Fase 2 · Progressão", curto: "Progressão", per: "fev a mar/2027", ini: "2027-02-01", ate: "2027-04-01", meta: "Mais volume e começar a trotar.", resumo: ["Esteira: 8 × (1 min de trote + 2 min de caminhada)", "Força: 3 voltas, com flexão de joelhos e abdominal"] },
  { n: "Fase 3 · Intensidade", curto: "Intensidade", per: "abr a mai/2027", ini: "2027-04-01", ate: "2027-06-01", meta: "Mais carga e mais ritmo.", resumo: ["Esteira: 6 × (2 min de trote + 1 min de caminhada)", "Força: 3 voltas com mochila de 3 a 5 kg"] },
  { n: "Fase 4 · Consolidação", curto: "Consolidação", per: "jun a jul/2027", ini: "2027-06-01", ate: "2027-12-31", meta: "Manter o ritmo e chegar bem à viagem.", resumo: ["Esteira: 20 min de trote leve contínuo", "Força: mantém a fase 3 e sobe a carga aos poucos"] }
];
function faseIdx() { const t = iso(new Date()); const i = FASES.findIndex(f => t < f.ate); return i < 0 ? 3 : i; }
// [exercício, séries, repetições, segundos, nota]
const F3 = [["agacha", 3, 12], ["afundo", 3, 20, 0, "10 por perna"], ["flexao", 3, 8], ["remada", 3, 12], ["prancha", 3, 0, 50], ["ponte", 3, 15], ["abdominal", 3, 15]];
const FORCA = [
  [["agacha", 2, 12], ["ponte", 2, 15], ["flexao", 2, 8], ["remada", 2, 10], ["prancha", 2, 0, 25], ["afundo", 2, 16, 0, "8 por perna"]],
  [["agacha", 3, 15], ["ponte", 3, 15], ["flexao", 3, 10], ["remada", 3, 12], ["prancha", 3, 0, 35], ["afundo", 3, 20, 0, "10 por perna"], ["abdominal", 2, 12]],
  F3, F3
];
const DESC = [40, 40, 45, 45];
function cardio(fi) {
  const W = "caminhada", J = "trote", warm = { ex: W, min: 5, rot: "Aquecimento" }, cool = { ex: W, min: 5, rot: "Desaceleração" };
  const rep = (n, a) => Array.from({ length: n }).flatMap(() => a);
  if (fi === 0) return [warm, { ex: W, min: 25, rot: "Caminhada rápida" }, cool];
  if (fi === 1) return [warm, ...rep(8, [{ ex: J, min: 1, rot: "Trote leve" }, { ex: W, min: 2, rot: "Caminhada" }]), cool];
  if (fi === 2) return [warm, ...rep(6, [{ ex: J, min: 2, rot: "Trote leve" }, { ex: W, min: 1, rot: "Caminhada" }]), cool];
  return [warm, { ex: J, min: 20, rot: "Trote leve contínuo" }, cool];
}
const TIPO_DIA = ["forca", "cardio", "forca", "cardio", "forca", "leve", "descanso"];
const TITULO = { forca: "Força em casa", cardio: "Esteira", leve: "Caminhada leve", descanso: "Dia de descanso" };
const ICONE = { forca: "💪", cardio: "🏃", leve: "🚶", descanso: "😴" };
const DIAS = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
function buildSteps(kind, fi) {
  const out = [];
  if (kind === "forca") {
    out.push({ k: "cardio", ex: "caminhada", seg: 180, rot: "Aquecimento" });
    const items = FORCA[fi], rest = DESC[fi];
    items.forEach((it, ii) => { for (let s = 1; s <= it[1]; s++) {
      out.push({ k: "work", ex: it[0], serie: s, series: it[1], reps: it[2] || 0, seg: it[3] || 0, nota: it[4] || "" });
      if (!(ii === items.length - 1 && s === it[1])) out.push({ k: "rest", seg: rest });
    } });
  } else if (kind === "cardio") cardio(fi).forEach(b => out.push({ k: "cardio", ex: b.ex, seg: b.min * 60, rot: b.rot }));
  else if (kind === "leve") out.push({ k: "cardio", ex: "caminhada", seg: 2400, rot: "Caminhada leve" });
  out.forEach((s, i) => { if (s.k === "rest") s.next = out.slice(i + 1).find(x => x.k !== "rest"); });
  return out;
}
const estSeg = st => st.reduce((a, s) => a + (s.k === "work" ? (s.seg || s.reps * ((exById(s.ex) || {}).period || 3)) + 3 : (s.seg || 0)), 0);
function hojeIdx() { return (new Date().getDay() + 6) % 7; }
function doseDe(id, fi) {
  const it = FORCA[fi].find(x => x[0] === id); if (!it) { const e = exById(id); return e && e.tipo === "cardio" ? "Veja o treino de esteira da sua fase." : ""; }
  return it[1] + " × " + (it[2] ? (it[4] ? it[4] : it[2]) : it[3] + " s");
}


const I = (n, s) => (window.ICO ? window.ICO(n, s) : "");
function cardioCards(fi) {
  const w = (t, d, s) => ({ ex: "caminhada", titulo: t, pills: d, sub: s }), j = (t, d, s) => ({ ex: "trote", titulo: t, pills: d, sub: s });
  const warm = w("Aquecimento", ["5 min"], "Caminhada leve para soltar o corpo."), cool = w("Desaceleração", ["5 min"], "Volte ao ritmo calmo e respire fundo.");
  if (fi === 0) return [warm, w("Caminhada rápida", ["25 min"], "Ritmo em que ainda dá para conversar."), cool];
  if (fi === 1) return [warm, j("Trote leve", ["8 vezes", "1 min cada"], "Passos curtos e respiração tranquila."), w("Caminhada entre os trotes", ["8 vezes", "2 min cada"], "Recupere o fôlego sem parar a esteira."), cool];
  if (fi === 2) return [warm, j("Trote leve", ["6 vezes", "2 min cada"], "Mantenha o ritmo confortável."), w("Caminhada entre os trotes", ["6 vezes", "1 min cada"], "Recupere o fôlego."), cool];
  return [warm, j("Trote leve contínuo", ["20 min"], "Ritmo constante, sem correr atrás do tempo."), cool];
}

/* ================= 3D ================= */
let v3 = "idle", v3p = null, filtro = "todos", escolha = null, listaSig = "";
const canvas = () => $("#cv3d");
const PISO = 0x1b2924;
function temWebGL() { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2")); } catch (e) { return false; } }
function avisar() { const a = $("#lib-aviso"); if (a) a.textContent = v3 === "carregando" ? "Carregando o personagem 3D…" : v3 === "erro" ? "Este aparelho não conseguiu abrir o 3D. Os exercícios continuam descritos em texto." : ""; }
function ensureViewer() {
  if (v3p) return v3p;
  if (!window.PV3D || !temWebGL()) { v3 = "erro"; v3p = Promise.reject(new Error("sem 3D")); v3p.catch(() => {}); avisar(); return v3p; }
  v3 = "carregando"; avisar();
  v3p = PV3D.init(canvas(), "assets/personagem.glb").then(info => { v3 = "pronto"; PV3D.setFloor(PISO); avisar(); FB.fila(); return info; })
    .catch(e => { v3 = "erro"; avisar(); throw e; });
  v3p.catch(() => {});
  return v3p;
}
function slot(el) { const c = canvas(); if (c.parentNode !== el) el.insertBefore(c, el.firstChild); }
function guardarCanvas() { const c = canvas(); if (c.parentNode !== document.body) document.body.appendChild(c); c.style.cssText = "position:absolute;left:-9999px;width:320px;height:240px"; }
function mostrarCanvas(el) { const c = canvas(); c.style.cssText = ""; slot(el); }

/* ================= animações leves (quadros pré-renderizados do 3D) ================= */
const FB = { cache: {}, q: [], busy: false, vis: new Set(), raf: 0, io: null, t0: performance.now(), reduz: matchMedia("(prefers-reduced-motion: reduce)").matches };
FB.ordem = ids => { ids.forEach(id => { if (!FB.cache[id] && !FB.q.includes(id)) FB.q.push(id); }); FB.fila(); };
FB.fila = () => {
  if (FB.busy || v3 !== "pronto" || !FB.q.length) return;
  if (P.on || !$("#ex-modal").hidden) { setTimeout(FB.fila, 900); return; }
  FB.busy = true; const id = FB.q.shift(), ex = exById(id);
  setTimeout(() => {
    try { if (ex && !FB.cache[id]) FB.cache[id] = PV3D.frames(ex, ex.clip ? 18 : 14, 360, 300, 0.55, 0.12, PISO); } catch (e) { /* segue sem animação */ }
    FB.busy = false; FB.liga(); FB.fila();
  }, 40);
};
FB.liga = () => {
  if (!FB.io) FB.io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) FB.vis.add(e.target); else FB.vis.delete(e.target); }), { rootMargin: "120px" });
  $$("canvas.flip").forEach(cv => { if (cv.width !== 360) { cv.width = 360; cv.height = 300; } if (!cv._obs) { cv._obs = 1; FB.io.observe(cv); } cv._i = -1; });
  if (!FB.raf) FB.raf = requestAnimationFrame(FB.loop);
};
FB.loop = now => {
  FB.raf = requestAnimationFrame(FB.loop);
  const t = (now - FB.t0) / 1000;
  FB.vis.forEach(cv => {
    if (!cv.isConnected) { FB.vis.delete(cv); return; }
    const id = cv.dataset.flip, fr = FB.cache[id]; if (!fr) return;
    const ex = exById(id) || {}, n = fr.length; let i;
    if (FB.reduz) i = Math.round((n - 1) * 0.7);
    else if (fr.dur) i = Math.floor(((t % fr.dur) / fr.dur) * n) % n;
    else i = Math.round(((1 - Math.cos(2 * Math.PI * t / (ex.period || 3))) / 2) * (n - 1));
    if (cv._i === i) return; cv._i = i;
    const c = cv.getContext("2d"); c.clearRect(0, 0, cv.width, cv.height); c.drawImage(fr[i], 0, 0); cv.classList.add("on");
  });
};
FB.parar = () => { if (FB.raf) { cancelAnimationFrame(FB.raf); FB.raf = 0; } };

/* ================= cartões de exercício ================= */
const musChips = ex => (ex.musc || []).map(m => `<span class="musc">${H(MUS()[m] || m)}</span>`).join("");
function cartao(ex, i, o) {
  const bom = (ex.bom || []).map(b => `<li>${I(b[0], 18)}<span>${H(b[1])}</span></li>`).join("");
  const pills = (o.pills || []).map(p => `<span class="pill">${H(p)}</span>`).join("");
  const dots = o.series ? `<div class="ex-ser" aria-label="Séries feitas"><span>Séries</span>${Array.from({ length: o.series }, (_, k) => `<button class="sdot${k < (o.feitas || 0) ? " on" : ""}" data-k="${k + 1}" aria-label="Série ${k + 1}">${k < (o.feitas || 0) ? I("check", 16) : k + 1}</button>`).join("")}</div>` : "";
  const passos = ex.passos.map((p, k) => `<li><i>${k + 1}</i><div><b>${H(p[0])}</b><span>${H(p[1])}</span></div></li>`).join("");
  const erros = ex.erros.map(e => `<li>${I("x", 15)}<span>${H(e)}</span></li>`).join("");
  return `<article class="ex${o.series && o.feitas >= o.series ? " ok" : ""}" data-id="${ex.id}" ${o.series ? `data-series="${o.series}"` : ""}>
    <div class="ex-stage" data-3d="${ex.id}" role="button" tabindex="0" aria-label="Ver ${H(ex.nome)} em 3D">
      <span class="ex-sk">${ex.icone}</span><canvas class="flip" data-flip="${ex.id}"></canvas>
      <span class="ex-n">${i + 1}</span><span class="ex-3d">${I("rotate-3d", 15)}Girar em 3D</span>
    </div>
    <div class="ex-body">
      <h4>${H(o.titulo || ex.nome)}</h4>
      ${o.sub ? `<p class="ex-sub">${H(o.sub)}</p>` : ""}
      <div class="ex-pills">${pills}</div>
      <div class="ex-musc"><b>Trabalha</b>${musChips(ex)}</div>
      <ul class="ex-bom">${bom}</ul>
      ${dots}
      <button class="ex-how" aria-expanded="false">${I("list-checks", 18)}<span>Como fazer</span>${I("chevron-down", 18)}</button>
      <div class="ex-more"><div class="ex-more-in">
        <ol class="ex-passos">${passos}</ol>
        <div class="ex-lbl">Evite</div><ul class="ex-erros">${erros}</ul>
        <div class="ex-var"><div><b>${I("shield-check", 15)}Mais fácil</b>${H(ex.facil)}</div><div><b>${I("zap", 15)}Mais difícil</b>${H(ex.dificil)}</div></div>
      </div></div>
    </div>
  </article>`;
}
function hojeChave() { return iso(new Date()); }
function feitasDe(id) { return ((S.ser || {})[hojeChave()] || {})[id] || 0; }
function donut(feitas, total) {
  const C = 2 * Math.PI * 20, f = total ? Math.min(1, feitas / total) : 0;
  return `<svg viewBox="0 0 48 48" width="58" height="58" aria-hidden="true"><circle cx="24" cy="24" r="20" class="d-bg"/><circle cx="24" cy="24" r="20" class="d-fg" style="stroke-dasharray:${C.toFixed(1)};stroke-dashoffset:${(C * (1 - f)).toFixed(1)}"/></svg><div class="d-tx">${total && feitas >= total ? I("check", 22) : `<b>${feitas}</b><small>/${total}</small>`}</div>`;
}
function progressoDia() {
  const arts = $$("#tr-lista .ex[data-series]"); let tot = 0, ok = 0;
  arts.forEach(a => { const s = +a.dataset.series, f = $$(".sdot.on", a).length; tot += s; ok += f; a.classList.toggle("ok", f >= s); });
  const d = $("#tr-donut"); d.hidden = !tot; d.innerHTML = donut(ok, tot); d.classList.toggle("full", tot > 0 && ok >= tot);
  return { tot, ok };
}
function renderLista(kind, fi, tipoHoje) {
  const box = $("#tr-lista"), sig = [kind, fi, hojeChave()].join("|");
  if (sig === listaSig && box.children.length) { progressoDia(); return; }
  listaSig = sig;
  let html = "";
  if (kind === "forca") {
    const rest = DESC[fi];
    html = FORCA[fi].map((it, i) => { const ex = exById(it[0]); return cartao(ex, i, { series: it[1], feitas: feitasDe(ex.id), sub: "", pills: [it[1] + " séries", it[2] ? (it[4] ? it[4] : it[2] + " repetições") : it[3] + " segundos", rest + " s de descanso"] }); }).join("");
    $("#tr-lista-tit").textContent = "Exercícios de hoje";
    $("#tr-lista-sub").textContent = "Marque as séries conforme for fazendo. Toque em “Como fazer” para ver o passo a passo.";
  } else {
    html = (kind === "leve" ? [{ ex: "caminhada", titulo: "Caminhada leve", sub: "Para soltar o corpo e ajudar na recuperação.", pills: ["40 min", "ritmo tranquilo"] }] : cardioCards(fi)).map((c, i) => cartao(exById(c.ex), i, c)).join("");
    $("#tr-lista-tit").textContent = kind === "leve" ? "Caminhada de hoje" : "Esteira de hoje";
    $("#tr-lista-sub").textContent = "Siga a ordem dos blocos. O treino guiado cuida do tempo para você.";
  }
  box.innerHTML = html; FB.liga(); FB.ordem([...new Set([...$$("#tr-lista .ex")].map(a => a.dataset.id))]);
  progressoDia();
}
function ligarLista() {
  const box = $("#tr-lista");
  box.addEventListener("click", e => {
    const a = e.target.closest(".ex"); if (!a) return;
    const st = e.target.closest("[data-3d]"), how = e.target.closest(".ex-how"), dot = e.target.closest(".sdot");
    if (how) { const on = !a.classList.contains("open"); a.classList.toggle("open", on); how.setAttribute("aria-expanded", on); }
    else if (dot) {
      const k = +dot.dataset.k, all = $$(".sdot", a), atual = $$(".sdot.on", a).length, novo = k === atual ? k - 1 : k;
      all.forEach((d, j) => { const on = j < novo; d.classList.toggle("on", on); d.innerHTML = on ? I("check", 16) : String(j + 1); });
      S.ser = S.ser || {}; const dia = (S.ser[hojeChave()] = S.ser[hojeChave()] || {}); dia[a.dataset.id] = novo;
      const p = progressoDia();
      if (p.tot && p.ok >= p.tot && !S.sess[hojeChave()]) S.sess[hojeChave()] = 1;
      save(); renderSemanaEStats();
    }
    else if (st) abrirDetalhe(st.getAttribute("data-3d"));
  });
  box.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-3d]")) { e.preventDefault(); abrirDetalhe(e.target.getAttribute("data-3d")); } });
}

/* ================= biblioteca ================= */
const FILTROS = [["todos", "Todos"], ["cardio", "Cardio"], ["coxas", "Pernas"], ["gluteos", "Glúteos"], ["peito", "Peito"], ["costas", "Costas"], ["core", "Abdômen"]];
function renderLib() {
  const f = $("#lib-filtros"); if (!f) return;
  f.innerHTML = FILTROS.map(([id, n]) => `<button class="tchip" data-f="${id}" aria-pressed="${filtro === id}">${n}</button>`).join("");
  $$("[data-f]", f).forEach(b => b.onclick = () => { filtro = b.dataset.f; renderLib(); });
  const fi = faseIdx();
  const lista = EXS().filter(e => filtro === "todos" || (filtro === "cardio" ? e.tipo === "cardio" : (e.musc || []).includes(filtro)));
  $("#lib-grid").innerHTML = lista.length ? lista.map(e => `<button class="lc" data-ex="${e.id}"><div class="lc-img"><span class="ex-sk">${e.icone}</span><canvas class="flip" data-flip="${e.id}"></canvas><span class="lc-play">${I("rotate-3d", 16)}</span></div>
      <div class="lc-t"><b>${H(e.curto || e.nome)}</b><span>${e.tipo === "cardio" ? "Cardio" : H(e.grupo)}${doseDe(e.id, fi) && e.tipo !== "cardio" ? " · " + H(doseDe(e.id, fi)) : ""}</span></div></button>`).join("") : '<div class="lib-vazio">Nenhum exercício neste filtro.</div>';
  $$("[data-ex]").forEach(b => b.onclick = () => abrirDetalhe(b.dataset.ex));
  FB.liga(); FB.ordem(lista.map(e => e.id)); avisar();
}

/* ================= detalhe ================= */
let detalhe = { ex: null, aba: "como", musc: true };
function abrirDetalhe(id) {
  const ex = exById(id); if (!ex) return;
  detalhe.ex = ex; detalhe.aba = "como"; detalhe.musc = true;
  $("#exm-title").textContent = ex.nome;
  $("#ex-modal").hidden = false; document.body.style.overflow = "hidden";
  $("#exm-musc-btn").setAttribute("aria-pressed", "true");
  $("#exm-fallback").innerHTML = `<div><span class="em">${ex.icone}</span>Carregando o personagem 3D…</div>`;
  $("#exm-musc").innerHTML = "<b>Trabalha</b>" + musChips(ex);
  pintarAba(); $("#exm-dose").textContent = doseDe(ex.id, faseIdx()) ? "Na sua fase: " + doseDe(ex.id, faseIdx()) : "";
  $("#exm-play").innerHTML = I("pause"); $("#exm-scrub").value = 0;
  $$("#exm-vel .chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.v === "1"));
  $("#exm-slot").querySelector(".vb-chips.vb-left").style.display = ex.clip ? "none" : "";
  $("#exm-scrub").parentElement.style.opacity = ex.clip ? ".35" : "1"; $("#exm-scrub").disabled = !!ex.clip;
  ensureViewer().then(() => {
    if ($("#ex-modal").hidden) return;
    $("#exm-fallback").innerHTML = ""; mostrarCanvas($("#exm-slot"));
    PV3D.setExercise(ex); PV3D.setSpeed(1); PV3D.setAuto(true); PV3D.play(true); PV3D.setMuscles(true); PV3D.onCycle(null);
    PV3D.onFrame((t) => { if (PV3D.isPlaying() && !ex.clip) $("#exm-scrub").value = Math.round(t * 1000); });
    PV3D.start();
  }).catch(() => { $("#exm-fallback").innerHTML = `<div><span class="em">${ex.icone}</span>O 3D não abriu neste aparelho.<br>Leia os passos abaixo.</div>`; });
}
function fecharDetalhe() { $("#ex-modal").hidden = true; document.body.style.overflow = ""; if (window.PV3D && v3 === "pronto") { PV3D.stop(); PV3D.onFrame(null); } guardarCanvas(); FB.fila(); }
function pintarAba() {
  const ex = detalhe.ex, b = $("#exm-body"); if (!ex) return;
  $$("#exm-tabs button").forEach(x => x.setAttribute("aria-pressed", x.dataset.t === detalhe.aba));
  if (detalhe.aba === "como") b.innerHTML = ex.passos.map((p, i) => `<div class="passo"><div class="n">${i + 1}</div><div><b>${H(p[0])}</b><span>${H(p[1])}</span></div></div>`).join("");
  else if (detalhe.aba === "erros") b.innerHTML = ex.erros.map(e => `<div class="erro"><i>✕</i><span>${H(e)}</span></div>`).join("");
  else b.innerHTML = `<div class="var2"><div><b>Mais fácil</b>${H(ex.facil)}</div><div><b>Mais difícil</b>${H(ex.dificil)}</div></div>`;
}
/* ================= treino guiado ================= */
const P = { on: false, steps: [], i: 0, ph: "prep", t: 0, paused: false, reps: 0, kind: "", auto: true, voz: false, elapsed: 0, fi: 0, timer: 0, done: false, rpe: 2, wl: null, ultimoBip: -1, blocos: [] };
let actx = null;
function bip(freq, dur, vol) { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = freq || 880; g.gain.value = vol || 0.08; o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + (dur || 0.12)); } catch (e) { /* sem som */ } }
function falar(t) { if (!P.voz || !window.speechSynthesis) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = "pt-BR"; u.rate = 1.02; speechSynthesis.speak(u); } catch (e) { /* ignora */ } }
async function wake() { try { if (navigator.wakeLock) P.wl = await navigator.wakeLock.request("screen"); } catch (e) { /* ignora */ } }
function liberar() { try { if (P.wl) P.wl.release(); } catch (e) { /* ignora */ } P.wl = null; }

function iniciarTreino(kind) {
  if (kind === "descanso") return;
  const fi = faseIdx(), steps = buildSteps(kind, fi);
  Object.assign(P, { on: true, steps, i: 0, kind, fi, paused: false, done: false, elapsed: 0, reps: 0, rpe: 2, ph: "prep", t: 0 });
  // blocos para a barra de progresso (agrupa séries e descansos do mesmo exercício)
  P.blocos = []; let ult = null;
  steps.forEach((s, i) => { const chave = s.k === "cardio" ? "c" + i : (s.k === "work" ? "w" + s.ex : ult); if (s.k === "rest") { P.blocos.push(P.blocos[P.blocos.length - 1]); return; } if (chave !== ult) { ult = chave; P.blocos.push((P.blocos.length ? Math.max(...P.blocos) + 1 : 0)); } else P.blocos.push(P.blocos[P.blocos.length - 1]); });
  $("#player").hidden = false; document.body.style.overflow = "hidden";
  $("#pl-fim").hidden = true; $("#pl-sair").hidden = true;
  $("#pl-fallback").innerHTML = '<div><span class="em">⏳</span>Carregando…</div>';
  wake();
  ensureViewer().then(() => { if (!P.on) return; $("#pl-fallback").innerHTML = ""; mostrarCanvas($("#pl-slot")); PV3D.setAuto(true); PV3D.onFrame(null); PV3D.start(); entrar(0); })
    .catch(() => { $("#pl-fallback").innerHTML = ""; entrar(0); });
  clearInterval(P.timer); P.timer = setInterval(tick, 100);
  if (actx && actx.state === "suspended") actx.resume();
  bip(660, .05, .02);
}
function sairDoTreino() {
  P.on = false; clearInterval(P.timer); liberar(); if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch (e) { /* ok */ }
  $("#player").hidden = true; document.body.style.overflow = "";
  if (window.PV3D && v3 === "pronto") { PV3D.stop(); PV3D.onCycle(null); PV3D.onFrame(null); } guardarCanvas();
}
function step() { return P.steps[P.i]; }
function entrar(i) {
  if (i >= P.steps.length) { terminar(); return; }
  if (i < 0) i = 0;
  P.i = i; P.t = 0; P.reps = 0; P.ultimoBip = -1;
  const s = step(), e = exById(s.ex || (s.next && s.next.ex));
  P.ph = s.k === "work" ? "prep" : "run";
  if (window.PV3D && v3 === "pronto" && e) { PV3D.setExercise(e); PV3D.setSpeed(1); PV3D.play(!P.paused); PV3D.setMuscles(true); PV3D.setAuto(true); }
  if (s.k === "work") falar("Próximo: " + e.nome + (s.reps ? ", " + (s.nota ? s.nota : s.reps + " repetições") : ", " + s.seg + " segundos"));
  else if (s.k === "rest") falar("Descanso. Depois: " + (exById(s.next.ex).nome));
  else falar(s.rot);
  desenhar();
}
function entrarCorrida() {
  const s = step(); P.ph = "run"; P.t = 0; P.reps = 0;
  const e = exById(s.ex);
  if (window.PV3D && v3 === "pronto") { PV3D.setExercise(e, { t: 0 }); PV3D.setSpeed(1); PV3D.play(!P.paused); }
  bip(990, .2, .1); desenhar();
}
function aoCiclo(n) {
  const s = step(); if (!P.on || !s || s.k !== "work" || P.ph !== "run" || !s.reps) return;
  P.reps = n; bip(700, .05, .05);
  if (P.auto && P.reps >= s.reps) { bip(990, .2, .1); setTimeout(() => { if (P.on && step() === s) entrar(P.i + 1); }, 350); }
  desenhar();
}
function tick() {
  if (!P.on || P.paused || P.done) return;
  P.t += 0.1; P.elapsed += 0.1;
  const s = step(); if (!s) return;
  if (s.k === "work" && P.ph === "prep") {
    const r = 3 - P.t, n = Math.ceil(r); if (n !== P.ultimoBip && n > 0) { P.ultimoBip = n; bip(520, .08, .06); }
    if (r <= 0) entrarCorrida();
  } else if (s.k === "work" && s.reps && P.ph === "run") {   // repetições contadas pelo relógio (no ritmo da animação)
    if (P.auto) { const per = (exById(s.ex) || {}).period || 3, r = Math.floor(P.t / per); if (r !== P.reps) { P.reps = r; bip(700, .05, .05); if (P.reps >= s.reps) { bip(990, .2, .1); entrar(P.i + 1); return; } } }
  } else if (s.k === "work" && !s.reps) {   // exercício por tempo
    const r = s.seg - P.t, n = Math.ceil(r); if (n <= 3 && n > 0 && n !== P.ultimoBip) { P.ultimoBip = n; bip(620, .08, .06); }
    if (r <= 0) { bip(990, .2, .1); entrar(P.i + 1); return; }
  } else if (s.k === "rest" || s.k === "cardio") {
    const r = s.seg - P.t, n = Math.ceil(r); if (n <= 3 && n > 0 && n !== P.ultimoBip) { P.ultimoBip = n; bip(620, .08, .06); }
    if (r <= 0) { bip(990, .2, .1); entrar(P.i + 1); return; }
  }
  desenhar();
}
function desenhar() {
  const s = step(); if (!s) return;
  const e = exById(s.ex || (s.next && s.next.ex)) || {};
  const ring = $("#pl-ring"), C = 326.7;
  const frac = f => { ring.style.strokeDashoffset = String(C * (1 - Math.max(0, Math.min(1, f)))); };
  const badge = $("#pl-badge"); badge.className = "pl-badge" + (s.k === "rest" ? " rest" : "");
  ring.classList.toggle("rest", s.k === "rest");
  $("#pl-feita").hidden = !(s.k === "work" && P.ph === "run" && s.reps && !P.auto);
  $("#pl-mais").hidden = s.k !== "rest";
  const nome = e.nome || "";
  $("#pl-musc").innerHTML = (e.musc || []).map(m => `<span class="musc">${H(MUS()[m] || m)}</span>`).join("");
  if (s.k === "work") {
    $("#pl-titulo").textContent = nome;
    $("#pl-sub").textContent = "Série " + s.serie + " de " + s.series + " · " + (s.reps ? (s.nota ? s.nota : s.reps + " repetições") : s.seg + " segundos");
    if (P.ph === "prep") { badge.textContent = "Prepare-se"; $("#pl-big").textContent = Math.max(1, Math.ceil(3 - P.t)); $("#pl-peq").textContent = "comece em"; frac((3 - P.t) / 3); }
    else if (s.reps) {
      const per = (exById(s.ex) || {}).period || 3;
      badge.textContent = P.auto ? "Acompanhe o movimento" : "Faça no seu ritmo";
      if (P.auto) { $("#pl-big").textContent = P.reps; $("#pl-peq").textContent = "de " + s.reps; frac(P.t / (per * s.reps)); }
      else { $("#pl-big").textContent = s.reps; $("#pl-peq").textContent = "repetições"; frac(0); }
    } else { badge.textContent = "Segure firme"; $("#pl-big").textContent = Math.max(0, Math.ceil(s.seg - P.t)); $("#pl-peq").textContent = "segundos"; frac(P.t / s.seg); }
  } else if (s.k === "rest") {
    badge.textContent = "Descanso"; $("#pl-titulo").textContent = "Descanse e respire"; $("#pl-sub").textContent = "Próximo: " + nome + (s.next.nota ? " · " + s.next.nota : "");
    $("#pl-big").textContent = Math.max(0, Math.ceil(s.seg - P.t)); $("#pl-peq").textContent = "segundos"; frac(1 - P.t / s.seg);
  } else {
    badge.textContent = s.rot; $("#pl-titulo").textContent = s.rot;
    $("#pl-sub").textContent = s.ex === "trote" ? "Trote leve: ainda dá para falar frases curtas" : "Ritmo em que dá para conversar";
    $("#pl-big").textContent = mmss(s.seg - P.t); $("#pl-peq").textContent = "restante"; frac(1 - P.t / s.seg);
  }
  $("#pl-prog").innerHTML = (() => { const n = Math.max(...P.blocos) + 1, cur = P.blocos[P.i]; return Array.from({ length: n }, (_, b) => `<i class="${b < cur ? "ok" : b === cur ? "on" : ""}"></i>`).join(""); })();
  $("#pl-play").innerHTML = ICO(P.paused ? "play" : "pause", 30); $("#pl-play").setAttribute("aria-label", P.paused ? "Continuar" : "Pausar");
}
function proxima(delta) {
  let i = P.i + delta;
  if (delta < 0) { // volta para o início do exercício atual ou do anterior
    if (P.t > 3 || P.i === 0) i = P.i; else { i = P.i - 1; while (i > 0 && P.steps[i].k === "rest") i--; }
  }
  if (delta > 0 && step().k === "rest") i = P.i + 1;
  entrar(i);
}
function terminar() {
  P.done = true; clearInterval(P.timer); liberar();
  
  const min = Math.max(1, Math.round(P.elapsed / 60)), series = P.steps.filter(s => s.k === "work").length;
  $("#pl-resumo").textContent = min + " min de treino" + (series ? " · " + series + " séries" : "") + " · " + TITULO[P.kind];
  $("#pl-fim").hidden = false; bip(660, .15, .08); setTimeout(() => bip(880, .2, .08), 180); setTimeout(() => bip(1100, .3, .08), 380);
  falar("Treino concluído. Parabéns!");
}
function salvarTreino() {
  const k = iso(new Date());
  S.sess[k] = { dur: Math.max(1, Math.round(P.elapsed / 60)), rpe: P.rpe, tipo: P.kind, fase: P.fi + 1 };
  save(); sairDoTreino(); refresh();
}

/* ================= tela principal ================= */
function streak() {
  const feito = d => !!S.sess[iso(d)]; let n = 0; const d = new Date(); d.setHours(0, 0, 0, 0);
  if (!feito(d)) d.setDate(d.getDate() - 1);
  for (let g = 0; g < 400; g++) { const dow = (d.getDay() + 6) % 7; if (feito(d)) n++; else if (dow !== 6) break; d.setDate(d.getDate() - 1); }
  return n;
}
const ICO_DIA = { forca: "dumbbell", cardio: "footprints", leve: "heart-pulse", descanso: "bed" };
function renderSemanaEStats() {
  const ws = weekStart(new Date()), td = iso(new Date());
  $("#tr-week").innerHTML = DIAS.map((n, i) => { const d = new Date(ws); d.setDate(d.getDate() + i); const k = iso(d), ok = !!S.sess[k], t = TIPO_DIA[i];
    return `<button class="dayc${k === td ? " hoje" : ""}${ok ? " feito" : ""}${t === "descanso" ? " desc" : ""}" data-d="${k}" aria-label="${n}: ${TITULO[t]}${ok ? ", feito" : ""}"><b>${n}</b><i>${ok ? I("check", 16) : I(ICO_DIA[t], 16)}</i><small>${t === "forca" ? "Força" : t === "cardio" ? "Esteira" : t === "leve" ? "Leve" : "Folga"}</small></button>`; }).join("");
  $$("[data-d]", $("#tr-week")).forEach(b => b.onclick = () => { const k = b.dataset.d; if (S.sess[k]) delete S.sess[k]; else S.sess[k] = 1; save(); refresh(); });
  $("#tr-streak").textContent = streak();
  const ks = Object.keys(S.sess).sort(), tot = ks.length, min = ks.reduce((a, k) => a + (typeof S.sess[k] === "object" ? S.sess[k].dur || 0 : 0), 0);
  $("#tr-stats").innerHTML = `<div>${I("trophy", 20)}<b>${tot}</b><span>treinos feitos</span></div><div>${I("flame", 20)}<b>${treinosSemana()}</b><span>nesta semana</span></div><div>${I("clock", 20)}<b>${min}</b><span>minutos</span></div>`;
  $("#tr-hist").innerHTML = ks.slice(-12).map(k => { const v = S.sess[k]; return `<span class="e" title="${k}">${typeof v === "object" ? ["", "😌", "👍", "😅"][v.rpe] || "✓" : "✓"}</span>`; }).join("") || '<span class="tv-mini">Seus treinos aparecem aqui.</span>';
}
function renderTreinoTela() {
  if (!$("#tr-week")) return;
  const fi = faseIdx(), hoje = hojeIdx(), tipoHoje = TIPO_DIA[hoje], folga = tipoHoje === "descanso";
  $("#tr-fase").textContent = FASES[fi].n;
  const h = new Date().getHours(); $("#tr-oi").textContent = (h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite") + ", Rogério";
  const kind = escolha || (folga ? "forca" : tipoHoje);
  const pick = $("#tr-pick");
  pick.innerHTML = ["forca", "cardio", "leve"].map(k => `<button role="tab" data-k="${k}" aria-selected="${k === kind}">${I(ICO_DIA[k], 18)}<span>${k === "forca" ? "Força" : k === "cardio" ? "Esteira" : "Leve"}</span>${k === tipoHoje ? "<em>hoje</em>" : ""}</button>`).join("");
  $$("button", pick).forEach(b => b.onclick = () => { escolha = b.dataset.k; renderTreinoTela(); });
  const steps = buildSteps(kind, fi), mins = Math.round(estSeg(steps) / 60), nEx = kind === "forca" ? FORCA[fi].length : 0, nSer = steps.filter(s => s.k === "work").length;
  const semEscolha = !escolha;
  $("#tr-titulo").textContent = folga && semEscolha ? "Hoje é dia de descanso" : TITULO[kind];
  $("#tr-meta").textContent = folga && semEscolha ? "Descansar faz parte do plano. Quer se mexer mesmo assim? Veja uma prévia da força abaixo." : FASES[fi].meta;
  $("#tr-pills").innerHTML = `<span>${I("clock", 16)}${mins} min</span>${nEx ? `<span>${I("dumbbell", 16)}${nEx} exercícios</span><span>${I("repeat", 16)}${nSer} séries</span>` : `<span>${I("activity", 16)}${kind === "cardio" ? (fi === 0 ? "Ritmo contínuo" : "Intervalos") : "Ritmo leve"}</span>`}`;
  $("#tr-start").querySelector("span").textContent = "Começar " + TITULO[kind].toLowerCase();
  $("#tr-start").onclick = () => iniciarTreino(kind);
  renderSemanaEStats();
  renderLista(kind, fi, tipoHoje);
  // roteiro
  $("#tr-linha").innerHTML = FASES.map((f, i) => { const a = pd(f.ini), b = pd(f.ate), p = Math.max(0, Math.min(1, (new Date() - a) / (b - a)));
    return `<div class="fase${i === fi ? " atual" : ""}"><h4>${f.n}</h4><span class="tv-mini">${f.per}</span><div>${H(f.meta)}</div><ul>${f.resumo.map(r => "<li>" + H(r) + "</li>").join("")}</ul>${i === fi ? `<div class="tbar"><i style="width:${(p * 100).toFixed(0)}%"></i></div>` : ""}</div>`; }).join("");
  // medidas
  const ms = [...S.measures].sort((a, b) => a.d.localeCompare(b.d));
  if (ms.length < 2) { $("#m-chart").innerHTML = ms.length ? '<p class="tv-mini">Última: ' + ms[0].p + " kg · cintura " + ms[0].c + " cm. Salve mais uma medida para ver o gráfico.</p>" : '<p class="tv-mini">Salve a primeira medida para começar.</p>'; return; }
  const W = 420, Hh = 150, Pd = 26;
  const line = (key, col) => { const v = ms.map(m => num(m[key])).filter(x => x > 0); if (v.length < 2) return ""; const mn = Math.min(...v) - 1, mx = Math.max(...v) + 1;
    const pts = ms.filter(m => num(m[key]) > 0).map((m, i, a) => [Pd + (W - 2 * Pd) * i / (a.length - 1), Hh - Pd - (Hh - 2 * Pd) * (num(m[key]) - mn) / (mx - mn)]);
    return `<polyline fill="none" stroke="${col}" stroke-width="2.5" points="${pts.map(p => p.join(",")).join(" ")}"/>` + pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${col}"/>`).join("") + `<text x="${Pd}" y="${key === "p" ? 14 : 30}" font-size="11" fill="${col}">${key === "p" ? "Peso (kg)" : "Cintura (cm)"}: ${v[0]} → ${v[v.length - 1]}</text>`; };
  $("#m-chart").innerHTML = `<svg viewBox="0 0 ${W} ${Hh}" width="100%" role="img" aria-label="Evolução do peso e da cintura">${line("p", "#ff7a3a")}${line("c", "#4be3a0")}</svg>`;
}

/* ================= ligações ================= */
function icones(root) { $$("i[data-i]", root || document).forEach(el => { el.outerHTML = I(el.dataset.i, +el.dataset.s || 20); }); }
function treinoInit() {
  icones(); ligarLista();
  renderLib();
  $("#m-add").onclick = () => { const d = $("#m-d").value || iso(new Date()), p = num($("#m-p").value), c = num($("#m-c").value); if (!p && !c) return; S.measures.push({ d, p, c }); $("#m-p").value = $("#m-c").value = ""; save(); refresh(); };
  // detalhe
  $("#exm-close").onclick = fecharDetalhe; $("#ex-modal").addEventListener("click", e => { if (e.target.id === "ex-modal") fecharDetalhe(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { if (!$("#ex-modal").hidden) fecharDetalhe(); } });
  $("#exm-tabs").onclick = e => { const b = e.target.closest("button"); if (b) { detalhe.aba = b.dataset.t; pintarAba(); } };
  $$("[data-cam]", $("#ex-modal")).forEach(b => b.onclick = () => { if (v3 === "pronto") PV3D.setCamera(b.dataset.cam); });
  $("#exm-musc-btn").onclick = e => { detalhe.musc = !detalhe.musc; e.currentTarget.setAttribute("aria-pressed", detalhe.musc); if (v3 === "pronto") PV3D.setMuscles(detalhe.musc); };
  $("#exm-play").onclick = () => { if (v3 !== "pronto") return; const on = !PV3D.isPlaying(); PV3D.play(on); $("#exm-play").innerHTML = I(on ? "pause" : "play"); };
  $("#exm-scrub").oninput = e => { if (v3 !== "pronto") return; PV3D.setT(e.target.value / 1000); $("#exm-play").innerHTML = I("play"); };
  $("#exm-vel").onclick = e => { const b = e.target.closest("button"); if (!b) return; $$("#exm-vel .chip").forEach(c => c.setAttribute("aria-pressed", c === b)); if (v3 === "pronto") PV3D.setSpeed(+b.dataset.v); };
  // treino guiado
  $("#pl-close").onclick = () => { $("#pl-sair").hidden = false; P.paused = true; if (v3 === "pronto") PV3D.play(false); };
  $("#pl-continuar").onclick = () => { $("#pl-sair").hidden = true; P.paused = false; if (v3 === "pronto") PV3D.play(true); desenhar(); };
  $("#pl-sair-ok").onclick = sairDoTreino;
  $("#pl-play").onclick = () => { P.paused = !P.paused; if (v3 === "pronto") PV3D.play(!P.paused); if (actx && actx.state === "suspended") actx.resume(); desenhar(); };
  $("#pl-next").onclick = () => proxima(1); $("#pl-prev").onclick = () => proxima(-1);
  $("#pl-voz").onclick = () => { P.voz = !P.voz; $("#pl-voz").innerHTML = I(P.voz ? "volume-2" : "volume-x"); if (P.voz) falar("Voz ligada"); else if (window.speechSynthesis) speechSynthesis.cancel(); };
  $("#pl-auto").onchange = e => { P.auto = e.target.checked; desenhar(); };
  $("#pl-feita").onclick = () => { bip(990, .2, .1); entrar(P.i + 1); };
  $("#pl-mais").onclick = () => { const s = step(); if (s && s.k === "rest") s.seg += 15; desenhar(); };
  $("#pl-rpe").onclick = e => { const b = e.target.closest("button"); if (!b) return; P.rpe = +b.dataset.r; $$("#pl-rpe button").forEach(x => x.setAttribute("aria-pressed", x === b)); };
  $("#pl-salvar").onclick = salvarTreino;
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && P.on && !P.done) wake(); });
}
function startViewer() { ensureViewer(); FB.liga(); }
function stopViewer() { FB.parar(); if (window.PV3D && v3 === "pronto" && $("#ex-modal").hidden && !P.on) PV3D.stop(); }
window.__FB = FB; window.treinoInit = treinoInit; window.renderTreino = renderTreinoTela; window.startViewer = startViewer; window.stopViewer = stopViewer;
})();
