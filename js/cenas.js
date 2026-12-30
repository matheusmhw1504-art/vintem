// Cenas vivas. Cada uma devolve { parar() } e só desenha quando algo se move.
import * as T from '../vendor/three.js';
import { palco, chao, mat, geoMoeda, logo, marca, objeto, formaV, papel, avesso, passoTraco } from './modelos.js';
import dados from './palavra.js';

const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const mola = (v = 0, k = 110, c = 17) => ({ v, a: v, d: 0, passo(t) { for (let n = Math.ceil(t / .012), dt = t / (n || 1); n > 0; n--) { this.d += ((this.a - this.v) * k - this.d * c) * dt; this.v += this.d * dt; } return Math.abs(this.a - this.v) > .0006 || Math.abs(this.d) > .002; } });

// Laço único: mede, desenha sob demanda, para fora da tela ou com a aba escondida.
// capa = impressão clara sobre o verde da capa; senão, tinta sobre papel.
const FOLHA = { papel: '#ffffff', capa: '#0b4a3e', folha: '#edf3ea' };
const tinge = (f) => { avesso.value = f === 'capa' ? 1 : 0; (papel.value = papel.value || new T.Color()).set(FOLHA[f]); };
function laco(canvas, p, ajustar, passo, fundo = 'papel', fino = 5.4) {
  let id = 0, antes = 0, visivel = false, fim = false, w = 0, hh = 0;
  const pinta = () => { tinge(fundo); passoTraco.value = Math.max(6, Math.min(40, hh / (2 * p.cam.position.length() * Math.tan(p.cam.fov * Math.PI / 360)) / fino)); p.r.render(p.cena, p.cam); };
  const quadro = (t) => { id = 0; if (fim || !visivel || document.hidden) return; const dt = Math.min(.1, (t - (antes || t)) / 1000); antes = t; const mais = passo(dt, t / 1000); pinta(); if (mais) pedir(); else antes = 0; };
  const pedir = () => { if (!id && !fim) id = requestAnimationFrame(quadro); };
  const medir = () => { const a = canvas.clientWidth, b = canvas.clientHeight; if (!a || !b || (a === w && b === hh)) return; w = a; hh = b; p.r.setSize(a, b, false); p.cam.aspect = a / b; ajustar(a, b); p.cam.updateProjectionMatrix(); if (visivel) pinta(); pedir(); };
  const ro = new ResizeObserver(medir); ro.observe(canvas);
  const io = new IntersectionObserver((e) => { visivel = e[0].isIntersecting; if (visivel) { medir(); pedir(); } }); io.observe(canvas);
  const vis = () => pedir(); document.addEventListener('visibilitychange', vis);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); canvas.dispatchEvent(new CustomEvent('sem3d', { bubbles: true })); });
  return { pedir, parar() { fim = true; cancelAnimationFrame(id); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', vis);
    p.cena.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); p.r.dispose(); p.r.forceContextLoss(); } };
}

