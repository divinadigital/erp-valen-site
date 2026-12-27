// Módulos e preços: o mesmo plano, visto como lista e como cupom que imprime. Nomes e valores vêm de dados/planos.json.
import { din, botao, logo, TESTAR, RAMOS, perguntas } from '../moldura.mjs';

const FOTO = { financeiro: 'receber', planejamento: 'casa-projecao', analise: 'analises', contratos: 'contratos', notas_fiscais: 'nfse', feira: 'vender', transporte: 'frete-conta', restaurante: 'mesa-mapa', contabilidade: 'contab-radar', escola: 'escola-chamada', patinacao: 'patinacao', projetos: 'projeto', mercado: 'casa-mercado' };
const TIRA = [['fiado', 'Caderneta de fiado'], ['mesa-mapa', 'Mesas do restaurante'], ['frete-espera', 'Espera do caminhão, já em reais'], ['casa-grafico', 'Receitas e despesas do ano'], ['escola-mensalidades', 'Mensalidades em atraso'], ['casa-projecao', 'Projeção de caixa'], ['contratos', 'Contratos'], ['contab-prazos', 'Prazos de cada cliente do escritório'], ['feira-resultado', 'Vendas e lucro de cada feira'], ['escola-notas', 'Notas da turma'], ['analises', 'Saúde do negócio'], ['casa-cartoes', 'Cartões de crédito'], ['projeto', 'Cronograma do projeto'], ['modulos', 'Liga e desliga dos módulos']];

const fPrecos = teste => [
    ['O teste cobra alguma coisa?', `Não. São ${teste} dias, e o pedido não pede cartão. A contagem começa no dia em que o seu acesso é liberado.`],
    ['Como eu pago depois do teste?', 'A gente combina a forma de pagamento com você pelo WhatsApp, antes de o teste acabar.'],
    ['Posso mudar os módulos depois?', 'Pode. O administrador da sua empresa pede um módulo novo por dentro do sistema. Para tirar um do plano, é só avisar a gente.'],
    ['O que acontece com os dados de um módulo desligado?', 'Ficam guardados. O módulo some do menu e, quando você liga de novo, tudo volta como estava.'],
    ['O certificado digital está incluído?', 'Não. Para emitir ou buscar notas você precisa do certificado A1 da sua empresa, comprado numa certificadora. No sistema você só envia o arquivo.']];

