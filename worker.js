// Vintém: entrega o site e guarda os números do dia.
// Selic, CDI e dólar vêm da BrasilAPI (dados do Banco Central); o IPCA vem do IBGE, que calcula o índice.
// São quatro pedidos por dia. Se uma fonte falhar, continua valendo o último número bom.
const LIMITE = { selic: [0.1, 60], cdi: [0.1, 60], ipca: [-5, 60], dolar: [1, 40] };
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const brasil = (d, o) => new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', year: 'numeric', ...o }).format(d);
const agora = () => brasil(new Date(), { hour: '2-digit', minute: '2-digit' }).replace(',', ' às');

async function le(url) {
  const r = await fetch(url, { headers: { accept: 'application/json', 'user-agent': 'Vintem/1.0 (+https://vintem.veyroni-co.workers.dev)' }, signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error(`${new URL(url).hostname}: ${r.status}`);
  return r.json();
}
const taxa = async (sigla) => Number((await le(`https://brasilapi.com.br/api/taxas/v1/${sigla}`)).valor);
const FONTES = {
  selic: async () => ({ valor: await taxa('selic'), em: 'em vigor' }),
  cdi: async () => ({ valor: await taxa('cdi'), em: `consulta de ${brasil(new Date())}` }),
  ipca: async () => {
    const s = (await le('https://servicodados.ibge.gov.br/api/v3/agregados/1737/periodos/-1/variaveis/2265?localidades=N1[all]'))[0].resultados[0].series[0].serie, p = Object.keys(s).sort().pop();
    return { valor: Number(s[p]), em: `${MESES[Number(p.slice(4)) - 1]} de ${p.slice(0, 4)}` };
  },
  dolar: async () => { // a fonte só responde até ontem e devolve o último dia útil
    const ontem = brasil(new Date(Date.now() - 864e5)).split('/').reverse().join('-'), l = (await le(`https://brasilapi.com.br/api/cambio/v1/cotacao/USD/${ontem}`)).cotacoes, c = l.find((x) => /FECHAMENTO/.test(x.tipo_boletim) && !/INTERBANC/.test(x.tipo_boletim)) || l[l.length - 1];
    return { valor: Number(c.cotacao_venda), em: 'PTAX de ' + c.data_hora_cotacao.slice(0, 10).split('-').reverse().join('/') };
  },
};
async function uma(id) {
  const x = await FONTES[id](), [min, max] = LIMITE[id];
  if (!Number.isFinite(x.valor) || x.valor < min || x.valor > max) throw new Error(`${id}: valor fora do esperado`);
  return x;
}
export async function atualiza(env) {
  const velho = await env.MERCADO.get('taxas', 'json'), ids = Object.keys(FONTES), r = await Promise.allSettled(ids.map(uma)), taxas = { ...(velho && velho.taxas) }; let bons = 0;
  r.forEach((x, k) => { if (x.status === 'fulfilled') { taxas[ids[k]] = x.value; bons++; } else console.error(ids[k], String(x.reason && x.reason.message)); });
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
    else if (Date.now() - (x.bom || 0) > 26 * 36e5 && Date.now() - (x.tentou || 0) > 36e5) ctx.waitUntil(atualiza(env)); // o agendamento falhou
    // Sem números, responde vazio: a página mostra os guardados e o painel da bolsa abre do mesmo jeito.
    const ok = Object.keys(x.taxas).length > 0;
    return new Response(req.method === 'HEAD' ? null : JSON.stringify({ quando: x.quando, taxas: x.taxas }), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': ok ? 'public, max-age=900' : 'no-store', 'x-content-type-options': 'nosniff', 'x-robots-tag': 'noindex' } });
  },
  async scheduled(ev, env, ctx) { ctx.waitUntil(atualiza(env)); },
};
