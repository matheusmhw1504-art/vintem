// Tudo que é 3D na Vintém nasce aqui: materiais, moeda, logo e um objeto por tema.
import * as T from '../vendor/three.js';

export const COR = { verde: '#0E6F5E', tinta: '#0B2622', patina: '#6FB9A5', claro: '#C4E4D9', branco: '#F6FAF7', pessego: '#FFC79E', cobre: '#C9703C', ouro: '#F0B63E', ruim: '#D2432F' };
const memo = {};
/* Gravura: a luz da cena vira traço, como na impressão de uma cédula.
   Quanto mais escuro o ponto, mais grosso o traço. As linhas seguem a forma do objeto e giram com ele. */
export const TINTA = { verde: '#0B4A3E', cobre: '#A3441A', preto: '#14211E' };
export const papel = { value: null }, passoTraco = { value: 24 }, avesso = { value: 0 }; // avesso: impressão clara sobre capa escura
const DO = { limpo: ['verde', -.44], branco: ['verde', 0], claro: ['verde', .1], patina: ['verde', .42], verde: ['verde', .8], tinta: ['preto', .97], pessego: ['cobre', .34], cobre: ['cobre', .64], ouro: ['verde', .6], aco: ['preto', .4] };
export function mat(nome) {
  if (memo[nome]) return memo[nome];
  const [t, tom] = DO[nome] || DO.verde; papel.value = papel.value || new T.Color('#ffffff');
  const m = new T.MeshStandardMaterial({ color: '#ffffff', roughness: .55, metalness: 0 }); m.userData.t = t;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { uTinta: { value: new T.Color(TINTA[t]) }, uPapel: papel, uTom: { value: tom }, uPasso: passoTraco, uAvesso: avesso });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP; varying vec3 vN;').replace('#include <begin_vertex>', `#include <begin_vertex>
      vec4 pg = vec4(position, 1.); vec3 ng = normal;
      #ifdef USE_INSTANCING
        pg = instanceMatrix * pg; ng = mat3(instanceMatrix) * ng;
      #endif
      vP = pg.xyz * length(modelMatrix[0].xyz); vN = ng;`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vP; varying vec3 vN; uniform vec3 uTinta, uPapel; uniform float uTom, uPasso, uAvesso;
      float traco(float c, float g) { float w = fwidth(c) * .75, d = abs(fract(c) - .5) * 2.; return smoothstep(1. - g - w * 1.4, 1. - g + w * 1.4, d) * smoothstep(.05, .13, g); }`)
      .replace('#include <opaque_fragment>', `
      float luz = clamp(dot(outgoingLight, vec3(.3, .59, .11)), 0., 1.25);
      float borda = 1. - abs(dot(normalize(vViewPosition), normal));
      float esc = clamp(uTom + (1. - max(uTom, 0.)) * (1. - smoothstep(.12, 1.0, luz)) * .92 + pow(borda, 4.) * .35 - smoothstep(.85, 1.2, luz) * uTom * .55, 0., 1.);
      esc = mix(esc, 1. - esc * .86, uAvesso);
      vec3 an = abs(normalize(vN)); float tampa = step(.75, an.y);
      float c1 = mix(vP.y, vP.x * .8 + vP.z * .6, tampa) * uPasso, c2 = (vP.x * .55 + vP.y * .7 - vP.z * .45) * uPasso * .8;
      float t1 = traco(c1, clamp(esc * 1.12, 0., 1.)), t2 = traco(c2, clamp((esc - .62) * 1.5, 0., 1.));
      vec3 tin = mix(uTinta, mix(vec3(.80, .90, .82), vec3(.95, .52, .30), step(uTinta.g, uTinta.r)), uAvesso);
      outgoingLight = mix(uPapel, tin, max(t1, t2));
      #include <opaque_fragment>`)
      .replace('#include <tonemapping_fragment>', '');
  };
  m.customProgramCacheKey = () => 'gravura'; return memo[nome] = m;
}
const linha = (c) => memo['l' + c] || (memo['l' + c] = new T.LineBasicMaterial({ color: c, toneMapped: false }));
const som = (m) => { const q = []; m.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; q.push(o); } }); // contorno das quinas, a tinta
  for (const o of q) { const e = new T.LineSegments(new T.EdgesGeometry(o.geometry, 32), linha(avesso.value ? '#cfe3d4' : TINTA[(o.material.userData.t) || 'verde'])); o.add(e); } return m; };
