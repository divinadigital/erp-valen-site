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
export const telefone = (fotos, classe = '') => `<div class="fone ${classe}"><div class="fone-tela">${fotos.map(([f, alt], i) => `<img src="~/estatico/fotos/${f}.webp" alt="${alt}" width="640" height="1312" ${i ? 'loading="lazy"' : ''} data-n="${i}">`).join('')}</div></div>`;

/** Cena: os passos rolam de um lado, a tela real do sistema troca do outro. */
export const cena = (titulo, texto, passos) => `<section class="cena" data-cena><div class="cena-topo"><h2>${titulo}</h2><p>${texto}</p></div>
  <ol class="cena-passos">${passos.map(([f, t, d, alt], i) => `<li data-passo="${i}"><h3>${t}</h3><p>${d}</p><img class="cena-foto" src="~/estatico/fotos/${f}.webp" alt="${alt}" width="640" height="1312" loading="lazy"></li>`).join('')}</ol>
  <div class="cena-fone">${telefone(passos.map(([f, , , alt]) => [f, alt]))}<div class="cena-pontos" aria-hidden="true">${passos.map(() => '<i></i>').join('')}</div></div></section>`;

/** Os módulos que combinam com o ramo, já somados. */
export const plano = (planos, ramo, titulo, texto) => {
    const r = planos.ramos.find(x => x.id === ramo), ms = r.modulos.map(id => planos.modulos.find(m => m.id === id)), total = planos.base.preco + ms.reduce((s, m) => s + m.preco, 0);
    return `<section class="plano folha" id="plano"><div class="plano-texto"><h2>${titulo}</h2><p>${texto}</p><p class="plano-total">${din(total)} <span>por mês</span></p><p class="acoes"><a class="botao escuro" href="~/assinar/?ramo=${ramo}&modulos=${r.modulos.join(',')}">Testar este plano por ${planos.teste_dias} dias</a><a class="botao vazado" href="~/precos/?ramo=${ramo}">Mudar os módulos</a></p></div>
    <ul class="plano-lista">${[planos.base, ...ms].map(m => `<li><div><strong>${m.nome}</strong><span>${m.resumo}</span></div>${din(m.preco)}</li>`).join('')}</ul></section>`;
};
