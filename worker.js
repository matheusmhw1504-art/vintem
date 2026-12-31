// Vintém: entrega o site e guarda os números do Banco Central (dados abertos, licença ODbL).
// O agendamento busca números novos todo dia útil. Se a fonte falhar, continua valendo o último número bom.
const SERIES = {
  selic: { n: 432, min: 0.1, max: 60, em: () => 'em vigor' },
  cdi: { n: 4389, min: 0.1, max: 60, em: (d) => d },
  ipca: { n: 13522, min: -5, max: 60, em: (d) => mes(d) },
  dolar: { n: 1, min: 1, max: 40, em: (d) => d },
};
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const mes = (d) => `${MESES[Number(d.slice(3, 5)) - 1]} de ${d.slice(6)}`;
const iso = (d) => d.split('/').reverse().join('-');
const agora = () => new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date()).replace(',', ' às');

async function uma(s) {
  const r = await fetch(`https://api.bcb.gov.br/dados/serie/bcdata.sgs.${s.n}/dados/ultimos/3?formato=json`, { headers: { accept: 'application/json', 'user-agent': 'Vintem/1.0 (+https://vintem.veyroni-co.workers.dev)' }, signal: AbortSignal.timeout(12000) });
  if (!r.ok) throw new Error(`série ${s.n}: ${r.status}`);
  const l = (await r.json()).filter((x) => x && /^\d\d\/\d\d\/\d{4}$/.test(x.data)).sort((a, b) => iso(a.data) < iso(b.data) ? 1 : -1), u = l[0], valor = u ? Number(u.valor) : NaN;
  if (!Number.isFinite(valor) || valor < s.min || valor > s.max) throw new Error(`série ${s.n}: valor fora do esperado`);
  return { valor, em: s.em(u.data) };
}
export async function atualiza(env) {
  const velho = await env.MERCADO.get('taxas', 'json'), ids = Object.keys(SERIES), r = await Promise.allSettled(ids.map((id) => uma(SERIES[id]))), taxas = { ...(velho && velho.taxas) }; let bons = 0;
  r.forEach((x, k) => { if (x.status === 'fulfilled') { taxas[ids[k]] = x.value; bons++; } else console.error(x.reason && x.reason.message); });
  const novo = { taxas, quando: bons ? agora() : velho ? velho.quando : '', bom: bons === ids.length ? Date.now() : velho ? velho.bom || 0 : 0, tentou: Date.now() };
  await env.MERCADO.put('taxas', JSON.stringify(novo)); return novo;
}
export default {
  async fetch(req, env, ctx) {
    const u = new URL(req.url);
    if (u.pathname !== '/api/mercado') return env.ASSETS.fetch(req);
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response(null, { status: 405, headers: { allow: 'GET, HEAD' } });
    let x = await env.MERCADO.get('taxas', 'json');
    if (!x) x = await atualiza(env); // primeira visita depois de publicar
    else if (Date.now() - (x.bom || 0) > 26 * 36e5 && Date.now() - (x.tentou || 0) > 36e5) ctx.waitUntil(atualiza(env)); // o agendamento falhou ou houve fim de semana
    const ok = Object.keys(x.taxas).length > 0;
    return new Response(req.method === 'HEAD' ? null : JSON.stringify(ok ? { quando: x.quando, taxas: x.taxas } : { erro: 'sem dados' }), { status: ok ? 200 : 503, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': ok ? 'public, max-age=900' : 'no-store', 'x-content-type-options': 'nosniff', 'x-robots-tag': 'noindex' } });
  },
  async scheduled(ev, env, ctx) { ctx.waitUntil(atualiza(env)); },
};