const malha = (g, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new T.Mesh(g, typeof m === 'string' ? mat(m) : m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
const caixa = (w, h, d, r = .06) => new T.RoundedBoxGeometry(w, h, d, 5, r);
const grupo = (...f) => { const g = new T.Group(); g.add(...f); return g; };
const V = (x, y) => new T.Vector2(x, y);

// Perfil girado: borda alta e miolo rebaixado, como moeda de verdade. Eixo em Y.
export function geoMoeda(r = 1, h = .22, seg = 56) {
  const b = h * .16, m = h / 2, f = m - h * .17;
  // cada quina ganha dois pontos vizinhos, para a luz marcar a borda em vez de arredondar tudo
  const q = [[0, -f], [r * .8, -f], [r * .83, -m], [r - b, -m], [r, -m + b], [r, m - b], [r - b, m], [r * .83, m], [r * .8, f], [0, f]], out = [];
  q.forEach((c, k) => { if (!k || k === q.length - 1) return out.push(V(...c)); for (const [n, d] of [[q[k - 1], 1], [q[k + 1], 1]]) { const L = Math.hypot(n[0] - c[0], n[1] - c[1]), e = Math.min(.006, L * .3); out.push(V(c[0] + (n[0] - c[0]) / L * e, c[1] + (n[1] - c[1]) / L * e)); } });
  return new T.LatheGeometry(out, seg);
}
const arred = (g, o) => new T.ExtrudeGeometry(g, { bevelEnabled: true, bevelSegments: 5, curveSegments: 28, steps: 1, ...o });

// O V da marca: braço esquerdo curto (onde cai a moeda) e braço direito alto. Também se lê como sinal de certo.
export function formaV() {
  const s = new T.Shape();
  // grossura constante de ~0,62 e cantos arredondados no contorno
  const p = [[-1.34, .42], [-.72, .42], [-.06, -.62], [.86, 1.5], [1.5, 1.5], [.22, -1.36], [-.34, -1.36]];
  const r = [.2, .16, .1, .2, .2, .26, .26];
  p.forEach((c, k) => {
    const a = p[(k + p.length - 1) % p.length], n = p[(k + 1) % p.length];
    const ir = (q) => { const dx = q[0] - c[0], dy = q[1] - c[1], l = Math.hypot(dx, dy); return [c[0] + dx / l * r[k], c[1] + dy / l * r[k]]; };
    const e = ir(a), f = ir(n);
    if (k === 0) s.moveTo(...e); else s.lineTo(...e);
    s.quadraticCurveTo(c[0], c[1], f[0], f[1]);
  });
  s.closePath(); return s;
}
export function logo(corV = 'branco') {
  const g = arred(formaV(), { depth: .5, bevelThickness: .09, bevelSize: .075, bevelOffset: -.075 }); g.translate(0, 0, -.25);
  const v = malha(g, corV), moeda = new T.Group();
  const disco = malha(geoMoeda(.46, .2, 72), 'cobre', 0, 0, 0, Math.PI / 2);
  // na face, o próprio V em relevo
  const rel = arred(formaV(), { depth: .5, bevelEnabled: false }); rel.scale(.18, .18, .13); 
  const f1 = malha(rel, 'cobre', 0, -.01, .055), f2 = malha(rel, 'cobre', 0, -.01, -.055, 0, Math.PI, 0);
  moeda.add(disco, f1, f2); moeda.position.set(-1.02, 1.06, 0);
  const tudo = som(grupo(v, moeda)); tudo.userData = { moeda }; return tudo;
}
// A palavra em 3D. O V da marca é a primeira letra, então daqui sai só o resto.
export function palavra(dados, cor = 'branco', de = 0) {
  const g = new T.Group(), k = 1 / dados.upm;
  for (const [i, l] of dados.g.slice(de).entries()) {
    const caminhos = []; let c;
    for (const [op, a] of l.d) {
      if (op === 'moveTo') { c = new T.Shape(); caminhos.push(c); c.moveTo(...a[0]); }
      else if (op === 'lineTo') c.lineTo(...a[0]);
      else if (op === 'curveTo') c.bezierCurveTo(...a[0], ...a[1], ...a[2]);
      else if (op === 'qCurveTo') for (let i = 0; i < a.length - 1; i++) { const q = a[i], n = i === a.length - 2 ? a[a.length - 1] : [(q[0] + a[i + 1][0]) / 2, (q[1] + a[i + 1][1]) / 2]; c.quadraticCurveTo(...q, ...n); }
    }
    const area = (s) => { const p = s.getPoints(12); let r = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) r += p[j].x * p[i].y - p[i].x * p[j].y; return r / 2; };
    const as = caminhos.map((s) => [s, area(s)]), sinal = Math.sign(as.reduce((m, x) => Math.abs(x[1]) > Math.abs(m[1]) ? x : m)[1]);
    const fora = as.filter((x) => Math.sign(x[1]) === sinal).map((x) => x[0]);
    as.filter((x) => Math.sign(x[1]) !== sinal).forEach(([f]) => { const q = new T.Path(); q.curves = f.curves; fora.reduce((m, s) => Math.abs(area(s)) > Math.abs(area(m)) ? s : m).holes.push(q); });
    const geo = new T.ExtrudeGeometry(fora, { depth: 150, bevelEnabled: true, bevelThickness: 30, bevelSize: 22, bevelOffset: -20, bevelSegments: 5, curveSegments: 10 });
    geo.translate(l.x + i * 22 - dados.w / 2, 0, -75); geo.scale(k, k, k); g.add(malha(geo, cor));
  }
  return som(g);
}

const pilha = (n, x, z, r = .42, m = 'cobre', y0 = 0) => Array.from({ length: n }, (_, i) => malha(geoMoeda(r, .15, 44), typeof m === 'function' ? m(i) : m, x + Math.sin(i * 2.3) * .018, y0 + .075 + i * .15, z + Math.cos(i * 1.7) * .018));

/* Um objeto por tema. Todos assentam em y = 0 e cabem em ~2,2 de altura. */
export const OBJ = {
  salario() { // crachá
    const g = new T.Group();
    const f = grupo(malha(caixa(1.36, 1.86, .16, .08), 'branco', 0, .95, 0), malha(caixa(1.36, .5, .18, .08), 'verde', 0, 1.63, 0), malha(caixa(.36, .09, .2, .04), 'tinta', 0, 1.72, 0),
      malha(new T.SphereGeometry(.21, 32, 24), 'pessego', 0, 1.13, .09), malha(new T.SphereGeometry(.34, 32, 16, 0, 6.3, 0, 1.5), 'patina', 0, .63, .08),
      malha(caixa(.86, .09, .05, .02), 'claro', 0, .4, .085), malha(caixa(.56, .09, .05, .02), 'claro', 0, .23, .085));
    f.children[3].scale.z = .5; f.children[4].scale.z = .36; f.rotation.set(-.13, 0, 0); f.position.z = -.05;
    const fita = new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(-.1, 1.72, -.12), new T.Vector3(-.62, 2.2, -.42), new T.Vector3(0, 2.45, -.75), new T.Vector3(.62, 2.2, -.42), new T.Vector3(.1, 1.72, -.12)]), 60, .05, 10);
    g.add(f, malha(fita, 'pessego'), ...pilha(3, .92, .5, .36)); return g;
  },
  juros() { const g = grupo(...pilha(1, -1.2, .3, .4), ...pilha(3, -.36, .1, .4), ...pilha(6, .48, -.1, .4), ...pilha(12, 1.32, -.3, .4, (i) => i > 5 ? 'ouro' : 'cobre')); g.scale.setScalar(.92); return grupo(g); },
  credito() {
    const c = grupo(malha(caixa(2.3, 1.46, .1, .05), 'verde'), malha(caixa(.42, .32, .04, .03), 'ouro', -.7, .18, .06), malha(caixa(1.3, .1, .03, .015), 'claro', -.26, -.24, .055), malha(caixa(.7, .08, .03, .015), 'patina', -.56, -.48, .055),
      malha(new T.CylinderGeometry(.2, .2, .03, 32), 'pessego', .66, -.42, .055, Math.PI / 2), malha(new T.CylinderGeometry(.2, .2, .035, 32), 'cobre', .86, -.42, .057, Math.PI / 2));
    c.position.set(0, 1.06, 0); c.rotation.set(-.2, 0, .2);
    const t = malha(caixa(2.3, 1.46, .08, .04), 'pessego', -.12, .98, -.34, -.2, 0, -.06); return grupo(t, c);
  },
  inflacao() { // balão com etiqueta de preço
    const p = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI; p.push(V(Math.sin(a) * .86 * (1 - .13 * Math.cos(a)), 1.06 * -Math.cos(a) * (Math.cos(a) > 0 ? 1.12 : 1))); }
    const corda = new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(0, 1.02, 0), new T.Vector3(.1, .8, .04), new T.Vector3(-.06, .6, 0), new T.Vector3(0, .42, 0)]), 30, .022, 8);
    const s = new T.Shape(); s.moveTo(-.62, -.26); s.lineTo(.4, -.26); s.lineTo(.68, 0); s.lineTo(.4, .26); s.lineTo(-.62, .26); s.closePath(); const f = new T.Path(); f.absarc(.38, 0, .07, 0, 6.3); s.holes.push(f);
    const et = arred(s, { depth: .07, bevelThickness: .03, bevelSize: .03 }); 
    const g = grupo(malha(new T.LatheGeometry(p, 56), 'pessego', 0, 2.1, 0), malha(new T.ConeGeometry(.11, .15, 24), 'cobre', 0, 1.0, 0), malha(corda, 'tinta'), malha(et, 'branco', -.36, .28, 0, 0, 0, .12), malha(caixa(.5, .08, .04, .02), 'verde', -.6, .3, .1, 0, 0, .12), malha(caixa(.3, .07, .04, .02), 'patina', -.68, .14, .1, 0, 0, .12)); g.scale.setScalar(.78); return grupo(g);
  },
  reserva() { // guarda-chuva protegendo as moedas
    const g = new T.Group(), n = 8;
    for (let i = 0; i < n; i++) { const p = []; for (let k = 0; k <= 14; k++) { const a = k / 14 * 1.36; p.push(V(Math.sin(a) * 1.32, Math.cos(a) * 1.0)); }
      g.add(malha(new T.LatheGeometry(p, 8, i / n * 6.2832, 6.2832 / n), dupla(i % 2 ? 'claro' : 'verde'), 0, 1.24, 0)); }
    const cabo = new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(0, 2.3, 0), new T.Vector3(0, 1.4, 0), new T.Vector3(0, .42, 0), new T.Vector3(.04, .16, 0), new T.Vector3(.2, .07, 0), new T.Vector3(.36, .16, 0), new T.Vector3(.39, .32, 0)]), 60, .05, 12);
    g.add(malha(cabo, 'cobre'), malha(new T.SphereGeometry(.08, 20, 16), 'cobre', 0, 2.34, 0)); const h = grupo(g); g.rotation.z = -.1; g.position.x = -.05;
    h.add(...pilha(4, -.58, .3, .34), ...pilha(2, .74, .42, .34)); return h;
  },
  investimentos() { // fatias de alturas diferentes
    const g = new T.Group(); let a = 3.5;
    [[.42, .5, 'verde'], [.26, .92, 'patina'], [.2, 1.36, 'cobre'], [.12, 1.86, 'pessego']].forEach(([p, h, c]) => { const s = new T.Shape(), b = a + p * 6.2832, m = (a + b) / 2, R = 1.16, r = .4, q = .035;
      s.absarc(0, 0, R, a + q, b - q, false); s.absarc(0, 0, r, b - q * 2.4, a + q * 2.4, true); s.closePath();
      const e = arred(s, { depth: h - .1, bevelThickness: .05, bevelSize: .04, bevelOffset: -.04 }); g.add(malha(e, c, Math.cos(m) * .05, .05, -Math.sin(m) * .05, -Math.PI / 2)); a = b; }); return g;
  },
  imovel() {
    const t = new T.Shape(); t.moveTo(-1.12, 0); t.lineTo(0, .88); t.lineTo(1.12, 0); t.lineTo(.9, -.12); t.lineTo(0, .6); t.lineTo(-.9, -.12); t.closePath(); const te = arred(t, { depth: 1.42, bevelThickness: .05, bevelSize: .05 }); te.translate(0, 0, -.71);
    const o = new T.Shape(); o.moveTo(-.78, 0); o.lineTo(.78, 0); o.lineTo(.78, 1); o.lineTo(0, 1.62); o.lineTo(-.78, 1); o.closePath(); const c = arred(o, { depth: 1.14, bevelThickness: .03, bevelSize: .03 }); c.translate(0, 0, -.57);
    return grupo(malha(caixa(2.3, .14, 1.9, .06), 'patina', 0, .07, 0), malha(c, 'branco', 0, .16, 0), malha(te, 'cobre', 0, 1.12, 0), malha(caixa(.24, .6, .24, .03), 'cobre', .52, 1.78, -.2), malha(caixa(.4, .72, .08, .04), 'verde', -.3, .5, .6), malha(new T.SphereGeometry(.035, 12, 10), 'ouro', -.17, .48, .66),
      malha(caixa(.44, .4, .07, .04), 'verde', .36, .72, .59), malha(caixa(.34, .3, .07, .03), 'claro', .36, .72, .605));
  },
  golpes() { // anzol com mensagem
    const C = (...p) => new T.CatmullRomCurve3(p.map((q) => new T.Vector3(...q)));
    const h = malha(new T.TubeGeometry(C([.62, 2.5, 0], [.62, 1.7, 0], [.62, .92, 0], [.5, .46, 0], [.12, .24, 0], [-.28, .4, 0], [-.4, .82, 0]), 90, .075, 16), 'aco'), o = malha(new T.TorusGeometry(.13, .05, 14, 30), 'aco', .62, 2.6, 0), f = malha(new T.ConeGeometry(.13, .34, 20), 'aco', -.41, .95, 0, 0, 0, .06);
    const b = new T.Shape(), w = .82, k = .5, r = .2; b.moveTo(-w + r, -k); b.lineTo(-.36, -k); b.lineTo(-.5, -k - .3); b.lineTo(-.02, -k); b.lineTo(w - r, -k); b.quadraticCurveTo(w, -k, w, -k + r); b.lineTo(w, k - r); b.quadraticCurveTo(w, k, w - r, k); b.lineTo(-w + r, k); b.quadraticCurveTo(-w, k, -w, k - r); b.lineTo(-w, -k + r); b.quadraticCurveTo(-w, -k, -w + r, -k);
    const bg = arred(b, { depth: .16, bevelThickness: .05, bevelSize: .05 }); bg.translate(0, 0, -.08);
    const m = grupo(malha(bg, 'verde'), malha(caixa(1.06, .12, .06, .03), 'claro', 0, .2, .14), malha(caixa(1.06, .12, .06, .03), 'claro', 0, -.02, .14), malha(caixa(.5, .12, .06, .03), 'pessego', -.28, -.24, .14)); m.position.set(-.5, 1.32, .12); m.rotation.set(0, .1, .1); return grupo(h, o, f, m);
  },
  projeto() { // cofre da Lia
    const v = grupo(malha(new T.TorusGeometry(.26, .05, 14, 40), 'aco'), malha(new T.CylinderGeometry(.09, .09, .16, 24), 'aco', 0, 0, 0, Math.PI / 2), ...[0, 1, 2].map((i) => malha(caixa(.05, .56, .05, .02), 'aco', 0, 0, 0, 0, 0, i * 1.047))); v.position.set(.12, 1.06, .86);
    return grupo(malha(caixa(1.9, 1.78, 1.5, .16), 'verde', 0, 1.02, 0), malha(caixa(1.52, 1.4, .12, .09), 'patina', 0, 1.02, .74), v, malha(caixa(.1, .34, .12, .04), 'cobre', -.82, 1.42, .74), malha(caixa(.1, .34, .12, .04), 'cobre', -.82, .62, .74), ...[[-.66, .45], [.66, .45], [-.66, -.45], [.66, -.45]].map(([x, z]) => malha(new T.CylinderGeometry(.13, .1, .16, 20), 'tinta', x, .08, z)), ...pilha(3, 1.28, .62, .32));
  },
  parcelas() { // sacola dividida em fatias
    const g = new T.Group(); for (let i = 0; i < 6; i++) g.add(malha(caixa(.25, 1.36, .82, .05), i % 2 ? 'pessego' : 'cobre' && i % 2 === 0 ? 'verde' : 'verde', -.78 + i * .312, .69, 0));
    const a = new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(-.42, 1.3, 0), new T.Vector3(-.4, 1.86, 0), new T.Vector3(0, 2.08, 0), new T.Vector3(.4, 1.86, 0), new T.Vector3(.42, 1.3, 0)]), 50, .05, 12);
    g.add(malha(a, 'cobre', 0, 0, .22), malha(a, 'cobre', 0, 0, -.22), ...pilha(2, 1.2, .5, .32)); return g;
  },
  festa() { // bolo
    const g = grupo(malha(new T.CylinderGeometry(1.26, 1.26, .08, 60), 'claro', 0, .04, 0), malha(new T.CylinderGeometry(1, 1, .62, 60), 'pessego', 0, .39, 0), malha(new T.CylinderGeometry(.66, .66, .52, 60), 'branco', 0, .96, 0));
    for (let i = 0; i < 16; i++) { const a = i / 16 * 6.2832; g.add(malha(new T.SphereGeometry(.115, 18, 14), 'branco', Math.cos(a) * .94, .7, Math.sin(a) * .94)); } for (let i = 0; i < 11; i++) { const a = i / 11 * 6.2832; g.add(malha(new T.SphereGeometry(.09, 18, 14), 'cobre', Math.cos(a) * .6, 1.22, Math.sin(a) * .6)); }
    [[-.24, .1], [.02, -.2], [.26, .12]].forEach(([x, z], i) => g.add(malha(new T.CylinderGeometry(.045, .045, .46, 16), i === 1 ? 'verde' : 'patina', x, 1.44, z), malha(new T.SphereGeometry(.07, 16, 14).scale(1, 1.6, 1), 'ouro', x, 1.77, z))); return g;
  },
};
const elip = (r, x, y, z, sx, sy, sz, m) => { const o = malha(new T.SphereGeometry(r, 48, 36), m, x, y, z); o.scale.set(sx, sy, sz); return o; };
const arco = (p, r, m) => malha(new T.TubeGeometry(new T.CatmullRomCurve3(p.map((q) => new T.Vector3(...q))), 30, r, 8), m);
const busto = (roupa) => grupo(elip(1, 0, -.34, 0, 1.12, .78, .62, roupa), malha(new T.CylinderGeometry(.24, .3, .6, 32), 'claro', 0, .52, .02));
OBJ.bia = () => { const g = grupo(busto('cobre'), elip(.62, 0, 1.24, .06, .88, 1.08, .92, 'claro'), elip(.8, 0, 1.38, -.16, 1.02, 1.0, .86, 'verde'), elip(.42, -.62, .74, -.12, .8, 1.5, .8, 'verde'), elip(.42, .62, .74, -.12, .8, 1.5, .8, 'verde'),
  arco([[-.5, 1.56, .42], [-.2, 1.82, .5], [.2, 1.8, .5], [.52, 1.5, .4]], .13, 'verde'), elip(.05, -.2, 1.24, .61, 1, 1.25, .5, 'tinta'), elip(.05, .2, 1.24, .61, 1, 1.25, .5, 'tinta'), arco([[-.29, 1.4, .58], [-.2, 1.43, .61], [-.11, 1.4, .62]], .018, 'tinta'), arco([[.11, 1.4, .62], [.2, 1.43, .61], [.29, 1.4, .58]], .018, 'tinta'), arco([[0, 1.24, .62], [.05, 1.1, .68], [0, 1.08, .64]], .018, 'tinta'), arco([[-.15, .95, .56], [0, .9, .6], [.15, .95, .56]], .022, 'tinta')); return g; };