export default ({ planos }) => {
    const nomeRamo = id => RAMOS.find(r => r.id === id)?.nome, dosRamos = m => planos.ramos.filter(r => r.modulos.includes(m.id)).map(r => nomeRamo(r.id));
    const soma = ids => planos.base.preco + ids.reduce((s, id) => s + planos.modulos.find(m => m.id === id).preco, 0), faq = fPrecos(planos.teste_dias);
    const linha = (m, base) => `<li id="${m.id}" class="peca"${FOTO[m.id] ? ` data-foto="~/estatico/fotos/${FOTO[m.id]}.webp"` : ''}><div><h3>${m.nome}</h3><p>${m.resumo}</p>${base ? '' : dosRamos(m).length ? `<p class="miudo">Entra no plano de ${dosRamos(m).join(', ').replace(/, ([^,]*)$/, ' e $1')}.</p>` : ''}</div>
      <ul>${m.itens.map(i => `<li>${i}</li>`).join('')}</ul><div class="peca-preco">${din(m.preco)}${base ? '<span class="miudo">Sempre ligado</span>' : `<button type="button" class="botao vazado pequeno" data-por="${m.id}" aria-pressed="false">Pôr no plano</button>`}</div></li>`;
    return [
        {
            rota: 'modulos/', titulo: 'Módulos do sistema', js: ['monta'],
            descricao: `Financeiro como base e ${planos.modulos.length} módulos para somar: feira, restaurante, transporte, contabilidade, emissão de notas, escola, contratos, projetos e mais. Veja o que cada um faz e quanto custa.`,
            corpo: `<section class="simples"><h1>Cada módulo cuida de uma parte da rotina.</h1><p>O Financeiro é a base e vem sempre ligado. Os outros você soma conforme o ramo. Desligar um deles tira do menu e guarda os dados.</p></section>
<section class="tira" aria-label="Telas do sistema"><div class="tira-anda">${TIRA.map(([f, t]) => `<figure><div class="fone"><div class="fone-tela"><img src="~/estatico/fotos/${f}.webp" alt="" width="640" height="1312" loading="lazy"></div></div><figcaption>${t}</figcaption></figure>`).join('')}</div></section>
<section class="folha"><ul class="pecas">${linha(planos.base, true)}${planos.modulos.map(m => linha(m)).join('')}</ul>
  <div class="sacola" data-sacola hidden><p><span data-quais></span> ${din(planos.base.preco)} <span class="miudo">por mês</span></p><a class="botao" data-assinar href="~/assinar/">Testar com estes</a></div></section>
<div class="espia" aria-hidden="true"><img alt=""></div>`
        },
        {
            rota: 'precos/', titulo: 'Preços: monte o seu plano', js: ['monta'], fim: 'Some, teste e só depois decida.',
            estruturado: [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([p, r]) => ({ '@type': 'Question', name: p, acceptedAnswer: { '@type': 'Answer', text: r } })) }],
            descricao: `O Financeiro custa R$ ${planos.base.preco},00 por mês e cada módulo soma o seu preço. Ligue o que você usa e veja o total na hora. ${planos.teste_dias} dias de teste, sem cartão.`,
            corpo: `<section class="simples curta"><h1>A partir de ${din(planos.base.preco)}. O resto você escolhe.</h1><p>Ligue os módulos que a sua rotina pede e veja o plano sair impresso, com o preço por mês.</p></section>
<section class="folha monta-secao"><div class="escolhe" data-ramos role="group" aria-label="Começar pelo ramo">${planos.ramos.map(r => `<button type="button" data-ramo="${r.id}" aria-pressed="false">${r.nome}</button>`).join('')}</div>
  <div class="monta" data-monta><ul class="chaves"><li><label class="chave"><input type="checkbox" checked disabled><span class="liga" aria-hidden="true"></span><strong>${planos.base.nome}</strong>${din(planos.base.preco)}<p>${planos.base.resumo}</p></label></li>
    ${planos.modulos.map(m => `<li><label class="chave"><input type="checkbox" value="${m.id}"><span class="liga" aria-hidden="true"></span><strong>${m.nome}</strong>${din(m.preco)}<p>${m.resumo}</p></label></li>`).join('')}</ul>
    <div class="impressora"><div class="boca" aria-hidden="true"></div><div class="rolo"><div class="papel cupom"><span class="cupom-t">${logo}Cada centavo conta.</span><div data-linhas><span class="l" data-id="${planos.base.id}"><span>${planos.base.nome.toUpperCase()}</span><span>${planos.base.preco},00</span></span></div><span class="corte"></span><span class="l forte"><span>POR MÊS</span><span data-total>R$ ${planos.base.preco},00</span></span><span class="cupom-t rodape">${planos.teste_dias} dias de teste<br>sem cobrança</span><span class="barras"></span></div></div>
      <p class="acoes"><a class="botao" data-assinar href="~/assinar/">Testar este plano por ${planos.teste_dias} dias</a></p><p class="miudo" aria-live="polite" data-fala></p></div>
    <div class="barra"><p>${din(planos.base.preco, 'grande-b')} <span class="miudo">por mês</span></p><a class="botao pequeno" data-assinar href="~/assinar/">Testar grátis</a></div></div></section>
<section><div class="abre"><h2>Um ponto de partida para cada ramo</h2><p>São as somas de sempre, com os módulos que mais combinam. Toque para abrir no montador.</p></div>
  <div class="estante">${planos.ramos.map(r => `<a href="~/precos/?ramo=${r.id}" data-abre-ramo="${r.id}"><h3>${r.nome} ${din(soma(r.modulos))}</h3><p>${r.modulos.length ? planos.base.nome + ', ' + r.modulos.map(id => planos.modulos.find(m => m.id === id).nome).join(', ').replace(/, ([^,]*)$/, ' e $1') : 'Só o Financeiro, para começar e somar depois'}.</p></a>`).join('')}</div></section>
<section class="duas"><div class="abre"><h2>Antes de pedir</h2></div>${perguntas(faq)}</section>`
        }];
};
