// A papelada do dia a dia, desenhada em HTML e CSS. O tamanho de tudo segue o font-size do papel.
import { din } from './moldura.mjs';
const linha = (a, b, classe = '') => `<span class="l ${classe}"><span>${a}</span><span>${b}</span></span>`;

export const cupom = (titulo, linhas, total, extra = '') => `<span class="papel cupom"><span class="cupom-t">${titulo}</span>${linhas.map(l => linha(...l)).join('')}<span class="corte"></span>${linha('TOTAL', total, 'forte')}${extra}</span>`;
export const cupomFeira = () => cupom('FEIRA DO CENTRO<br>sábado, 46 vendas', [['TILAPIA 2,350kg', '100,82'], ['COALHO 1,200kg', '53,88'], ['COUVE 3un', '12,00'], ['+43 VENDAS', '1.117,80']], 'R$ 1.284,50');
export const caderno = linhas => `<span class="papel caderno"><span class="mao t">Fiado</span>${linhas.map(([n, v, c]) => `<span class="mao l ${c || ''}"><span>${n}</span><span>${v}</span></span>`).join('')}</span>`;
export const recibo = (carimbo = '') => `<span class="papel recibo"><span class="l"><strong>Recibo</strong><span class="num">Nº 0147</span></span><span class="campo">Recebi de <span class="mao">Seu Nilo</span></span><span class="campo">a quantia de <span class="mao">trezentos e cinquenta reais</span></span><span class="campo">referente a <span class="mao">motor do portão</span></span><span class="valor">R$ 350,00</span>${carimbo}</span>`;
export const luz = () => `<span class="papel luz"><span class="l"><strong>Energia</strong><span>dezembro</span></span><span class="gasto">${[52, 61, 48, 70, 83, 100].map(a => `<i style="height:${a}%"></i>`).join('')}</span><span class="l"><span>Consumo</span><span>243 kWh</span></span><span class="l"><span>Vence em</span><span>15/12</span></span><span class="l forte"><span>Total</span><span>R$ 211,23</span></span><span class="barras"></span></span>`;
export const nota = () => `<span class="papel nota"><span class="caixas"><span><small>DANFE</small><strong>NF-e 1.234</strong></span><span><small>Série</small>1</span><span class="larga"><small>Emitente</small>Distribuidora Mar Azul</span><span class="larga"><small>Produto</small>Filé de tilápia, 15 kg</span><span class="larga"><small>Valor total da nota</small><strong>R$ 420,00</strong></span></span><span class="barras"></span></span>`;
export const carne = (n, venc, valor) => `<span class="papel carne"><span class="canhoto"><small>Parcela</small><strong>${n}/12</strong><small>Vence</small>${venc}</span><span class="corpo"><strong>Mensalidade</strong><small>Aluna</small><span class="mao">Bia Duarte</span><small>Valor</small><strong>R$ ${valor}</strong><span class="barras"></span></span></span>`;
export const chamada = () => `<span class="papel diario"><span class="l"><strong>8º ano B</strong><span>Chamada</span></span>${[['Ana Clara', 'PPPPP'], ['Bia Duarte', 'PPFPP'], ['Caio Reis', 'PPPPF'], ['Davi Lima', 'PPPPP']].map(([n, d]) => `<span class="l linha-c"><span>${n}</span><span class="dias">${[...d].map(x => `<i class="${x}">${x}</i>`).join('')}</span></span>`).join('')}</span>`;
export const contrato = () => `<span class="papel contrato"><strong>Contrato</strong><small>Manutenção mensal, 12 parcelas</small><i style="width:96%"></i><i style="width:88%"></i><i style="width:93%"></i><i style="width:54%"></i><span class="l forte"><span>12 x</span><span>R$ 350,00</span></span><span class="assina"><span class="mao">Padaria Trigo Bom</span></span></span>`;
export const mercado = () => cupom('SUPERMERCADO', [['CAFE 500G', '18,90'], ['ARROZ 5KG', '27,40'], ['LEITE 12UN', '59,88'], ['OVOS 30UN', '21,90']], 'R$ 128,08');
export const posto = () => cupom('AUTO POSTO SERRA<br>painel: 423.180 km', [['DIESEL S10 300L', '1.854,00'], ['ARLA 32 20L', '79,80']], 'R$ 1.933,80');
export const canhoto = () => `<span class="papel entrega"><small>Recebemos os produtos da nota</small><span class="l forte"><span>NF 48.217</span><span>32 t</span></span><span>Moinho Vale Verde, Santos</span><span class="assina"><span class="mao">Marta Lopes</span></span><small>Assinatura de quem recebeu</small></span>`;
export const ITENS_MESA = [['2 Chope', 28], ['2 Contrafilé', 144], ['1 Tilápia', 58], ['4 Chope', 56], ['1 Batata', 32]];
export const comanda = (fim = `<span class="mao l total"><span>Total</span><span>318,00</span></span>`, classe = '') => `<span class="papel comanda ${classe}"><span class="l comanda-t"><strong>Comanda</strong><span class="num">Mesa 2</span></span>${ITENS_MESA.map(([n, v]) => `<span class="mao l"><span>${n}</span><span>${v},00</span></span>`).join('')}${fim}</span>`;
/** Desenho com cara de QR: não leva a lugar nenhum. */
const qr = () => {
    const n = 21, canto = (x, y) => [[0, 0], [n - 7, 0], [0, n - 7]].some(([a, b]) => x >= a - 1 && x <= a + 7 && y >= b - 1 && y <= b + 7); let d = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!canto(x, y) && (x * 7 + y * 13 + x * y * 3) % 5 < 2) d += `M${x} ${y}h1v1h-1z`;
    for (const [a, b] of [[0, 0], [n - 7, 0], [0, n - 7]]) d += `M${a} ${b}h7v7h-7zM${a + 1} ${b + 1}v5h5v-5zM${a + 2} ${b + 2}h3v3h-3z`;
    return `<svg viewBox="0 0 ${n} ${n}" aria-hidden="true"><path fill-rule="evenodd" d="${d}"/></svg>`;
};
export const cartaoDaMesa = () => `<span class="papel cartao-qr"><strong>Mesa 2</strong>${qr()}<span>Aponte a câmera e peça</span></span>`;
const miolo = '<i class="miolo"></i>';
export const jornal = (normas, classe = '') => `<span class="papel jornal ${classe}"><span class="jornal-t">Diário Oficial</span><span class="l jornal-d"><span>Seção 1</span><span>edição de hoje</span></span>${miolo}${normas.join(miolo)}${miolo}</span>`;
export const folhinha = () => `<span class="papel folhinha"><span class="l"><strong>Janeiro</strong><span>2027</span></span><span class="dias-m">${['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(d => `<b>${d}</b>`).join('')}${'<span></span>'.repeat(5)}${Array.from({ length: 31 }, (_, i) => `<span${[20, 29].includes(i + 1) ? ' class="marca-d"' : ''}>${i + 1}</span>`).join('')}</span><span class="mao">dia 20, Simples</span></span>`;
export const telefone = (fotos, classe = '') => `<div class="fone ${classe}"><div class="fone-tela">${fotos.map(([f, alt], i) => `<img src="~/estatico/fotos/${f}.webp" alt="${alt}" width="640" height="1312" ${i ? 'loading="lazy"' : ''} data-n="${i}">`).join('')}</div></div>`;