OBJ.caio = () => grupo(busto('verde'), elip(.62, 0, 1.24, .06, .9, 1.08, .92, 'claro'), elip(.12, -.56, 1.2, 0, .6, 1.1, .8, 'claro'), elip(.12, .56, 1.2, 0, .6, 1.1, .8, 'claro'), elip(.68, 0, 1.52, -.14, .93, .8, .9, 'cobre'), arco([[-.44, 1.66, .3], [-.16, 1.8, .46], [.14, 1.82, .46], [.44, 1.68, .3]], .14, 'cobre'),
  elip(.05, -.2, 1.24, .61, 1, 1.25, .5, 'tinta'), elip(.05, .2, 1.24, .61, 1, 1.25, .5, 'tinta'), arco([[-.3, 1.4, .57], [-.2, 1.42, .61], [-.1, 1.39, .62]], .024, 'tinta'), arco([[.1, 1.39, .62], [.2, 1.42, .61], [.3, 1.4, .57]], .024, 'tinta'), arco([[0, 1.24, .62], [.05, 1.1, .68], [0, 1.08, .64]], .018, 'tinta'), arco([[-.14, .92, .57], [.02, .9, .6], [.16, .96, .56]], .022, 'tinta'));
OBJ.tina = () => { // capivara de perfil três-quartos
  const g = grupo(elip(1, 0, -.2, 0, 1, .82, .72, 'cobre'), elip(.74, 0, 1.12, -.05, .92, 1.02, .95, 'cobre'), malha(caixa(1.02, .82, .9, .3), 'pessego', 0, .82, .46), elip(.17, -.5, 1.78, -.12, .8, 1, .6, 'cobre'), elip(.17, .5, 1.78, -.12, .8, 1, .6, 'cobre'), elip(.075, -.44, 1.3, .52, 1, 1, .7, 'tinta'), elip(.075, .44, 1.3, .52, 1, 1, .7, 'tinta'),
    elip(.08, -.17, 1.04, .9, 1, .7, .5, 'tinta'), elip(.08, .17, 1.04, .9, 1, .7, .5, 'tinta'), arco([[0, .96, .93], [0, .8, .935], [0, .72, .92]], .018, 'tinta'), arco([[-.26, .76, .9], [-.14, .69, .925], [0, .72, .925], [.14, .69, .925], [.26, .76, .9]], .022, 'tinta'), malha(new T.CylinderGeometry(.6, .66, .2, 48), 'verde', 0, 1.82, -.06, -.12), malha(new T.CylinderGeometry(.3, .3, .03, 40, 1, false), 'verde', 0, 1.76, .52, .1)); g.children[g.children.length - 1].scale.set(1.5, 1, 1.1); return g; };
