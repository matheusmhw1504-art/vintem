/* Base da Vintém: ajudantes, estado, carregamento sob demanda, topo e rotas.
   Só este arquivo, fin.js, config.js e indice.js abrem com a página. O resto chega quando a tela precisa. */
(() => {
  'use strict';
  const C = window.CONFIG, I = window.INDICE, F = window.Fin, { R, R0, P } = window.Fmt;
  const V = window.V = { C, F, I, metas: I.temas, etapas: I.etapas, telas: {}, prev: {} };
  const $ = V.$ = (id) => document.getElementById(id), CHAVE = 'vintem-v2';
  window.TEMAS = window.TEMAS || []; window.BANCO = window.BANCO || {}; window.APOIO = window.APOIO || {}; window.APRENDE = window.APRENDE || {};

  const h = V.h = (sel, at, ...filhos) => {
    const [tag, ...cls] = sel.split('.'), e = document.createElement(tag || 'div');
    if (cls.length) e.className = cls.join(' ');
    for (const k in at || {}) {
      const v = at[k];
      if (v === false || v === null || v === undefined) continue;
      if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'style') for (const p in v) e.style.setProperty(p, v[p]);
      else if (k === 'valor') e.value = v; else if (v === true) e.setAttribute(k, ''); else e.setAttribute(k, v);
    }
    e.append(...filhos.flat(9).filter((x) => x !== null && x !== undefined && x !== false).map((x) => typeof x === 'string' ? x.replace(/R\$ /g, 'R$\u00a0') : x)); return e;
  };
  V.botao = (id, txt, cls, fn, at) => h('button.botao' + (cls || ''), { type: 'button', id, onclick: fn, ...at }, txt);
  V.link = (href, txt, cls, id) => h('a.botao' + (cls || ''), { href, id }, txt);
  V.ROSTOS = { tina: 'Tina', bia: 'Bia', caio: 'Caio', quinho: 'Quinho', lia: 'Lia', davi: 'Davi', nina: 'Nina', otto: 'Otto', mei: 'Mei', gil: 'Gil', rosa: 'Rosa' };
  V.rosto = (q) => h('img.rosto', { src: `img/t-${q}.webp`, alt: '', width: 400, height: 400, decoding: 'async' });
  // Educação infantil tem figuras próprias, de massinha.
  const deInf = (id) => { const m = V.meta(id); return m && m.etapa === 'inf' ? 'i' : ''; }, crianca = () => V.S.papel === 'aluno' && V.S.etapa === 'inf';
  V.bicho = (id, cls) => h('img.bicho' + (cls || ''), { src: `img/b-${id}.webp`, alt: '', width: 360, height: 360, decoding: 'async', draggable: 'false' });
  V.mini = (id) => V.ROSTOS[id] ? crianca() ? V.bicho(id, '.mini') : h('img.mini', { src: `img/t-${id}.webp`, alt: '', width: 400, height: 400, decoding: 'async' }) : h('img.mini', { src: `img/${deInf(id)}p-${id}.webp`, alt: '', width: 300, height: 300, loading: 'lazy', decoding: 'async' });
  V.foto = (id, cls) => h('img.foto' + (cls || ''), { src: `img/${deInf(id) ? 'i-' : ''}${id}.webp`, alt: '', width: 640, height: 640, decoding: 'async' });
  V.abre = (t, p, ...mais) => h('div.abre', null, h('h1', { id: 'titulo', tabindex: '-1' }, t), p ? h('p', null, p) : null, mais);
  V.plural = (n, um, mais) => `${n} ${n === 1 ? um : mais}`;
  V.NUM = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze'];
  V.barra = (pct, rot) => h('span.barra', { role: 'img', 'aria-label': rot || P(pct, 0) }, h('i', { style: { '--w': pct + '%' } }));
  // Botão que apaga algo: o primeiro toque avisa, o segundo faz.
  V.confirma = (id, txt, aviso, cls, fn, at) => { let t = 0; const b = V.botao(id, txt, cls, () => { if (t) { clearTimeout(t); t = 0; return fn(); } b.textContent = aviso; b.classList.add('botao--aviso'); t = setTimeout(() => { t = 0; b.textContent = txt; b.classList.remove('botao--aviso'); }, 5000); }, { 'aria-live': 'polite', ...at }); return b; };
  V.troca = (x) => { try { history.replaceState(null, '', '#' + x); } catch (e) { /* endereço fica como está */ } };
  const inteiro = V.inteiro = (x, a, b) => Number.isInteger(x) && x >= a && x <= b;

  /* ---------- Datas ---------- */
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  V.iso = iso; V.hoje = () => iso(new Date()); V.soma = (s, n) => { const d = new Date(s + 'T12:00'); d.setDate(d.getDate() + n); return iso(d); };
  V.daqui = (n) => { const d = new Date(); d.setDate(d.getDate() + n); while (d.getDay() === 0 || d.getDay() === 6 || /-(01-01|12-25)$/.test(iso(d))) d.setDate(d.getDate() + 1); return iso(d); };
  V.dia = (s) => new Date(s + 'T12:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', ...(s.slice(0, 4) === iso(new Date()).slice(0, 4) || Math.abs(new Date(s + 'T12:00') - new Date()) < 15552e6 ? {} : { year: 'numeric' }) }).replace(/^1 de/, '1º de');
  V.prazo = (s) => { const n = Math.round((new Date(s + 'T12:00') - new Date(iso(new Date()) + 'T12:00')) / 864e5); return n < 0 ? 'prazo encerrado' : n === 0 ? 'até hoje' : n === 1 ? 'até amanhã' : 'até ' + V.dia(s); };

  /* ---------- Turmas da demonstração (inventadas) ---------- */
  const EXEMPLO = [
    { id: '2a', nome: '2º ano A', etapa: 'medio', n: 28 }, { id: '9a', nome: '9º ano A', etapa: 'f89', n: 26 }, { id: '7b', nome: '7º ano B', etapa: 'f67', n: 25 },
    { id: '4a', nome: '4º ano A', etapa: 'f15', n: 22 }, { id: 'p2', nome: 'Pré II', etapa: 'inf', n: 18 }];
  // V.TURMAS junta as turmas criadas neste aparelho com as de exemplo. A lista é sempre a mesma, só o recheio muda.
  V.TURMAS = [...EXEMPLO];
  V.juntaTurmas = () => { V.TURMAS.length = 0; V.TURMAS.push(...V.S.minhas.map((t) => ({ id: t.id, nome: t.nome, etapa: t.etapa, minha: true, get n() { return t.alunos.length; } })), ...(V.S.exemplo ? EXEMPLO : [])); };
  V.propria = (id) => V.S.minhas.find((t) => t.id === id);
  // A turma do aluno: a que ele escolheu entrar ou a de exemplo do ano dele.
  V.turmaDe = (etapa) => { const v = V.S.vinculo, t = v && V.propria(v.turma); return t && t.etapa === etapa ? V.TURMAS.find((x) => x.id === t.id) : EXEMPLO.find((x) => x.etapa === etapa); };
  const tarefasIniciais = () => [
    { k: 1, turma: '2a', tema: 'credito', tipo: 'tema', prazo: V.daqui(3) }, { k: 2, turma: '2a', tema: 'juros', tipo: 'treino', prazo: V.daqui(6) }, { k: 3, turma: '9a', tema: 'plano', tipo: 'tema', prazo: V.daqui(4) },
    { k: 4, turma: '7b', tema: 'festa', tipo: 'tema', prazo: V.daqui(3) }, { k: 5, turma: '4a', tema: 'esperar', tipo: 'tema', prazo: V.daqui(5) }, { k: 6, turma: 'p2', tema: 'agua', tipo: 'tema', prazo: V.daqui(2) }];

  const agendaInicial = () => [['2a', 'credito', 1, '07:30'], ['9a', 'negocio', 1, '10:00'], ['7b', 'troca', 2, '08:20'], ['4a', 'esperar', 3, '09:10'], ['p2', 'agua', 4, '14:00']].map(([turma, tema, n, hora], k) => ({ k: k + 1, turma, tema, dia: V.daqui(n), hora, feita: false, nota: '' }));

  // Duas perguntas inventadas, para mostrar ao professor como chegam.
  const DUVIDAS = [{ k: 'ex1', ex: true, etapa: 'medio', turma: '2a', nome: '', tema: 'investimentos', txt: 'Por que a ação precisa subir 100% se ela caiu só 50%?' }, { k: 'ex2', ex: true, etapa: 'f89', turma: '9a', nome: '', tema: 'parcelas', txt: 'Se a parcela cabe na mesada, por que não vale a pena?' }];

  /* ---------- Estado: só neste aparelho ---------- */
  const novo = () => ({ papel: null, etapa: null, temas: {}, treino: {}, diag: {}, tarefas: tarefasIniciais(), codigos: {}, revistos: {}, rasc: {}, ult: null, duvidas: DUVIDAS.map((d) => ({ ...d, em: V.hoje() })), respostas: {}, invest: { r: [], carteira: null, conta: null }, minhas: [], agenda: agendaInicial(), exemplo: true, vinculo: null, seq: 0 });
  const zero = V.zero = () => ({ passo: 0, max: 0, q: 0, resp: [null, null, null, null], fim: [false, false, false, false], dec: null, txt: '', desafio: false, prat: null, mexeu: false, palpite: null });
  V.S = { minhas: [], exemplo: true };
  const meta = V.meta = (id) => V.metas.find((t) => t.id === id);
  V.tema = (id) => window.TEMAS.find((t) => t.id === id);
  V.et = (id) => V.etapas.find((e) => e.id === id);
  // Palavras do texto que abrem a explicação ao toque. Cada uma é marcada uma vez por tema.
  V.toque = (id) => (window.TOQUE && window.TOQUE[id]) || {};
  V.palavras = (t) => { const l = t.termos.map(([a, b]) => [a, b]), tem = l.map((x) => x[0].toLowerCase()); for (const [a, b] of Object.entries(V.toque(t.id))) if (!tem.some((x) => x.startsWith(a.toLowerCase().slice(0, 6)))) l.push([a[0].toUpperCase() + a.slice(1), b]); return l; };
  V.trilha = (etapa) => V.et(etapa).unidades.flatMap((u) => u[1]).map(meta).filter(Boolean);
  // Turmas criadas pelo professor: { id, nome, etapa, alunos: [{ k, nome, res: { tema: { resp, dec, em } }, ini, fim }] }
  V.lerTurmas = (l) => (Array.isArray(l) ? l : []).filter((t) => t && /^m\d{1,6}$/.test(t.id) && typeof t.nome === 'string' && t.nome.trim() && V.et(t.etapa)).filter((t, k, x) => x.findIndex((y) => y.id === t.id) === k).slice(0, 40).map((t) => ({ id: t.id, nome: t.nome.slice(0, 40), etapa: t.etapa, seq: inteiro(t.seq, 0, 999999) ? t.seq : 0, alunos: (Array.isArray(t.alunos) ? t.alunos : []).filter((a) => a && /^a\d{1,6}$/.test(a.k) && typeof a.nome === 'string').filter((a, k, x) => x.findIndex((y) => y.k === a.k) === k).slice(0, 60).map((a) => {
    const res = {}, max = V.trilha(t.etapa).length; for (const m of V.trilha(t.etapa)) { const v = a.res && a.res[m.id]; if (!v) continue; const resp = t.etapa === 'inf' ? [] : [0, 1, 2, 3].map((k) => v.resp && inteiro(v.resp[k], 0, 3) ? v.resp[k] : null); if (t.etapa !== 'inf' && resp.every((r) => r === null)) continue; res[m.id] = { resp, dec: inteiro(v.dec, 0, 2) ? v.dec : null, em: /^\d{4}-\d\d-\d\d$/.test(v.em) ? v.em : iso(new Date()), ...(v.meu === true ? { meu: true } : {}) }; }
    const treinou = {}; for (const m of V.trilha(t.etapa)) if (a.treinou && a.treinou[m.id] === true) treinou[m.id] = true;
    return { k: a.k, nome: a.nome.slice(0, 40), res, treinou, ini: inteiro(a.ini, 0, max) ? a.ini : null, fim: inteiro(a.fim, 0, max) ? a.fim : null }; }) }));
  function sanear(x) {
    const s = novo(); if (!x || typeof x !== 'object') return s;
    if (C.acessos[x.papel]) s.papel = x.papel;
    if (V.et(x.etapa)) s.etapa = x.etapa;
    if (inteiro(x.seq, 0, 999999)) s.seq = x.seq; if (x.modo === 'respostas') s.modo = x.modo; if (x.tocou === true) s.tocou = true; s.exemplo = x.exemplo !== false; s.minhas = V.lerTurmas(x.minhas); { const v = x.vinculo, t = v && s.minhas.find((y) => y.id === v.turma); if (t && t.alunos.some((a) => a.k === v.aluno)) s.vinculo = { turma: t.id, aluno: v.aluno }; }
    const vale = [...s.minhas, ...EXEMPLO].map((t) => t.id), data = (d) => /^\d{4}-\d\d-\d\d$/.test(d);
    if (Array.isArray(x.agenda)) s.agenda = x.agenda.filter((t) => t && meta(t.tema) && vale.includes(t.turma) && data(t.dia)).slice(0, 400).map((t, k) => ({ k: k + 1, turma: t.turma, tema: t.tema, dia: t.dia, hora: /^\d\d:\d\d$/.test(t.hora) ? t.hora : '', feita: t.feita === true, nota: typeof t.nota === 'string' ? t.nota.slice(0, 600) : '' }));
    const chaveD = (k) => typeof k === 'string' && /^(ex\d|d[a-z0-9]{6,12})$/.test(k), curto = (z, n) => typeof z === 'string' ? z.slice(0, n) : '';
    if (Array.isArray(x.duvidas)) s.duvidas = x.duvidas.filter((d) => d && chaveD(d.k) && V.et(d.etapa) && vale.includes(d.turma) && curto(d.txt, 400).trim()).slice(-62).map((d) => ({ k: d.k, ...(d.ex === true ? { ex: true } : {}), txt: curto(d.txt, 400), etapa: d.etapa, turma: d.turma, nome: curto(d.nome, 40), tema: meta(d.tema) ? d.tema : '', em: data(d.em) ? d.em : '' }));
    for (const k of Object.keys(x.respostas || {}).slice(0, 80)) if (chaveD(k) && curto(x.respostas[k], 400).trim()) s.respostas[k] = curto(x.respostas[k], 400);
    { const v = x.invest, nums = (o, ks) => o && typeof o === 'object' && ks.every((k) => Number.isFinite(o[k])) ? Object.fromEntries(ks.map((k) => [k, o[k]])) : null; if (v && typeof v === 'object') s.invest = { r: Array.isArray(v.r) ? v.r.slice(0, 12).map((n) => inteiro(n, 0, 3) ? n : null) : [], carteira: nums(v.carteira, ['c', 'x', 'f', 'ano']), conta: nums(v.conta, ['r', 'g', 'j', 'm', 'b']), tipo: v.tipo === 'etfs' ? 'etfs' : 'empresas', desafio: v.desafio === true, desafio2: v.desafio2 === true }; }
    s.ult = C.acessos[x.papel] ? x.papel : C.acessos[x.ult] ? x.ult : null;
    for (const t of EXEMPLO) { const c = x.codigos && x.codigos[t.id]; if (typeof c === 'string') s.codigos[t.id] = c.slice(0, 5000); }
    for (const k of Object.keys(x.revistos || {}).slice(0, 900)) if (/^[a-z]+:q?\d$/.test(k) && meta(k.split(':')[0])) s.revistos[k] = 1;
    for (const e of V.etapas) for (const q of ['ini', 'fim']) { const v = x.rasc && x.rasc[e.id + '-' + q]; if (Array.isArray(v)) s.rasc[e.id + '-' + q] = v.slice(0, 20).map((r) => inteiro(r, 0, 3) ? r : null); }
    if (Array.isArray(x.tarefas)) s.tarefas = x.tarefas.filter((t) => t && meta(t.tema) && vale.includes(t.turma) && data(t.prazo)).slice(0, 200).map((t, k) => ({ k: k + 1, turma: t.turma, tema: t.tema, tipo: t.tipo === 'treino' ? 'treino' : 'tema', prazo: t.prazo }));
    for (const t of V.metas) {
      const v = x.temas && x.temas[t.id], r = x.treino && x.treino[t.id];
      if (Array.isArray(r)) s.treino[t.id] = Array.from({ length: t.treino }, (_, k) => inteiro(r[k], 0, 3) ? r[k] : null);
      if (!v || typeof v !== 'object') continue; const d = zero();
      if (inteiro(v.passo, 0, 4)) d.passo = v.passo;
      d.max = inteiro(v.max, 0, 4) ? Math.max(v.max, d.passo) : d.passo; if (inteiro(v.q, 0, 4)) d.q = v.q;
      if (Array.isArray(v.resp)) d.resp = [0, 1, 2, 3].map((k) => inteiro(v.resp[k], 0, 3) ? v.resp[k] : null);
      if (Array.isArray(v.fim)) d.fim = [0, 1, 2, 3].map((k) => v.fim[k] === true && d.resp[k] !== null);
      if (inteiro(v.dec, 0, 2)) d.dec = v.dec; if (inteiro(v.palpite, 0, 2)) d.palpite = v.palpite; if (typeof v.txt === 'string') d.txt = v.txt.slice(0, 1200);
      d.desafio = v.desafio === true; d.mexeu = v.mexeu === true; if (/^\d{4}-\d\d-\d\d$/.test(v.em)) d.em = v.em; if (v.prat && typeof v.prat === 'object') d.prat = v.prat; s.temas[t.id] = d;
    }
    for (const e of V.etapas) for (const q of ['ini', 'fim']) { const v = x.diag && x.diag[e.id] && x.diag[e.id][q]; if (Array.isArray(v)) (s.diag[e.id] = s.diag[e.id] || {})[q] = v.slice(0, 20).map((r) => inteiro(r, 0, 3) ? r : null); }
    return s;
  }
  V.sanear = sanear;
  // Professor e coordenação abrem os temas sem mexer no progresso do aluno.
  const caixa = () => V.S.papel === 'aluno' ? V.S.temas : V.prev;
  V.doTema = (t) => { const c = caixa(); return c[t.id] || (c[t.id] = zero()); };
  V.esqueceErros = (id, soTema) => { for (const k of Object.keys(V.S.revistos)) if (k.startsWith(id + (soTema ? ':q' : ':'))) delete V.S.revistos[k]; };
  V.apagaTema = (t) => { delete caixa()[t.id]; if (V.S.papel === 'aluno') V.esqueceErros(t.id, true); };
  V.completo = (t) => { const d = caixa()[t.id]; return !!d && (t.etapa === 'inf' ? d.max >= 4 : d.fim.every(Boolean) && d.dec !== null); };
  V.comecou = (t) => { const d = caixa()[t.id]; return !!d && (d.passo > 0 || d.resp.some((r) => r !== null)); };
  V.acertos = (t) => V.doTema(t).resp.filter((r, k) => r === meta(t.id).c[k]).length;
  let espera = 0;
  V.guardar = () => { clearTimeout(espera); espera = setTimeout(grava, 250); };
  // Cada área grava só o que é dela. Assim, aluno e professor podem ficar abertos em duas abas sem um apagar o outro.
  const DONO = { aluno: ['temas', 'treino', 'diag', 'etapa', 'vinculo', 'revistos', 'rasc', 'invest', 'duvidas'], professor: ['minhas', 'agenda', 'tarefas', 'exemplo', 'codigos', 'modo', 'aulasEt', 'seq', 'respostas'], escola: [] };
  const lido = () => { try { return JSON.parse(localStorage.getItem(CHAVE)); } catch (e) { return null; } };
  const feito = (t, d) => t.etapa === 'inf' ? d.max >= 4 : d.fim.every(Boolean) && d.dec !== null;
  // O que o aluno conclui entra no registro dele na turma. O que o professor já lançou não é trocado.
  function levaParaTurma(minhas) {
    const S = V.S, v = S.vinculo, t = v && minhas.find((x) => x.id === v.turma), a = t && t.alunos.find((x) => x.k === v.aluno); if (!a) return;
    for (const m of V.trilha(t.etapa)) { const d = S.temas[m.id], r = S.treino[m.id]; if (d && feito(m, d) && !a.res[m.id]) a.res[m.id] = { resp: t.etapa === 'inf' ? [] : [...d.resp], dec: d.dec, em: d.em || iso(new Date()), meu: true }; if (r && r.length && r.every((x) => x !== null)) (a.treinou = a.treinou || {})[m.id] = true; }
    const dg = S.diag[t.etapa] || {}; for (const q of ['ini', 'fim']) if (dg[q] && a[q] === null) a[q] = dg[q].filter((x) => x === 1).length;
  }
  // Junta ao que está nesta aba o que o aluno fez em outra.
  function juntaDoAluno(minhas, outra) { for (const t of minhas) { const o = outra.find((x) => x.id === t.id); if (o) for (const a of t.alunos) { const b = o.alunos.find((x) => x.k === a.k); if (!b) continue; for (const k in b.res) if (b.res[k].meu && !a.res[k]) a.res[k] = b.res[k]; Object.assign(a.treinou = a.treinou || {}, b.treinou); for (const q of ['ini', 'fim']) if (a[q] === null) a[q] = b[q]; } } }
  function grava() {
    clearTimeout(espera); const S = V.S, p = S.papel; if (p === 'aluno') for (const m of V.metas) { const d = S.temas[m.id]; if (d && !d.em && feito(m, d)) d.em = iso(new Date()); }
    const velho = lido(), base = velho ? sanear(velho) : null, sai = base || S;
    if (base) { for (const k of DONO[p] || []) sai[k] = S[k]; if (p === 'professor') { juntaDoAluno(S.minhas, sanear(velho).minhas); sai.minhas = S.minhas; if (S.vinculo === null) sai.vinculo = null; } if (p === 'aluno') S.minhas = sai.minhas; }
    if (p === 'aluno') levaParaTurma(sai.minhas); sai.papel = p; sai.ult = S.ult; try { localStorage.setItem(CHAVE, JSON.stringify(sai)); } catch (e) { /* sem armazenamento: segue só nesta visita */ }
  }
  V.gravar = grava;
  addEventListener('storage', (e) => {
    if (e.key !== CHAVE || !e.newValue) return; const n = sanear(lido()), S = V.S, meus = DONO[S.papel] || [];
    if (S.papel === 'professor') juntaDoAluno(S.minhas, n.minhas); for (const k of Object.keys(n)) if (!meus.includes(k) && k !== 'papel' && k !== 'ult') S[k] = n[k];
    if (S.papel === 'aluno' && S.vinculo) { const t = V.propria(S.vinculo.turma); if (!t || !t.alunos.some((a) => a.k === S.vinculo.aluno)) S.vinculo = null; }
    if (S.papel && !['aula'].includes(document.body.dataset.tela) && document.body.dataset.tela !== 'tema' && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName)) V.desenhar(false);
  });
  addEventListener('pagehide', grava);
  // Copia um texto. Sem permissão do navegador, deixa o texto selecionado para a pessoa copiar.
  V.copiar = async (txt, b) => { const diz = (x) => { const a = b.dataset.txt || (b.dataset.txt = b.textContent); b.textContent = x; clearTimeout(b.t); b.t = setTimeout(() => { b.textContent = a; }, 2600); }; try { await navigator.clipboard.writeText(txt); diz('Copiado'); return true; } catch (e) { const a = h('textarea.copia', { readonly: true, rows: 6, 'aria-label': 'Texto para copiar', valor: txt }); (b.parentNode.nextSibling && b.parentNode.nextSibling.className === 'copia' ? b.parentNode.nextSibling : null)?.remove(); b.parentNode.after(a); a.focus(); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e2) { /* segue */ } if (ok) { a.remove(); diz('Copiado'); } else diz('Copie o texto abaixo'); return ok; } };

  /* ---------- Carregar sob demanda ---------- */
  const pedidos = {};
  const script = (src) => pedidos[src] || (pedidos[src] = new Promise((ok, erro) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { delete pedidos[src]; s.remove(); erro(new Error(src)); }; document.head.append(s); }));
  const folha = (href) => pedidos[href] || (pedidos[href] = new Promise((ok) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; l.onload = ok; l.onerror = () => { delete pedidos[href]; l.remove(); ok(); }; document.head.append(l); }));
  V.modulo = (l) => Promise.all([...l.map((m) => script(`js/${m}.js`)), l.includes('dados') ? folha('painel.css') : null, l.includes('investir') ? folha('investir.css') : null, l.includes('ajuda') ? folha('ajuda.css') : null]);
  V.porques = (l) => Promise.all(l.map((e) => script(`js/a-${e}.js`))); // o que o aluno aprende, só na área do professor
  V.precisa = (l) => Promise.all(l.map((e) => script(`js/c-${e}.js`)));

  /* ---------- Topo ---------- */
  V.LOGO = '<svg viewBox="0 0 200 64" aria-hidden="true"><path d="M7.2 29.1Q5.2 25.6 9.2 25.6L14.4 25.6Q17.6 25.6 19.3 28.3L29.7 44.7Q30.8 46.4 31.6 44.6L47.6 7.7Q49.2 4.0 53.2 4.0L58.0 4.0Q62.0 4.0 60.4 7.7L38.5 56.5Q36.4 61.2 31.2 61.2L30.4 61.2Q25.2 61.2 22.7 56.7Z"/><circle cx="11.6" cy="12.8" r="9.2"/><path transform="translate(59 0)" d="M2.2 61.2L2.2 37.6L10.4 37.6L10.4 61.2ZM6.3 35.3Q4.1 35.3 3.0 34.4Q1.9 33.5 1.9 32.0Q1.9 30.3 3.1 29.5Q4.3 28.7 6.3 28.7Q8.4 28.7 9.6 29.6Q10.7 30.5 10.7 32.0Q10.7 33.7 9.5 34.5Q8.3 35.3 6.3 35.3ZM15.0 61.2L15.0 37.6L22.9 37.6L23.2 41.5L23.6 41.5Q24.7 39.4 26.9 38.3Q29.1 37.2 31.6 37.2Q33.8 37.2 35.5 37.7Q37.3 38.3 38.6 39.5Q39.9 40.8 40.6 42.8Q41.3 44.9 41.3 47.9L41.3 61.2L33.1 61.2L33.1 49.4Q33.1 47.5 32.7 46.2Q32.3 44.9 31.3 44.2Q30.3 43.5 28.6 43.5Q26.9 43.5 25.7 44.2Q24.5 45.0 23.9 46.2Q23.2 47.5 23.2 49.0L23.2 61.2ZM54.2 61.2Q51.0 61.2 49.4 59.6Q47.9 58.0 47.9 54.8L47.9 43.9L43.7 43.9L43.7 37.6L47.9 37.6L47.9 31.8L55.9 30.4L55.9 37.6L61.3 37.6L61.3 43.9L55.9 43.9L55.9 52.6Q55.9 53.6 56.4 54.0Q57.0 54.4 57.8 54.4L61.3 54.4L61.3 61.2ZM77.4 61.6Q73.1 61.6 70.0 60.1Q67.0 58.6 65.4 55.9Q63.8 53.2 63.8 49.6Q63.8 45.7 65.4 42.9Q67.1 40.2 70.2 38.7Q73.3 37.2 77.4 37.2Q82.1 37.2 85.2 39.0Q88.3 40.8 89.7 43.9Q91.1 47.1 90.7 51.3L72.2 51.3Q72.3 52.8 72.9 53.8Q73.6 54.8 74.9 55.3Q76.1 55.8 77.7 55.8Q79.5 55.8 80.8 55.2Q82.1 54.6 82.5 53.6L90.5 53.6Q90.0 56.1 88.3 57.9Q86.5 59.7 83.7 60.7Q80.9 61.6 77.4 61.6ZM72.1 47.3L71.7 46.8L82.9 46.8L82.5 47.3Q82.5 45.8 81.9 44.8Q81.3 43.8 80.2 43.3Q79.0 42.8 77.4 42.8Q75.8 42.8 74.6 43.3Q73.4 43.9 72.8 44.9Q72.1 45.9 72.1 47.3ZM74.3 35.0L77.0 28.6L84.8 28.6L80.1 35.0ZM94.2 61.2L94.2 37.6L102.0 37.6L102.4 41.4L102.7 41.4Q103.8 39.4 105.8 38.3Q107.9 37.2 110.5 37.2Q113.3 37.2 115.4 38.4Q117.5 39.6 118.5 42.2L118.9 42.2Q120.2 39.6 122.4 38.4Q124.6 37.2 127.5 37.2Q130.3 37.2 132.4 38.3Q134.5 39.4 135.6 41.8Q136.8 44.1 136.8 47.9L136.8 61.2L128.6 61.2L128.6 49.1Q128.6 47.4 128.2 46.1Q127.8 44.8 126.9 44.1Q126.0 43.5 124.4 43.5Q122.9 43.5 121.8 44.2Q120.7 44.9 120.1 46.0Q119.5 47.2 119.5 48.7L119.5 61.2L111.4 61.2L111.4 49.1Q111.4 47.4 111.0 46.1Q110.6 44.8 109.7 44.1Q108.8 43.5 107.2 43.5Q105.7 43.5 104.6 44.2Q103.5 44.9 102.9 46.1Q102.4 47.2 102.4 48.7L102.4 61.2Z"/></svg>';
  V.marca = (href) => { const a = h('a.marca', { href, id: 'marca', 'aria-label': 'Vintém, página inicial' }); a.innerHTML = V.LOGO; return a; };
  const MENU = {
    aluno: [['inicio', 'Início', 'M4 11l8-7 8 7v9h-5v-6H9v6H4z'], ['trilha', 'Trilha', 'M3 20v-5h6v-5h6V5h6v15z'], ['treinar', 'Treinar', 'M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3'], ['investir', 'Investir', 'M3 17l6-6 4 4 8-9M15 6h6v6'], ['calcular', 'Calcular', 'M5 3h14v18H5zM8 7h8M8 12h2M12 12h2M16 12h0M8 16h2M12 16h2M16 16h0'], ['caderno', 'Caderno', 'M6 3h13v18H6zM6 8H4M6 12H4M6 16H4M10 8h6M10 12h6'], ['brincar', 'Brincar', 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 14c1 2 2.500 3 4 3s3-1 4-3M9 9v1M15 9v1'], ['historias', 'Histórias', 'M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2zM12 6v14']],
    professor: [['prof', 'Painel', 'M4 20V10M10 20V4M16 20v-7M22 20H2'], ['agenda', 'Agenda', 'M4 6h16v15H4zM4 11h16M8 3v5M16 3v5'], ['turmas', 'Turmas', 'M8 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2 20c0-4 3-6 6-6s6 2 6 6M16 11a3 3 0 1 0 0-6M17 14c3 0 5 2 5 5'], ['aulas', 'Aulas', 'M3 5h18v11H3zM12 16v4M8 20h8'], ['tarefas', 'Tarefas', 'M5 3h14v18H5zM9 8h6M9 12h6M9 16h3']],
    escola: [['escola', 'Visão geral', 'M4 20V10M10 20V4M16 20v-7M22 20H2'], ['conteudo', 'Conteúdo', 'M5 3h14v18H5zM9 8h6M9 12h6M9 16h3'], ['bncc', 'BNCC', 'M4 12l5 6L20 5']] };
  // No menu das crianças, cada parte tem um bicho e uma cor.
  const BICHO = { inicio: 'caracol', trilha: 'lagarta', brincar: 'polvo', historias: 'coruja' };
  // Do 1º ano ao ensino médio, cada etapa tem a sua turma: um personagem por parte do menu, da idade de quem usa.
  const TURMA = {
    f15: { inicio: 'quinho', trilha: 'tatu', treinar: 'mico', calcular: 'tucano', caderno: 'jabuti', duvidas: 'sapo' },
    f67: { inicio: 'tina', trilha: 'lobo', treinar: 'onca', calcular: 'quati', caderno: 'tamandua', duvidas: 'buraqueira' },
    f89: { inicio: 'bia', trilha: 'caio', treinar: 'teo', calcular: 'yumi', caderno: 'rafa', duvidas: 'iara' },
    medio: { inicio: 'lia', trilha: 'davi', treinar: 'nina', investir: 'otto', calcular: 'mei', caderno: 'gil', duvidas: 'rosa' } };
  // Quem acompanha o aluno: os personagens se revezam nos temas e nas questões, com o rosto de cada momento (p pensa junto, f comemora).
  const NOME = { quinho: 'Quinho', tatu: 'Tato', mico: 'Juba', tucano: 'Tuca', jabuti: 'Juca', sapo: 'Zeca', tina: 'Tina', lobo: 'Guará', onca: 'Pinta', quati: 'Quim', tamandua: 'Mirim', buraqueira: 'Cora', bia: 'Bia', caio: 'Caio', teo: 'Téo', yumi: 'Yumi', rafa: 'Rafa', iara: 'Iara', lia: 'Lia', davi: 'Davi', nina: 'Nina', otto: 'Otto', mei: 'Mei', gil: 'Gil', rosa: 'Rosa' };
  V.guia = (etapa, n) => { const l = Object.values(TURMA[etapa] || TURMA.medio); return l[((n % l.length) + l.length) % l.length]; };
  V.rostoDe = (id, humor, cls) => h('img.guia__f' + (cls || ''), { src: `img/t-${id}${humor ? '-' + humor : ''}.webp`, alt: '', width: 400, height: 400, decoding: 'async', draggable: 'false' });
  // Fala: o personagem e o balão. Sem conteúdo, ele só fica ali, esperando.
  V.fala = (id, humor, conteudo, cls) => h('div.guia' + (humor ? '.guia--' + humor : '') + (conteudo ? '' : '.guia--quieto') + (cls || ''), null, conteudo ? h('div.guia__b', null, h('b.guia__n', null, NOME[id]), conteudo) : null, V.rostoDe(id, humor));
  V.chama = (...ids) => ids.forEach((id) => ['p', 'f'].forEach((x) => { new Image().src = `img/t-${id}-${x}.webp`; })); // traz os rostos antes da resposta
  const turmaMenu = (rota) => V.S.papel === 'aluno' && !['ano', 'apresentacao', 'entrar', 'aula'].includes(rota) ? TURMA[V.S.etapa] : null;
  const figura = (id) => h('span.boneco', { 'aria-hidden': 'true' }, h('img', { src: `img/t-${id}.webp`, alt: '', width: 400, height: 400, decoding: 'async', draggable: 'false' }));
  V.casa = () => ({ aluno: V.S.etapa ? 'inicio' : 'ano', professor: 'prof', escola: 'escola' })[V.S.papel] || '';
  const PAI = { ano: 'inicio', treino: 'treinar', simular: 'treinar', projeto: 'trilha', turma: 'turmas', aluno: 'turmas', aula: 'aulas' };
  // Dúvidas: o botão fica no cabeçalho em todas as telas de quem entrou. O painel só carrega no primeiro toque.
  const semResposta = () => { const S = V.S; return S.papel === 'professor' ? S.duvidas.filter((d) => !S.respostas[d.k] && (!d.ex || S.exemplo) && V.TURMAS.some((t) => t.id === d.turma)).length : 0; };
  V.avisoDuvidas = () => { const n = semResposta(), e = $('dv-n'); if (e) { e.textContent = n || ''; e.hidden = !n; } };
  function duvidas(kids, turma) {
    const n = semResposta(), b = h('button.botao.duv', { type: 'button', id: 'duvidas', 'aria-haspopup': 'dialog', onclick: async () => { b.setAttribute('aria-busy', 'true'); try { await V.modulo(['ajuda']); await V.painelDuvidas(b); } catch (e) { console.error(e); b.lastChild.before('Sem conexão. '); setTimeout(() => V.desenhar(false), 2500); } b.removeAttribute('aria-busy'); } }, kids ? V.bicho('elefante') : turma ? figura(turma.duvidas) : h('span', { 'aria-hidden': 'true' }, '?'), kids ? h('b', null, 'Dúvidas') : 'Dúvidas', h('i', { id: 'dv-n', hidden: !n, 'aria-label': 'sem resposta' }, n ? String(n) : '')); return b;
  }
  function topo(rota, tema) {
    const kids = crianca() && !['ano', 'apresentacao', 'entrar'].includes(rota), turma = tema || ['treino', 'simular'].includes(rota) ? null : turmaMenu(rota), el = $('topo'), S = V.S, p = S.papel, area = p && rota !== 'apresentacao' && rota !== 'entrar';
    el.className = 'topo' + (area ? ' topo--area' : rota === 'apresentacao' ? ' topo--site' : ' topo--entrar'); el.hidden = rota === 'aula';
    const atual = tema ? { aluno: 'trilha', professor: 'aulas', escola: 'conteudo' }[p] : p === 'escola' && (rota === 'turma' || rota === 'aluno') ? 'escola' : p !== 'aluno' && rota === 'investir' ? (p === 'professor' ? 'aulas' : 'conteudo') : p === 'professor' && rota === 'projeto' ? 'aulas' : PAI[rota] || rota;
    document.body.dataset.parte = area ? atual : '';
    const nav = area && rota !== 'ano' ? h('nav.menu', { 'aria-label': 'Principal' }, MENU[p].filter(([id]) => !(p === 'aluno' && (S.etapa === 'inf' ? ['treinar', 'caderno', 'calcular'] : ['brincar', 'historias']).includes(id)) && !(id === 'investir' && S.etapa !== 'medio')).map(([id, n, d]) => { const a = h('a', { href: '#' + id, id: 'nav-' + id, 'aria-current': atual === id ? 'page' : null }); if (kids) { a.className = 'cor-' + id; a.append(V.bicho(BICHO[id])); } else if (turma) { a.className = 'cor-' + id; a.append(figura(turma[id])); } else a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`; a.append(h('span', null, n)); return a; }))
      : rota === 'apresentacao' ? h('nav.menu', { 'aria-label': 'Principal' }, [['dentro', 'Experimentar'], ['temas', 'Temas'], ['prof', 'Professor'], ['escola', 'Escola']].map(([id, n]) => V.botao('ir-' + id, n, '', () => $(id).scrollIntoView({ behavior: 'auto' })))) : null;
    const quem = p === 'aluno' ? S.etapa && rota !== 'ano' ? h('a.conta-u__t', { href: '#ano', id: 'trocar-ano' }, h('b', null, V.turmaDe(S.etapa).minha ? V.turmaDe(S.etapa).nome : V.et(S.etapa).nome), h('i', null, 'Trocar')) : null : p ? h('span', null, h('b', null, C.acessos[p].nome)) : null;
    el.replaceChildren(V.marca(area ? '#' + V.casa() : '#'), nav || h('span.menu'), area ? h('div.conta-u', null, quem, duvidas(kids, turma), V.botao('sair', 'Sair', '.botao--texto', () => { V.gravar(); S.papel = null; V.prev = {}; V.guardar(); if (location.hash.length > 1) location.hash = ''; else V.desenhar(true); })) : rota === 'entrar' ? '' : V.link(p ? '#' + V.casa() : '#', p ? 'Abrir minha área' : 'Entrar', '.botao--entra', 'topo-entrar'));
  }

  /* ---------- Rotas: nome -> [módulos, papel, etapas de conteúdo] ---------- */
  const minha = () => [V.S.etapa], todas = () => V.etapas.map((e) => e.id), daTurma = (a) => { const t = V.TURMAS.find((x) => x.id === a[0]); return t ? [t.etapa] : []; }, doId = (a) => meta(a[0]) ? [meta(a[0]).etapa] : [];
  const ROTAS = {
    entrar: [['entrar'], null], apresentacao: [['site', 'graficos', 'tema'], null, () => ['medio']],
    ano: [['aluno'], 'aluno'], inicio: [['aluno'], 'aluno'], trilha: [['aluno'], 'aluno'], treinar: [['aluno'], 'aluno'], projeto: [['aluno'], ['aluno', 'professor']],
    caderno: [['aluno'], 'aluno', minha], treino: [['aluno'], 'aluno', minha], simular: [['aluno', 'graficos', 'tema'], 'aluno', minha], calcular: [['ajuda'], 'aluno'], brincar: [['ajuda', 'infantil'], 'aluno', minha], historias: [['ajuda'], 'aluno', minha], investir: [['graficos', 'tema', 'investir'], ['aluno', 'professor', 'escola']],
    prof: [['dados', 'painel'], 'professor', daTurma, true], agenda: [['dados', 'painel'], 'professor'], turmas: [['dados', 'prof', 'gestao'], 'professor'], turma: [['dados', 'prof', 'gestao'], ['professor', 'escola'], daTurma, true], aluno: [['dados', 'prof'], ['professor', 'escola'], daTurma, true], tarefas: [['dados', 'prof'], 'professor'],
    aulas: [['dados', 'prof'], 'professor', doId, true], aula: [['aula', 'graficos', 'tema', 'infantil'], 'professor', doId],
    escola: [['dados', 'painel', 'gestao', 'escola'], 'escola'], conteudo: [['dados', 'escola'], 'escola'], bncc: [['dados', 'escola'], 'escola'] };
  let trocou = 0, vez = 0; V.destino = null; V.quer = 'aluno';
  V.desenhar = async (focar) => {
    const S = V.S, eu = ++vez; let [r, ...a] = location.hash.slice(1).split('/'), t = meta(r); if (!t && !ROTAS[r]) r = 'entrar';
    if (r === 'entrar' && S.papel) { r = V.casa(); a = []; }
    if (r === 'aula' && !meta(a[0])) { r = 'aulas'; a = []; }
    const podem = t ? null : ROTAS[r][1] && [].concat(ROTAS[r][1]);
    if ((t && !S.papel) || (podem && !podem.includes(S.papel))) { V.destino = location.hash.slice(1); if (podem && !podem.includes(V.quer)) V.quer = podem[0]; r = 'entrar'; t = null; a = []; }
    if (S.papel === 'aluno' && !t && r !== 'ano' && r !== 'apresentacao' && r !== 'entrar' && !S.etapa) r = 'ano';
    if (S.papel === 'aluno' && S.etapa === 'inf' && ['treinar', 'treino', 'caderno', 'simular', 'projeto', 'calcular'].includes(r)) { r = 'inicio'; a = []; V.troca(r); }
    if (S.papel === 'aluno' && S.etapa !== 'inf' && ['brincar', 'historias'].includes(r)) { r = 'inicio'; a = []; V.troca(r); }
    if (S.papel === 'aluno' && r === 'investir' && S.etapa !== 'medio') { r = 'inicio'; a = []; V.troca(r); }
    if (r === 'simular' && !(meta(a[0]) && meta(a[0]).etapa === S.etapa)) { r = 'treinar'; a = []; V.troca(r); }
    if (t && S.papel === 'aluno') S.etapa = t.etapa;
    const [mods, , et, pq] = t ? [t.etapa === 'inf' ? ['infantil'] : ['graficos', 'tema'], , () => [t.etapa]] : ROTAS[r];
    document.body.setAttribute('aria-busy', 'true'); if (window.Carga) window.Carga.abre(); V.juntaTurmas();
    let tela;
    try { await Promise.all([V.modulo(mods), V.precisa(et ? et(a) : []), pq ? V.porques(et(a)) : null, (t ? t.etapa === 'inf' : crianca() && r !== 'apresentacao') ? folha('infantil.css') : null]); if (eu !== vez) return; tela = t ? V.telas[t.etapa === 'inf' ? 'encontro' : 'tema'](V.tema(t.id), a[0]) : V.telas[r](...a); }
    catch (e) { if (eu !== vez) return; console.error(e); tela = h('section.faixa', null, V.abre('Esta tela não carregou', 'Pode ter sido a internet.'), h('p', { style: { 'margin-top': '18px' } }, V.botao('tentar', 'Tentar de novo', '.botao--forte', () => V.desenhar(true)))); }
    document.body.removeAttribute('aria-busy'); if (window.Carga) window.Carga.fecha();
    document.body.dataset.etapa = t ? t.etapa : S.papel === 'aluno' ? S.etapa || 'medio' : 'medio'; document.body.dataset.tela = t ? 'tema' : r; document.body.dataset.papel = S.papel || ''; document.body.classList.toggle('crianca', !!S.papel && r !== 'aula' && (t ? t.etapa === 'inf' : crianca() && !['ano', 'apresentacao', 'entrar'].includes(r))); { const aula = !!t || ['treino', 'simular'].includes(r), m = !!turmaMenu(r); document.body.classList.toggle('com-turma', m && !aula); document.body.classList.toggle('em-aula', m && aula); } document.body.classList.toggle('crianca--menu', crianca() && document.body.classList.contains('crianca'));
    topo(r, t); $('conteudo').replaceChildren(tela); document.title = t ? `${t.titulo} | Vintém` : 'Vintém';
    if (focar) { window.scrollTo(0, 0); const x = $('titulo'); if (x) x.focus({ preventScroll: true }); }
    if (!focar && V.foco) { const x = $(V.foco); if (x) x.focus({ preventScroll: true }); } V.foco = null;
    // Abas que não cabem mostram que há mais ao lado.
    document.querySelectorAll('.sub').forEach((n) => { const v = () => { n.classList.toggle('sub--mais', n.scrollLeft + n.clientWidth < n.scrollWidth - 4); n.classList.toggle('sub--antes', n.scrollLeft > 4); }; n.addEventListener('scroll', v, { passive: true }); requestAnimationFrame(() => requestAnimationFrame(v)); });
    trocou = performance.now(); V.guardar();
    if (S.papel && !t) (window.requestIdleCallback || setTimeout)(() => { if (S.papel === 'aluno' && S.etapa) { V.precisa([S.etapa]); V.modulo(S.etapa === 'inf' ? ['infantil'] : ['graficos', 'tema']); } });
  };
  V.ir = (x) => { if (location.hash.slice(1) === x) V.desenhar(true); else location.hash = x; };
  // Toque duplo: o segundo toque não pode agir na tela que acabou de abrir.
  document.addEventListener('click', (e) => { if (e.isTrusted && performance.now() - trocou < 300 && e.target.closest('#conteudo')) { e.preventDefault(); e.stopPropagation(); } }, true);
  document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented) return; e.preventDefault(); if (a.id === 'pular') { $('conteudo').focus(); return; } V.ir(a.getAttribute('href').slice(1)); });
  window.addEventListener('hashchange', () => V.desenhar(true));
  function iniciar(dados) {
    let b = dados && dados.temas ? dados : null;
    if (!b) try { b = JSON.parse(localStorage.getItem(CHAVE)); } catch (e) { b = null; }
    const veio = !!(dados && dados.temas); V.S = sanear(b); if (V.S.ult) V.quer = V.S.ult; if (!veio) V.S.papel = null; V.desenhar(false); // o progresso fica; o login é pedido a cada visita
  }
  const quente = null;
  if (quente && quente.snapshot) quente.snapshot(() => JSON.parse(JSON.stringify(V.S)));
  if (quente && quente.ready) quente.ready(iniciar); else iniciar(quente && quente.data);
})();