/* Abertura: uma coluna por ano. Cobre é o guardado, ouro é o que rendeu. Cada moeda vale R$ 500. */
export const POR_MES = 100, TAXA = 1, MOEDA = 500;
export function juros(ano) { const n = ano * 12, i = TAXA / 100, total = POR_MES * ((Math.pow(1 + i, n) - 1) / i); return { guardado: POR_MES * n, rendeu: total - POR_MES * n, total }; }
export function moedas(canvas, { anos = 10, rotulos } = {}) {
  tinge('papel');
  const p = palco(canvas, { fov: 21, dpr: 2 }), g = new T.Group(); p.cena.add(g); chao(p.cena, p.luz, 9, .3);
  const R = .43, H = .128, MAX = 10, geo = geoMoeda(R, H, 40), lista = [], m = new T.Object3D(), px = (k) => (k - 4.5) * 1.04, pz = (k) => (4.5 - k) * .34;
  for (let k = 0; k < MAX; k++) { const j = juros(k + 1), a = Math.round(j.guardado / MOEDA), b = Math.round(j.rendeu / MOEDA); for (let i = 0; i < a + b; i++) lista.push({ k, i, ouro: i >= a, x: px(k) + Math.sin(i * 2.1 + k) * .016, z: pz(k) + Math.cos(i * 1.6 + k) * .016, y: H / 2 + i * H, giro: i * 1.3, t: -1, on: false, s: 0 }); }
  const nC = lista.filter((q) => !q.ouro).length, cob = new T.InstancedMesh(geo, mat('cobre'), nC), our = new T.InstancedMesh(geo, mat('ouro'), lista.length - nC);
  let ic = 0, io = 0; for (const q of lista) q.id = q.ouro ? io++ : ic++;
  for (const im of [cob, our]) { im.castShadow = im.receiveShadow = true; im.frustumCulled = false; g.add(im); }
  let ate = 0, agora = 0; const rx = mola(0, 60, 14), ry = mola(-.0, 60, 14);
  const poe = (q, y, s) => { m.position.set(q.x, y, q.z); m.rotation.set(0, q.giro, 0); m.scale.setScalar(Math.max(s, .0001)); m.updateMatrix(); (q.ouro ? our : cob).setMatrixAt(q.id, m.matrix); };
  const mudar = (n, seco) => { const cai = n > ate; let ord = 0; for (const q of lista) { const on = q.k < n; if (on === q.on) continue; q.on = on; q.t = seco || calmo() ? 99 : on ? -((q.k - (cai ? ate : 0)) * .11 + q.i * .011) : 0; ord++; } ate = n; if (ord) L.pedir(); };
  const L = laco(canvas, p, (w, h) => {
    // enquadra a escada inteira em qualquer proporção
    const larg = 10.9, alt = 7.5, f = Math.tan(p.cam.fov * Math.PI / 360), d = Math.max(alt / 2 / f, larg / 2 / f / (w / h)) + 2; p.cam.position.set(0, d * .27 + 2.5, d * .97); p.cam.lookAt(0, 2.62, 0); p.cam.updateMatrixWorld(); p.cam.updateProjectionMatrix();
    if (rotulos) rotulos.forEach((e, k) => { const v = new T.Vector3(px(k), 0, pz(k) + R + .12).project(p.cam); e.style.transform = `translate(${((v.x + 1) / 2 * w).toFixed(1)}px,${((1 - v.y) / 2 * h).toFixed(1)}px) translate(-50%,2px)`; });
  }, (dt) => {
    let mais = false; agora += dt;
    for (const q of lista) {
      if (q.on) { if (q.t < 1) { q.t += dt; mais = true; } const t = Math.max(0, Math.min(1, q.t / .46)); if (q.t < 0) { q.s = 0; poe(q, q.y, 0); continue; } q.s = 1;
        const y = t < .72 ? (1 - (t / .72) ** 2) * 6.5 : Math.sin((t - .72) / .28 * Math.PI) * .12; poe(q, q.y + (q.t > 2 ? 0 : y), 1); }
      else if (q.s > 0) { q.s = Math.max(0, q.s - dt * 7); mais = true; poe(q, q.y, q.s); } else poe(q, q.y, 0);
    }
    cob.instanceMatrix.needsUpdate = our.instanceMatrix.needsUpdate = true;
    const a = rx.passo(dt), b = ry.passo(dt); g.rotation.set(rx.v, ry.v, 0); return mais || a || b;
  });
  const alvo = canvas.parentElement, mv = (e) => { if (e.pointerType !== 'mouse' || calmo()) return; const r = alvo.getBoundingClientRect(); ry.a = ((e.clientX - r.left) / r.width - .5) * .2; rx.a = ((e.clientY - r.top) / r.height - .5) * .05; L.pedir(); }, sai = () => { rx.a = ry.a = 0; L.pedir(); };
  alvo.addEventListener('pointermove', mv); alvo.addEventListener('pointerleave', sai);
  mudar(anos, calmo()); return { mudar, parar: L.parar };
}

/* Peça que gira com o dedo ou o mouse: o logo, a marca ou o objeto de um tema. */
const GENTE = ['bia', 'caio', 'tina'];
export function peca(canvas, oque, { cor = 'branco', fundo = 'papel' } = {}) {
  tinge(fundo);
  const p = palco(canvas, { fov: 24, sombra: false }), g = new T.Group(), o = oque === 'logo' ? logo(cor) : oque === 'marca' ? marca(dados, cor) : objeto(oque);
  const b = new T.Box3().setFromObject(o), c = b.getCenter(new T.Vector3()), s = b.getSize(new T.Vector3()); if (GENTE.includes(oque)) { c.y = 1.02; s.y = 1.66; s.x = s.z = .9; } o.position.sub(c); g.add(o); p.cena.add(g);
  const moeda = o.userData.moeda, obj = !moeda, base = oque === 'marca' ? -.16 : -.42; let ang = 0, solto = 0, vel = 0, x0 = null, y0 = 0, tempo = 0; const ry = mola(base, 40, 9), rx = mola(obj ? .26 : .03, 60, 12);
  let giro = calmo() ? 0 : 0;
  const L = laco(canvas, p, (w, h) => { const f = Math.tan(p.cam.fov * Math.PI / 360), larg = Math.max(s.x, obj ? Math.hypot(s.x, s.z) : s.x) * 1.12, alt = s.y * (obj ? 1.42 : 1.2); const d = Math.max(alt / 2 / f, larg / 2 / f / (w / h)) + s.z / 2; p.cam.position.set(0, 0, d); p.cam.lookAt(0, 0, 0); }, (dt) => {
    tempo += dt; const q = calmo(); if (x0 === null && !q) ry.a = base + Math.sin(tempo * .55) * (oque === 'marca' ? .1 : .2) + solto;
    const a = ry.passo(dt), b2 = rx.passo(dt); g.rotation.set(rx.v, ry.v, 0);
    if (moeda) { vel += ((q ? 0 : 1.1) - vel) * Math.min(1, dt * 1.4); ang += vel * dt; moeda.rotation.y = q && vel < .02 ? .25 : ang; }
    return !q || a || b2 || vel > .02;
  }, fundo, GENTE.includes(oque) || oque === 'marca' ? 3.3 : 5.4);
  canvas.style.touchAction = 'pan-y'; canvas.style.cursor = 'grab';
  canvas.addEventListener('pointerdown', (e) => { if (x0 !== null) return; canvas.setPointerCapture(e.pointerId); x0 = e.clientX; y0 = ry.a; canvas.style.cursor = 'grabbing'; vel = 14; L.pedir(); });
  canvas.addEventListener('pointermove', (e) => { if (x0 === null) return; ry.a = y0 + (e.clientX - x0) * .011; L.pedir(); });
  const fim = () => { if (x0 === null) return; x0 = null; canvas.style.cursor = 'grab'; const v = ry.a - base; solto = obj ? v : 0; if (!obj) { const n = Math.round(ry.v / 6.2832) * 6.2832; ry.v -= n; ry.a -= n; } L.pedir(); };
  canvas.addEventListener('pointerup', fim); canvas.addEventListener('pointercancel', fim); return { parar: L.parar };
}

