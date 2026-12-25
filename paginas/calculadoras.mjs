// Calculadoras abertas. Os campos ficam aqui; a conta de cada uma, em estatico/js/calculadoras.js.
// Campo: [id, nome, valor, mínimo, máximo, passo, tipo] com tipo "$" (reais), "%" ou texto da unidade.
const C = [
    ['preco-de-venda', 'Preço de venda', 'Por quanto vender para sobrar o que você quer?', 'A taxa, o imposto e a margem saem do preço final. Por isso a conta divide, em vez de somar por cima do custo.',
        [['custo', 'Custo do produto', 20, 1, 500, .5, '$'], ['taxa', 'Taxa do cartão', 4, 0, 15, .1, '%'], ['imposto', 'Imposto sobre a venda', 6, 0, 30, .5, '%'], ['despesas', 'Aluguel, luz, embalagem', 15, 0, 50, 1, '%'], ['margem', 'Lucro que você quer', 20, 0, 60, 1, '%']],
        'Produtos com custo e preço, e o lucro por produto e por feira, ficam no módulo Feira.', 'margem-e-markup/', 'Entenda margem e markup'],
    ['lucro-da-feira', 'Lucro da feira', 'Quanto a feira deixou de verdade?', 'O dinheiro na gaveta engana: parte dele é a mercadoria da semana que vem.',
        [['vendas', 'Vendas do dia', 1123, 50, 8000, 1, '$'], ['mercadoria', 'Custo do que vendeu', 680, 0, 6000, 1, '$'], ['perdas', 'O que estragou', 9, 0, 800, 1, '$'], ['banca', 'Banca, gelo e combustível', 30, 0, 800, 1, '$'], ['cartao', 'Parte paga no cartão', 30, 0, 100, 1, '%'], ['taxa', 'Taxa da maquininha', 2.4, 0, 8, .1, '%']],
        'No sistema, essa conta sai sozinha quando você fecha a feira.', 'sair-do-caderno-de-fiado/', 'Como sair do caderno de fiado'],
    ['maquininha', 'Taxa do cartão', 'Quanto cobrar para receber o valor inteiro?', 'Somar a taxa por cima não fecha: ela é cobrada sobre o valor passado na máquina.',
        [['quero', 'Quero receber', 100, 5, 5000, 5, '$'], ['taxa', 'Taxa da maquininha', 4.5, 0, 20, .1, '%']],
        'Cadastre as taxas uma vez, e o sistema desconta em cada venda da feira.', 'margem-e-markup/', 'Entenda margem e markup'],
    ['hora-de-trabalho', 'Hora de trabalho', 'Quanto cobrar por hora?', 'Só entra a hora que dá para vender. Deslocamento, orçamento e conversa ficam de fora.',
        [['renda', 'Renda que você quer por mês', 5000, 1000, 30000, 100, '$'], ['custos', 'Custos fixos do trabalho', 900, 0, 15000, 50, '$'], ['dias', 'Dias de trabalho na semana', 5, 1, 7, 1, 'dias'], ['horas', 'Horas vendidas por dia', 5, 1, 12, .5, 'horas'], ['folga', 'Semanas sem trabalhar no ano', 5, 0, 16, 1, 'semanas']],
        'Com o módulo Projetos, você vê quantas horas cada trabalho levou.', 'caixa-e-competencia/', 'Caixa e competência'],
    ['ponto-de-equilibrio', 'Ponto de equilíbrio', 'Quanto vender só para pagar as contas?', 'Abaixo desse número, o mês fecha no vermelho. Acima dele começa o lucro.',
        [['fixos', 'Custos fixos do mês', 4200, 100, 60000, 100, '$'], ['preco', 'Preço médio de venda', 42, 1, 2000, 1, '$'], ['custo', 'Custo médio do que vende', 25, 0, 1900, 1, '$']],
        'O DRE do sistema mostra quanto entrou e quanto saiu no mês, categoria por categoria.', 'margem-e-markup/', 'Entenda margem e markup'],
    ['inadimplencia', 'Inadimplência', 'Quanto dinheiro fica parado em mensalidade atrasada?', 'Conte quem atrasa num mês comum e quantos meses costuma levar para acertar.',
        [['alunos', 'Alunos pagantes', 120, 5, 3000, 1, 'alunos'], ['mensalidade', 'Mensalidade média', 420, 30, 6000, 10, '$'], ['atraso', 'Alunos que atrasam', 9, 0, 60, 1, '%'], ['meses', 'Meses até acertar', 2, 1, 12, 1, 'meses']],
        'O módulo Escola lista os atrasados e escreve a mensagem de cobrança com o Pix.', 'mensalidade-atrasada/', 'O que a lei permite na cobrança'],
    ['meta', 'Meta', 'Quanto guardar por mês para chegar lá?', 'Sem contar rendimento: se o dinheiro render, você chega antes.',
        [['valor', 'Quanto custa', 8000, 200, 200000, 100, '$'], ['tenho', 'Já tenho', 1500, 0, 200000, 100, '$'], ['meses', 'Em quantos meses', 10, 1, 120, 1, 'meses']],
        'O módulo Metas e orçamento avisa quando o ritmo ficou para trás.', 'separar-casa-e-negocio/', 'Separar casa e negócio']];

const numero = (v, tipo) => tipo === '$' ? v.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) : v.toLocaleString('pt-BR');
const campo = (c, [id, nome, v, min, max, passo, tipo]) => `<div class="campo-n"><label for="${c}-${id}">${nome}</label><span class="com-unidade"><input id="${c}-${id}" name="${id}" inputmode="decimal" autocomplete="off" value="${numero(v, tipo)}" data-tipo="${tipo}"><span>${tipo === '$' ? 'R$' : tipo}</span></span><input type="range" min="${min}" max="${max}" step="${passo}" value="${v}" tabindex="-1" aria-hidden="true"></div>`;

export default {
    rota: 'calculadoras/', titulo: 'Calculadoras para o seu negócio', js: ['calculadoras'], fim: 'Agora faça essa conta com os seus números de verdade.',
    descricao: 'Sete contas abertas e sem cadastro: preço de venda, lucro da feira, taxa do cartão, hora de trabalho, ponto de equilíbrio, inadimplência e meta.',
    corpo: `<section class="simples curta"><h1>Faça a conta aqui mesmo.</h1><p>Mexa nos números e veja o resultado mudar. Nada do que você digitar sai do seu aparelho.</p></section>
<section class="calculos"><div class="escolhe escuro" data-calculos role="group" aria-label="Calculadora">${C.map(([id, nome], i) => `<button type="button" data-ramo="${id}" aria-pressed="${!i}">${nome}</button>`).join('')}</div>
${C.map(([id, , titulo, texto, campos, sistema, guia, guiaNome]) => `<article class="conta" id="${id}" data-conta="${id}"><div class="conta-pede"><h2>${titulo}</h2><p>${texto}</p>${campos.map(c => campo(id, c)).join('')}</div>
  <div class="conta-da"><div data-resposta aria-live="polite"></div><p class="miudo">${sistema} <a href="~/guias/${guia}">${guiaNome}</a>.</p></div></article>`).join('\n')}</section>`
};