const dupla = (n) => { const k = n + '2'; if (!memo[k]) { const um = mat(n), m = um.clone(); m.onBeforeCompile = um.onBeforeCompile; m.customProgramCacheKey = um.customProgramCacheKey; m.side = T.DoubleSide; m.userData.t = um.userData.t; memo[k] = m; } return memo[k]; };
export const objeto = (id) => som(OBJ[id]());

// Luz de estúdio: ambiente para o metal refletir, uma principal com sombra e um contraluz.
export function palco(canvas, { sombra = true, fov = 26, dpr = 2 } = {}) {
  const r = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(window.devicePixelRatio || 1, dpr)); r.toneMapping = T.NoToneMapping; r.outputColorSpace = T.SRGBColorSpace;
  r.shadowMap.enabled = sombra; r.shadowMap.type = T.VSMShadowMap;
  const cena = new T.Scene(); cena.add(new T.HemisphereLight('#ffffff', '#8f8f8f', .75));
  const luz = new T.DirectionalLight('#ffffff', 2.6); luz.position.set(-4, 8, 6); luz.castShadow = sombra; luz.shadow.mapSize.set(1024, 1024); luz.shadow.radius = 9; luz.shadow.blurSamples = 16; luz.shadow.bias = -.0004;
  const contra = new T.DirectionalLight('#ffffff', .35); contra.position.set(6, 4, -5); cena.add(luz, luz.target, contra);
  const cam = new T.PerspectiveCamera(fov, 1, .1, 200);
  return { r, cena, cam, luz, T };
}
export function chao(cena, luz, tam, op = .26, cor = TINTA.verde) {
  const s = luz.shadow.camera; s.left = -tam; s.right = tam; s.top = tam; s.bottom = -tam; s.near = .5; s.far = 60; s.updateProjectionMatrix();
  const sm = new T.ShadowMaterial({ color: avesso.value ? '#cfe3d4' : cor, opacity: .9 });
  sm.onBeforeCompile = (sh) => { sh.uniforms.uPasso = passoTraco; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = (modelMatrix * vec4(position, 1.)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vP; uniform float uPasso;').replace('#include <tonemapping_fragment>', 'float c = (vP.x * .5 + vP.z) * uPasso * .62, w = fwidth(c), d = abs(fract(c) - .5) * 2.; float g = clamp(gl_FragColor.a, 0., 1.) * .42; gl_FragColor.a = smoothstep(1. - g - w, 1. - g + w, d) * smoothstep(.04, .2, g);'); };
  const m = new T.Mesh(new T.PlaneGeometry(tam * 6, tam * 6), sm); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; cena.add(m); return m;
}

// Marca completa: o V com a moeda seguido de "intém".
export function marca(dados, cor = 'branco') {
  const p = palavra(dados, cor, 1), l = logo(cor), g = new T.Group(); p.scale.setScalar(1.6); l.scale.setScalar(.47);
  const b = new T.Box3().setFromObject(p); l.position.set(b.min.x - .8, b.min.y + .66, 0); g.add(l, p); g.userData = { moeda: l.userData.moeda }; return g;
}