/** Cena: os passos rolam de um lado, a tela real do sistema troca do outro. */
/** O cifrão não fica sozinho no fim da linha. */
export const junto = t => t.replace(/R\$ (?=\d)/g, 'R$\u00a0');
export const cena = (titulo, texto, passos) => `<section class="cena" data-cena><div class="cena-topo"><h2>${titulo}</h2><p>${texto}</p></div>
  <ol class="cena-passos">${passos.map(([f, t, d, alt], i) => `<li data-passo="${i}"><h3>${t}</h3><p>${junto(d)}</p><img class="cena-foto" src="~/estatico/fotos/${f}.webp" alt="${alt}" width="640" height="1312" loading="lazy"></li>`).join('')}</ol>
  <div class="cena-fone">${telefone(passos.map(([f, , , alt]) => [f, alt]))}<div class="cena-pontos" aria-hidden="true">${passos.map(() => '<i></i>').join('')}</div></div></section>`;

/** Os módulos que combinam com o ramo, já somados. */
export const plano = (planos, ramo, titulo, texto) => {
    const r = planos.ramos.find(x => x.id === ramo), ms = r.modulos.map(id => planos.modulos.find(m => m.id === id)), total = planos.base.preco + ms.reduce((s, m) => s + m.preco, 0);
    return `<section class="plano folha" id="plano"><div class="plano-texto"><h2>${titulo}</h2><p>${texto}</p><p class="plano-total">${din(total)} <span>por mês</span></p><p class="acoes"><a class="botao escuro" href="~/assinar/?ramo=${ramo}&modulos=${r.modulos.join(',')}">Testar este plano por ${planos.teste_dias} dias</a><a class="botao vazado" href="~/precos/?ramo=${ramo}">Mudar os módulos</a></p></div>
    <ul class="plano-lista">${[planos.base, ...ms].map(m => `<li><div><strong>${m.nome}</strong><span>${m.resumo}</span></div>${din(m.preco)}</li>`).join('')}</ul></section>`;
};
