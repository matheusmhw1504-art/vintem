/* Turmas INVENTADAS, sempre iguais, só para mostrar as telas do professor e da coordenação. */
(() => {
  'use strict';
  const V = window.V, NOMES = 'Alice Ana Arthur Beatriz Bernardo Bruna Caleb Camila Cecília Daniel Davi Eduarda Emanuel Enzo Ester Felipe Gabriel Giovana Heitor Helena Henrique Isabela Isis João Júlia Kauã Lara Laura Leonardo Letícia Lívia Lorena Lucas Luiza Manuela Marina Mateus Melissa Miguel Murilo Natália Nicolas Olívia Otávio Pedro Pietra Rafael Raquel Samuel Sofia Tainá Theo Tiago Valentina Vicente Vitória Yasmin Yuri'.split(' '), LETRA = 'ABCDEFGLMNPRSTV';
  const PARTE = [1, 0.97, 0.93, 0.86, 0.6, 0.3, 0.08], NOFIM = { '9a': [1, 1, 0.98, 0.96, 0.94, 0.92, 0.88, 0.84] }, memo = {};
  const dias = (d) => Math.max(0, Math.round((new Date(V.hoje() + 'T12:00') - new Date(d + 'T12:00')) / 864e5));
  // Turma criada pelo professor: tudo vem do que ele lançou.
  const daMinha = (t) => t.alunos.map((a) => { const v = V.S.vinculo, eu = !!v && v.turma === t.id && v.aluno === a.k, feitos = a.res, ult = Object.values(feitos).map((x) => x.em).sort().pop(); return { k: a.k, nome: a.nome, feitos, treinou: a.treinou || {}, diag: { ini: a.ini, fim: a.fim }, dias: ult ? dias(ult) : null, ligado: eu }; });
  V.alunosDe = (id) => {
    if (V.propria(id)) return daMinha(V.propria(id)); if (memo[id]) return memo[id]; const tm = V.TURMAS.find((t) => t.id === id), temas = V.trilha(tm.etapa); const parte = NOFIM[id] || PARTE; let s = 11; for (const c of id) s = s * 31 + c.charCodeAt(0);
    const al = (n) => { s = (s * 1103515245 + 12345) % 2147483648; return Math.floor(s / 65536) % n; }, nomes = [...NOMES];
    const duro = temas.map((t) => [0, 1, 2, 3].map(() => al(14) - 6)); temas.forEach((t, k) => { duro[k][(t.n + k) % 4] -= 24; });
    return memo[id] = Array.from({ length: tm.n - 1 }, (_, k) => {
      const nome = `${nomes.splice(al(nomes.length), 1)[0]} ${LETRA[al(LETRA.length)]}.`, forca = 58 + al(34), ritmo = (k + 0.5) / tm.n, feitos = {}, treinou = {};
      temas.forEach((t, j) => { if (ritmo > (parte[j] || 0)) return; if (ritmo < parte[j] * 0.7) treinou[t.id] = true; if (tm.etapa === 'inf') { feitos[t.id] = { resp: [], dec: null }; return; } feitos[t.id] = { resp: t.c.map((c, q) => al(100) < Math.min(97, forca + duro[j][q]) ? c : (c + 1 + (al(10) < 7 ? (t.n + q) % (t.no - 1) : al(t.no - 1))) % t.no), dec: al(3) }; });
      const pr = (x) => Math.max(0, Math.min(temas.length, Math.round(temas.length * x / 100 + (k % 3 - 1) * 0.6))), diag = tm.etapa === 'inf' ? {} : { ini: pr(forca - 32), fim: temas.every((t) => feitos[t.id]) ? pr(forca - 8) : null };
      const d = ritmo > 0.93 ? 9 + al(8) : al(6), fs = temas.filter((t) => feitos[t.id]); fs.forEach((t, j) => { feitos[t.id].em = V.soma(V.hoje(), -(d + (fs.length - 1 - j) * 6 + (j < fs.length - 1 ? k % 4 : 0))); });
      return { k, nome, feitos, treinou, diag, dias: d };
    }).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR')).map((x, k) => ({ ...x, k }));
  };
  // O aluno da demonstração ocupa sempre uma vaga da turma: o que ele fizer neste aparelho aparece aqui.
  V.voceNa = (id) => { const tm = V.TURMAS.find((t) => t.id === id), feitos = {}, lig = V.S.vinculo && V.propria(V.S.vinculo.turma); if (lig && lig.etapa === tm.etapa) return { k: 'voce', nome: 'Aluno da demonstração', feitos, treinou: {}, diag: { ini: null, fim: null }, dias: null, voce: true }; V.trilha(tm.etapa).forEach((t) => { const d = V.S.temas[t.id]; if (!d) return; if (tm.etapa === 'inf' ? d.max >= 4 : d.fim.every(Boolean) && d.dec !== null) feitos[t.id] = { resp: d.resp, dec: d.dec, em: d.em || V.hoje() }; }); const treinou = {}, dg = V.S.diag[tm.etapa] || {}, certas = (l) => l ? l.filter((x) => x === 1).length : null; V.trilha(tm.etapa).forEach((t) => { const r = V.S.treino[t.id]; if (r && r.length && r.every((x) => x !== null)) treinou[t.id] = true; });
    const usou = Object.keys(feitos).length || Object.keys(treinou).length || dg.ini; return { k: 'voce', nome: 'Aluno da demonstração', feitos, treinou, diag: { ini: certas(dg.ini), fim: certas(dg.fim) }, dias: usou ? Object.values(feitos).length ? dias(Object.values(feitos).map((x) => x.em).sort().pop()) : 0 : null, voce: true }; };
  V.quando = (a) => a.dias === null ? 'ainda não entrou' : a.dias === 0 ? 'hoje' : a.dias === 1 ? 'ontem' : `há ${a.dias} dias`;
  // Entrada e saída: a comparação usa só quem fez as duas.
  V.provas = (id) => { const tm = V.TURMAS.find((t) => t.id === id), l = V.todosDe(id), de = V.trilha(tm.etapa).length, um = l.filter((a) => typeof a.diag.ini === 'number'), dois = um.filter((a) => typeof a.diag.fim === 'number'), med = (x, q) => x.length ? x.reduce((s, a) => s + a.diag[q], 0) / x.length : null; return tm.etapa === 'inf' ? null : { de, um: um.length, entrada: med(um, 'ini'), dois: dois.length, antes: med(dois, 'ini'), depois: med(dois, 'fim') }; };
  V.todosDe = (id) => V.propria(id) ? V.alunosDe(id) : [V.voceNa(id), ...V.alunosDe(id)];
  V.feitosNa = (tm) => { const a = V.todosDe(tm.id); return a.length ? V.trilha(tm.etapa).filter((t) => a.filter((x) => x.feitos[t.id]).length >= a.length / 2).length : 0; };
  V.mediaDe = (tm) => { const m = V.todosDe(tm.id).map((a) => V.media(a, V.trilha(tm.etapa))).filter((x) => x !== null); return m.length ? m.reduce((x, y) => x + y, 0) / m.length : null; };
  // Parado é quem ficou uma semana ou mais atrás do resultado mais novo da turma. Sem resultado novo de ninguém, ninguém está parado.
  V.parado = (tm) => { const d = V.todosDe(tm.id).map((a) => a.dias).filter((x) => x !== null), m = d.length ? Math.min(...d) : 0; return (a) => a.dias !== null && a.dias - m >= 7; };
  // A partir de quantos resultados vale tirar conclusão de um tema.
  V.minimo = (tm) => Math.max(2, Math.min(5, Math.ceil(tm.n / 3)));
  V.acompanhar = (tm) => { const pa = V.parado(tm), l = V.todosDe(tm.id), comecou = l.some((a) => a.dias !== null); return l.map((a) => { const m = V.media(a, V.trilha(tm.etapa)), p = pa(a), nada = comecou && a.dias === null && !a.voce, por = [nada ? 'ainda sem resultado' : null, m !== null && m < 60 ? `${window.Fmt.P(m, 0)} de acerto` : null, p ? `sem atividade há ${a.dias} dias` : null].filter(Boolean); return por.length ? { a, tm, por: por.join(' e '), peso: (nada ? 70 : 0) + (m !== null && m < 60 ? 100 - m : 0) + (p ? 20 + a.dias : 0) } : null; }).filter(Boolean).sort((x, y) => y.peso - x.peso); };
  const certos = (t, r) => r.resp.filter((x, k) => x === t.c[k]).length;
  V.media = (a, temas) => { const f = temas.filter((t) => a.feitos[t.id]); return f.length && f[0].etapa !== 'inf' ? f.reduce((s, t) => s + certos(t, a.feitos[t.id]), 0) / (f.length * 4) * 100 : null; };
  V.doTemaNa = (id, t) => V.todosDe(id).filter((a) => a.feitos[t.id]).map((a) => ({ respostas: a.feitos[t.id].resp, decisao: a.feitos[t.id].dec, a }));
  V.pct = (t, l) => l.length && t.etapa !== 'inf' ? l.reduce((s, x) => s + x.respostas.filter((r, k) => r === t.c[k]).length, 0) / (l.length * 4) * 100 : null;
  V.questoes = (t, l) => t.c.map((c, k) => ({ k, pc: l.filter((x) => x.respostas[k] === c).length / l.length * 100, er: [0, 1, 2, 3].filter((j) => j !== c && j < t.no).map((j) => [j, l.filter((x) => x.respostas[k] === j).length]).sort((a, b) => b[1] - a[1])[0] }));
  // O que merece atenção, em ordem: a questão mais errada de cada turma e quem ficou para trás.
  V.atencao = (id) => {
    const tm = V.TURMAS.find((t) => t.id === id), temas = V.trilha(tm.etapa), out = [];
    if (tm.etapa !== 'inf') { let pior = null; temas.forEach((t) => { const l = V.doTemaNa(id, t); if (l.length < V.minimo(tm)) return; V.questoes(t, l).forEach((q) => { if (!pior || q.pc < pior.pc) pior = { ...q, t }; }); }); if (pior) out.push({ tipo: 'questao', tm, ...pior }); }
    const n = V.alunosDe(id).filter(V.parado(tm)); if (n.length) out.push({ tipo: 'parado', tm, n }); return out;
  };
})();
