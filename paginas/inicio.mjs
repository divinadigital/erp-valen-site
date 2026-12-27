import { din, botao, logo, TESTAR, RAMOS } from '../moldura.mjs';
import { cupomFeira, caderno, recibo, luz, nota, carne, chamada, contrato, mercado, posto, canhoto, comanda, cartaoDaMesa, jornal, folhinha } from '../arte.mjs';

// Papéis da mesa: o que entra na folha de dezembro. A soma é a do texto: 1.061,27.
// Cada um tem o lugar de quem já foi lançado (enfiado atrás da folha) e o lugar solto; no celular, outros dois.
const PAPEIS = [
    ['feira', 'Feira de sábado', 1284.5, cupomFeira(), 'x:19%;y:5%;r:-8deg;sx:12%;sy:1%;sr:-4deg;mx:3%;my:2%;mr:-6deg;msx:0%;msy:-1%'],
    ['luz', 'Conta de luz', -211.23, luz(), 'x:71%;y:4%;r:7deg;sx:74%;sy:-1%;sr:3deg;mx:55%;my:0%;mr:7deg;msx:58%;msy:-3%'],
    ['servico', 'Motor do portão', 350, recibo(), 'x:4%;y:42%;r:-5deg;sx:-3%;sy:38%;sr:-9deg;mx:41%;my:21%;mr:5deg;msx:44%;msy:17%'],
    ['fornecedor', 'Peixe do fornecedor', -420, nota(), 'x:8%;y:66%;r:4deg;sx:0%;sy:68%;sr:8deg;mx:-3%;my:19%;mr:-7deg;msx:-4%;msy:23%'],
    ['fiado', 'Fiado da Dona Lúcia', 58, caderno([['Seu Nilo', '44,00', 'pago'], ['Dona Lúcia', '58,00'], ['Tereza', '12,50']]), 'x:44%;y:20%;r:-3deg;sx:41%;sy:10%;sr:2deg;mx:26%;my:11%;mr:2deg;msx:25%;msy:7%']];
const total = PAPEIS.reduce((s, p) => s + p[2], 0);
const objetos = { comercio: [cupomFeira(), caderno([['Dona Lúcia', '58,00'], ['Seu Nilo', '44,00', 'pago'], ['Tereza', '12,50'], ['Rosa', '86,00', 'pago']])], servicos: [contrato(), recibo('<span class="carimbo">Recebido</span>')], escolas: [chamada(), carne('10', '10/12', '420,00')], casa: [mercado(), luz()],
    transporte: [posto(), canhoto()], restaurante: [comanda(), cartaoDaMesa()], contabilidade: [jornal(['<strong>Folha: muda a data de envio</strong>']), folhinha()] };
const porta = (r, aberta) => `<a class="porta cor-${r.id}${aberta ? ' padrao' : ''}" href="~/${r.rota}"><span class="objeto" aria-hidden="true">${objetos[r.id].map((o, i) => `<span class="${i ? 'frente' : 'tras'}">${o}</span>`).join('')}</span><h3>${r.nome}</h3><p>${r.frase}</p></a>`;