/* Trilha do médio: cada degrau é 17% mais alto que o anterior. */
export function trilha(canvas, itens, abrir) {
  tinge('papel');
  const p = palco(canvas, { fov: 9, dpr: 2 }), n = itens.length, W = 1.3, passos = []; chao(p.cena, p.luz, 8, .2, '#0b3a30');
  itens.forEach((it, k) => {
    const h = .62 * Math.pow(1.17, k), cor = it.feito ? 'verde' : it.agora ? 'cobre' : 'limpo', x = (k - (n - 1) / 2) * W, d = new T.Mesh(new T.RoundedBoxGeometry(W - .07, h, 1.5, 5, .07), mat(cor)); d.position.set(x, h / 2, 0); d.castShadow = d.receiveShadow = true; d.userData.k = k;
    const o = objeto(it.id), g = new T.Group(); o.scale.setScalar(.45); o.rotation.y = -.42; g.add(o); g.position.set(x, h, .05); p.cena.add(d, g);
    if (it.feito) { const e = new T.ExtrudeGeometry(formaV(), { depth: .2, bevelEnabled: false }); e.scale(.15, .15, .1); const v = new T.Mesh(e, mat('branco')); v.position.set(x, h / 2, .75); p.cena.add(v); }
    passos.push({ d, g, o, h, y: mola(calmo() ? 0 : 1.4 + k * .22, 120, 15), r: mola(-.42, 90, 12), agora: it.agora });
  });
  let sobre = -1, tempo = 0; const topo = .62 * Math.pow(1.17, n - 1) + 1.25;
  const L = laco(canvas, p, (w, h) => { const f = Math.tan(p.cam.fov * Math.PI / 360), d = Math.max((topo + .75) / 2 / f, n * W / 2 / f / (w / h)); const sobra = d * f * 2 - topo - .75, alvoY = topo / 2 - .1 + Math.max(0, sobra / 2); p.cam.position.set(0, alvoY + d * .2, d); p.cam.lookAt(0, alvoY, 0); }, (dt) => {
    tempo += dt; let mais = false; passos.forEach((q, k) => { if (sobre !== -2) q.y.a = k === sobre ? .16 : 0; q.r.a = -.42 + (k === sobre ? .55 : 0); if (q.y.passo(dt)) mais = true; if (q.r.passo(dt)) mais = true; q.g.position.y = q.h + Math.max(0, q.y.v); q.o.rotation.y = q.r.v; }); return mais;
  }, 'papel', 3.9);
  const raio = new T.Raycaster(), acha = (e) => { const r = canvas.getBoundingClientRect(); raio.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), p.cam); const a = raio.intersectObjects(passos.map((q) => q.d))[0]; if (a) return a.object.userData.k; const x = raio.ray.at(p.cam.position.z, new T.Vector3()).x, k = Math.round(x / W + (n - 1) / 2); return k >= 0 && k < n && raio.intersectObject(passos[k].g, true).length ? k : -1; };
  const foco = (k) => { if (k === sobre) return; sobre = k; canvas.style.cursor = k >= 0 ? 'pointer' : ''; L.pedir(); };
  canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') foco(acha(e)); }); canvas.addEventListener('pointerleave', () => foco(-1)); canvas.addEventListener('click', (e) => { const k = acha(e); if (k >= 0) abrir(itens[k].id); });
  return { foco, parar: L.parar };
}