export default ({ planos }) => ({
    rota: '', titulo: 'cada centavo conta', js: ['inicio'],
    descricao: 'Sistema financeiro por módulos para comércio, restaurante, transporte, serviços, escolas, contabilidade e casa. A partir de R$ 49,00 por mês, com 14 dias de teste grátis.',
    corpo: `<section class="heroi">
  <div><h1>Cada centavo conta<span class="ponto" aria-hidden="true"></span><span class="so-leitor">.</span></h1>
    <p class="chamada">Vendas, contas, mensalidades e notas fiscais no mesmo sistema, com o que sobrou no mês sempre à vista. Você liga os módulos do seu ramo e paga só por eles.</p>
    <p class="acoes">${botao('~/assinar/', TESTAR)}${botao('~/precos/', 'Montar o meu plano', 'vazado')}</p>
    <p class="miudo">A partir de ${din(planos.base.preco)} por mês. O teste não pede cartão.</p></div>
  <div class="mesa" data-mesa>
    ${PAPEIS.map(([id, nome, valor, arte, lugar]) => `<button type="button" class="solto lancado" data-id="${id}" data-valor="${valor}" style="${lugar.replace(/(^|;)/g, '$1--')}" aria-pressed="true" aria-label="${nome}, ${valor < 0 ? 'saída' : 'entrada'} de ${Math.abs(valor).toFixed(2).replace('.', ',')} reais">${arte}<span class="selo" aria-hidden="true">Lançado</span></button>`).join('\n    ')}
    <div class="caixa"><p class="caixa-topo"><strong>Dezembro</strong><span>Toque num papel para tirar ou pôr</span></p>
      <ol>${PAPEIS.map(([id, nome, valor]) => `<li data-id="${id}"><button type="button" title="Tirar da conta"><span>${nome}</span>${din(valor, valor < 0 ? 'sai' : '')}</button></li>`).join('')}</ol>
      <p class="sobrou"><span>Sobrou</span>${din(total)}</p></div>
  </div>
</section>

<section class="folha" id="monte"><div class="abre"><h2>Ligue o que você usa. O resto nem aparece no menu.</h2>
  <p>Quem vende na feira não precisa de boletim. Escolha o seu ramo, mexa nas chaves e veja o sistema e o preço mudarem juntos.</p></div>
  <div class="escolhe" data-ramos role="group" aria-label="Ramo">${planos.ramos.map((r, i) => `<button type="button" data-ramo="${r.id}" aria-pressed="${!i}">${r.nome}</button>`).join('')}</div>
  <div class="quadro">
    <ul class="chaves">${planos.modulos.map(m => `<li><label class="chave"><input type="checkbox" value="${m.id}"${planos.ramos[0].modulos.includes(m.id) ? ' checked' : ''}><span class="liga" aria-hidden="true"></span><strong>${m.nome}</strong>${din(m.preco)}</label></li>`).join('')}</ul>
    <div class="janela" data-janela><div class="janela-menu" aria-hidden="true"><span class="marca">${logo}</span><ul></ul></div>
      <div class="janela-corpo"><div class="ladrilhos" aria-hidden="true"></div>
        <div class="janela-preco"><p>${din(planos.base.preco)} <small>por mês</small></p><a class="botao" data-assinar href="~/assinar/">Testar assim</a></div></div></div>
  </div>
</section>

<section><div class="abre"><h2>Qual é a sua rotina?</h2></div>
  <div class="portas">${RAMOS.slice(0, 4).map((r, i) => porta(r, !i)).join('')}</div>
  <div class="portas">${RAMOS.slice(4).map((r, i) => porta(r, i === 2)).join('')}</div>
</section>

<section class="confere"><div><h2>Faltaram 9 centavos. Você vê onde.</h2>
    <p>Importe o extrato do banco em OFX, CSV ou Excel. O que bate fica ligado à conta certa. O que não bate fica na sua frente até alguém resolver.</p>
    <button type="button" class="botao vazado" data-conferir>Conferir de novo</button></div>
  <div data-confere><div class="par par-cab"><span>Extrato do banco</span><span></span><span>No sistema</span></div>
    ${[['certo', 'PIX RECEBIDO LUCIA M', 58, 'Fiado, Dona Lúcia', 58], ['perto', 'PAG BOLETO ENERGIA', -211.32, 'Conta de luz', -211.23, 'O banco cobrou 9 centavos a mais'], ['certo', 'CARTAO DEBITO FEIRA', 642.18, 'Feira de sábado, débito', 642.18], ['falta', 'TAR PACOTE SERVICOS', -39.9, '', 0, 'Tarifa que ninguém tinha anotado']]
        .map(([c, a, va, b, vb, r]) => `<div class="par ${c}"><div class="linha banco"><span>${a}</span><b>${va.toFixed(2).replace('.', ',')}</b></div><span class="elo"></span><div class="lado">${b ? `<div class="linha"><span>${b}</span>${din(vb)}</div>` : '<div class="linha vazia"><span>Falta lançar</span></div>'}${r ? `<span class="recado">${r}</span>` : ''}</div></div>`).join('')}</div>
</section>

<section class="folha"><div class="abre"><h2>Do pedido ao primeiro lançamento</h2></div>
  <ol class="passos"><li><h3>Monte o plano</h3><p>Escolha o ramo e os módulos. O preço aparece na hora, sem falar com ninguém.</p></li>
    <li><h3>Mande o pedido</h3><p>Seus dados e os módulos chegam para a nossa equipe, e a conversa segue pelo WhatsApp.</p></li>
    <li><h3>Use por ${planos.teste_dias} dias</h3><p>A contagem começa quando o acesso é liberado. Na primeira entrada, o sistema pergunta o seu ramo e já deixa as categorias prontas.</p></li></ol>
</section>

<section><div class="abre"><h2>Faça a conta antes de assinar</h2><p>Calculadoras abertas, sem cadastro. Servem mesmo para quem ainda está no caderno.</p></div>
  <div class="estante">${[['preco-de-venda', 'Por quanto vender', 'Custo, taxa da maquininha, imposto e a margem que você quer.'], ['lucro-da-feira', 'Quanto a feira deixou', 'Vendas menos mercadoria, perdas, banca e cartão.'], ['inadimplencia', 'Quanto está parado em mensalidade atrasada', 'Alunos, valor e a parte que atrasa todo mês.'], ['hora-de-trabalho', 'Quanto cobrar por hora', 'A renda que você quer dividida pelas horas que dá para vender.']].map(([a, t, d]) => `<a href="~/calculadoras/#${a}"><h3>${t}</h3><p>${d}</p></a>`).join('')}</div>
</section>`
});
