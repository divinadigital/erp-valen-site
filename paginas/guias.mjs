// Guias: textos curtos, com conta feita e exemplo. Para criar outro, acrescente um item em TEXTOS.
import { botao, TESTAR } from '../moldura.mjs';

const tabela = (cab, linhas) => `<table><thead><tr>${cab.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${linhas.map(l => `<tr>${l.map(c => `<td${/^-?R\$ ?[\d.,]+$/.test(c) ? ' class="n"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const DATA = '2026-12-24';

const TEXTOS = [
    {
        rota: 'margem-e-markup/', titulo: 'Margem e markup: por que somar 30% não dá 30% de lucro',
        descricao: 'A diferença entre somar uma porcentagem ao custo e calcular a margem sobre o preço, com tabela e a conta do desconto.',
        conta: ['preco-de-venda', 'Calcular o meu preço de venda'],
        corpo: `<p>Um queijo custa R$ 20,00. Você soma 30% e vende por R$ 26,00. O lucro é de R$ 6,00, só que R$ 6,00 são 23% de R$ 26,00. A porcentagem que você somou ao custo se chama markup. A que sobra do preço se chama margem, e é ela que paga as contas.</p>
<h2>A tabela para guardar perto do caixa</h2>
${tabela(['Você soma ao custo', 'Sobra do preço', 'Um produto de R$ 20,00 sai por'], [['20%', '16,7%', 'R$ 24,00'], ['30%', '23,1%', 'R$ 26,00'], ['50%', '33,3%', 'R$ 30,00'], ['100%', '50%', 'R$ 40,00'], ['150%', '60%', 'R$ 50,00']])}
<h2>Como achar o preço a partir da margem</h2>
<p>Junte tudo o que sai do preço: taxa do cartão, imposto, a parte do aluguel e da luz e o lucro que você quer. Digamos 4%, 6%, 15% e 20%. Dá 45%. Sobram 55% do preço para pagar o produto. Então o preço é R$ 20,00 dividido por 0,55, ou R$ 36,36.</p>
<p>Se você somasse 45% ao custo, venderia por R$ 29,00. Faltariam mais de R$ 7,00 em cada peça.</p>
<h2>O desconto custa mais do que parece</h2>
<p>No mesmo exemplo, um desconto de 10% baixa o preço para R$ 32,73. O produto continua custando R$ 20,00. O lucro cai de R$ 7,27 para R$ 4,55: mais de um terço foi embora num desconto que parecia pequeno.</p>
<p>Antes de dar desconto, veja a quantidade que precisaria vender a mais para empatar. Nesse caso, seriam 16 peças no lugar de 10.</p>
<h2>Refaça a conta quando o custo muda</h2>
<p>Custo de mercadoria sobe sem avisar. Se você revisa o preço uma vez por ano, trabalha meses com uma margem que já não existe. Uma vez por mês, pegue os dez produtos que mais vendem e refaça a divisão.</p>`
    },
    {
        rota: 'sair-do-caderno-de-fiado/', titulo: 'Como sair do caderno de fiado sem perder freguês',
        descricao: 'Um roteiro para passar o fiado do caderno para o celular em uma tarde, combinar datas e cobrar com educação.',
        conta: ['lucro-da-feira', 'Calcular o lucro da minha feira'],
        corpo: `<p>O caderno funciona até a página molhar, a conta ser somada errado ou a freguesa perguntar quanto deve no meio da fila. A troca cabe numa tarde se você passar só o que importa.</p>
<h2>Leve o saldo e deixe o histórico</h2>
<p>Para cada freguês, anote nome, telefone e quanto ele deve hoje. As compras antigas ficam no caderno, guardado na gaveta para quem quiser conferir. Vinte fregueses levam menos de uma hora.</p>
<h2>Combine data e limite</h2>
<p>Fiado sem data vira presente. Pergunte quando fica bom acertar: no sábado que vem, no dia do pagamento. Defina também até quanto cada um pode levar. Quem compra há dez anos pode ter um limite maior do que quem apareceu ontem.</p>
<h2>Anote na hora, na frente da pessoa</h2>
<p>O fiado registrado depois é o que dá discussão. Lance com o freguês ainda no balcão e diga o total em voz alta. Se ele pagar uma parte, registre a parte. O saldo se acerta sozinho.</p>
<h2>Cobre cedo e em particular</h2>
<p>Um lembrete no dia combinado incomoda menos do que uma cobrança dois meses depois. Uma mensagem simples resolve quase tudo:</p>
<p class="destaque">Oi, Dona Lúcia! Passando para lembrar do fiado de sábado, R$ 58,00, combinado para hoje. Se preferir, mando o Pix por aqui.</p>
<p>Lista de devedor na parede, nem pensar. O Código de Defesa do Consumidor, no artigo 42, proíbe expor ou constranger quem deve.</p>
<h2>Olhe o total uma vez por semana</h2>
<p>Some tudo o que está na rua e compare com o que você compra de mercadoria. Se o fiado passa do valor de uma compra inteira, você está financiando o bairro com o dinheiro do fornecedor.</p>
<p>No ERP Valen, o fiado entra direto da venda, cada freguês tem a sua página, e a mensagem do WhatsApp sai com o valor já escrito.</p>`
    },
    {
        rota: 'caixa-e-competencia/', titulo: 'Caixa e competência: os dois jeitos de olhar o mesmo mês',
        descricao: 'O mesmo dezembro pode dar lucro num relatório e prejuízo no outro. Entenda a diferença com três contas e saiba quando usar cada um.',
        conta: ['ponto-de-equilibrio', 'Calcular o meu ponto de equilíbrio'],
        corpo: `<p>Você fecha dezembro com R$ 1.000,00 de lucro no relatório e a conta do banco negativa. Os dois números podem estar certos. Eles respondem a perguntas diferentes.</p>
<h2>A mesma história, contada duas vezes</h2>
<p>Em dezembro você fez um serviço de R$ 3.000,00, que o cliente pagou em janeiro. Comprou R$ 800,00 de material e pagou na hora. O aluguel de dezembro, de R$ 1.200,00, venceu e foi pago no dia 5 de janeiro.</p>
${tabela(['Regime', 'Dezembro', 'Janeiro', 'Soma'], [['Competência', 'R$ 1.000,00', 'R$ 0,00', 'R$ 1.000,00'], ['Caixa', '-R$ 800,00', 'R$ 1.800,00', 'R$ 1.000,00']])}
<p>A competência põe cada valor no mês em que ele aconteceu. O caixa põe no mês em que o dinheiro se mexeu. No fim, a soma é a mesma.</p>
<h2>Quando olhar o caixa</h2>
<p>Para saber se dá para pagar a folha na sexta, comprar à vista ou tirar dinheiro para você. Conta atrasada e cartão parcelado moram aqui.</p>
<h2>Quando olhar a competência</h2>
<p>Para saber se o negócio dá lucro. Se dezembro vendeu bem e recebeu mal, o problema é de cobrança. Se vendeu mal e recebeu bem, porque caíram parcelas antigas, o problema aparece em fevereiro. Só a competência avisa antes.</p>
<h2>O erro mais comum</h2>
<p>Misturar os dois na mesma planilha: vendas pela data da nota e despesas pela data do pagamento. O resultado não quer dizer nada. Escolha um regime por relatório e escreva qual é no título.</p>
<p>No ERP Valen, o Dashboard e o Painel têm um botão que troca entre caixa e competência. No DRE, você escolhe a data que vale.</p>`
    },
    {
        rota: 'mensalidade-atrasada/', titulo: 'Mensalidade atrasada: quanto cobrar e o que a escola não pode fazer',
        descricao: 'Multa, juros por dia, um calendário de contato com a família e o que a Lei 9.870/1999 proíbe em caso de inadimplência.',
        conta: ['inadimplencia', 'Calcular quanto está parado na minha escola'],
        corpo: `<p>A mensalidade de R$ 420,00 venceu há 20 dias. Quanto a família paga hoje? E o que a escola pode fazer até lá? A resposta tem uma parte de conta e uma parte de lei.</p>
<h2>A conta do atraso</h2>
<p>O costume nos contratos é multa de 2%, cobrada uma vez, e juros de 1% ao mês, contados por dia. Os dois precisam estar escritos no contrato que a família assinou. Multa acima de 2% é tratada como abusiva pelos Procons, com base no artigo 52 do Código de Defesa do Consumidor.</p>
${tabela(['Dias de atraso', 'Multa', 'Juros', 'Total'], [['1', 'R$ 8,40', 'R$ 0,14', 'R$ 428,54'], ['10', 'R$ 8,40', 'R$ 1,40', 'R$ 429,80'], ['20', 'R$ 8,40', 'R$ 2,80', 'R$ 431,20'], ['30', 'R$ 8,40', 'R$ 4,20', 'R$ 432,60'], ['60', 'R$ 8,40', 'R$ 8,40', 'R$ 436,80']])}
<h2>O que a escola não pode fazer</h2>
<p>A Lei 9.870/1999, no artigo 6º, proíbe suspender provas, reter documentos ou aplicar qualquer outra punição pedagógica ao aluno por falta de pagamento. O histórico e a transferência saem de qualquer jeito, a qualquer tempo.</p>
<p>Desligar o aluno por inadimplência só no fim do ano letivo. No ensino superior com regime semestral, no fim do semestre.</p>
<h2>O que a escola pode fazer</h2>
<p>Cobrar, propor acordo e, pelo artigo 5º da mesma lei, recusar a renovação da matrícula de quem está inadimplente. Por isso a conversa de novembro vale mais do que a de fevereiro.</p>
<h2>Um calendário que evita susto</h2>
${tabela(['Quando', 'O que fazer'], [['3 dias antes', 'Lembrete com o valor e o Pix'], ['No dia seguinte ao vencimento', 'Aviso curto: pode ter sido esquecimento'], ['15 dias', 'Ligação da secretaria, com o valor atualizado'], ['30 dias', 'Proposta de acordo por escrito'], ['Antes da rematrícula', 'Conversa com quem ainda tem parcela aberta']])}
<p>Fale sempre com o responsável, nunca com a criança.</p>
<p>No ERP Valen, a multa e os juros do seu contrato ficam nos ajustes da escola, e a lista de atrasados já mostra o valor de hoje. O botão Cobrar escreve a mensagem.</p>
<p class="miudo">Este guia explica a regra geral e não substitui a orientação de um advogado. Leia a <a href="https://www.planalto.gov.br/ccivil_03/leis/l9870.htm" rel="noopener">Lei 9.870/1999 no site do Planalto</a>.</p>`
    },
    {
        rota: 'separar-casa-e-negocio/', titulo: 'Como separar o dinheiro da casa e o do negócio',
        descricao: 'Um salário para você, duas contas, uma data para transferir e o que fazer com a conta de internet que serve aos dois.',
        conta: ['hora-de-trabalho', 'Calcular quanto cobrar por hora'],
        corpo: `<p>O mercado foi pago com o cartão da oficina. O pneu do carro, com o dinheiro das aulas. No fim do mês ninguém sabe se o negócio dá lucro ou se a casa está gastando demais. Quatro acertos resolvem quase tudo.</p>
<h2>1. Dê um salário para você</h2>
<p>Escolha um valor fixo que o negócio consegue pagar num mês fraco. Esse é o seu pró-labore. O que sobrar além dele fica no negócio até você decidir, com calma, se é lucro para retirar ou reserva para o mês ruim.</p>
<h2>2. Use duas contas</h2>
<p>Uma recebe dos clientes e paga fornecedor, aluguel e imposto. A outra recebe o seu salário e paga a casa. Não precisa ser conta empresarial para começar: precisa ser outra conta.</p>
<h2>3. Transfira num dia só</h2>
<p>Dia 5, por exemplo. Quem tira cinquenta hoje e cem na quinta nunca sabe quanto tirou. Se faltar antes do dia 5, o número mostra que o salário está baixo ou que o gasto da casa subiu.</p>
<h2>4. Divida o que serve aos dois</h2>
<p>Internet, celular e carro costumam ser dos dois. Combine uma parte e mantenha.</p>
${tabela(['Conta', 'Valor', 'Negócio', 'Casa'], [['Internet', 'R$ 130,00', 'R$ 91,00', 'R$ 39,00'], ['Celular', 'R$ 60,00', 'R$ 42,00', 'R$ 18,00'], ['Combustível', 'R$ 450,00', 'R$ 315,00', 'R$ 135,00']])}
<p>No exemplo, 70% do uso é do negócio. A porcentagem exata importa menos do que usar a mesma todo mês.</p>
<h2>E o que já está misturado?</h2>
<p>Deixe o passado para trás. Comece no dia 1º do mês que vem, com os saldos daquele dia. Em dois meses você já consegue comparar.</p>
<p>No ERP Valen, cada lançamento diz a quem pertence. Você pode manter casa e negócio no mesmo sistema e ver um relatório de cada lado.</p>`
    },
    {
        rota: 'caderno-planilha-ou-sistema/', titulo: 'Caderno, planilha ou sistema: quando vale trocar',
        descricao: 'Os três funcionam. Veja em que ponto cada um começa a custar mais do que economiza, sem compromisso de assinar nada.',
        conta: null,
        corpo: `<p>Quem vende sistema costuma dizer que caderno é atraso. Não é. Tem negócio que vai bem no caderno há vinte anos. O que muda é o preço de errar.</p>
<h2>Fique no caderno se</h2>
<ul><li>você faz tudo sozinho e lembra de quase todo cliente;</li><li>recebe na hora, sem parcela e sem fiado grande;</li><li>não emite nota e não precisa mostrar número para ninguém.</li></ul>
<h2>Fique na planilha se</h2>
<ul><li>você gosta de mexer nela e atualiza toda semana;</li><li>uma pessoa só edita o arquivo;</li><li>as contas do mês cabem numa tela.</li></ul>
<h2>Os sinais de que está na hora</h2>
${tabela(['O que acontece', 'Quanto custa'], [['Você cobra o mesmo cliente duas vezes, ou esquece de cobrar', 'O valor da conta, mais a confiança'], ['Duas pessoas editam o arquivo e uma apaga o que a outra fez', 'Uma tarde de conferência'], ['O extrato não bate, e ninguém acha a diferença', 'Horas todo mês'], ['O contador pede tudo de novo em março', 'Uma semana de papel'], ['Você não sabe dizer quanto sobrou no mês passado', 'Decisão tomada no escuro']])}
<p>Se dois desses já aconteceram neste ano, faça a conta: quantas horas por mês vão embora e quanto vale a sua hora. Compare com o preço de um sistema.</p>
<h2>Antes de escolher um sistema, qualquer um</h2>
<ul><li>Teste com os seus dados de um mês real. Dado de exemplo sempre funciona.</li><li>Veja se dá para tirar tudo de lá em planilha. Se não dá para sair, pense duas vezes antes de entrar.</li><li>Confira o preço com tudo o que você vai usar, porque o plano da vitrine quase nunca é o seu.</li><li>Peça para quem vai lançar no dia a dia testar também.</li></ul>
<p>Isso vale para o ERP Valen. O preço de cada módulo está na página de <a href="~/precos/">preços</a>, e o teste é de 14 dias.</p>`
    }];

const pagina = t => ({
    rota: 'guias/' + t.rota, titulo: t.titulo, descricao: t.descricao,
    estruturado: [{ '@context': 'https://schema.org', '@type': 'Article', headline: t.titulo, description: t.descricao, inLanguage: 'pt-BR', datePublished: DATA, author: { '@type': 'Organization', name: 'ERP Valen' } }],
    corpo: `<article class="prosa"><a class="voltar" href="~/guias/">Todos os guias</a><h1>${t.titulo}</h1>${t.corpo}
<p class="acoes">${t.conta ? botao('~/calculadoras/#' + t.conta[0], t.conta[1]) + botao('~/assinar/', TESTAR, 'vazado') : botao('~/precos/', 'Ver o preço do meu plano') + botao('~/assinar/', TESTAR, 'vazado')}</p></article>
<section class="mais-guias"><h2>Continue por aqui</h2><div class="estante">${TEXTOS.filter(x => x !== t).slice(0, 4).map(x => `<a href="~/guias/${x.rota}"><h3>${x.titulo}</h3><p>${x.descricao}</p></a>`).join('')}</div></section>`
});

export default [
    {
        rota: 'guias/', titulo: 'Guias de dinheiro para quem trabalha por conta', descricao: 'Textos curtos com a conta feita: margem e markup, fiado, caixa e competência, mensalidade atrasada, casa e negócio separados.',
        corpo: `<section class="simples"><h1>Guias curtos, com a conta feita.</h1><p>Para ler no balcão, entre um cliente e outro. Servem para qualquer sistema, e para quem ainda usa caderno.</p></section>
<section><div class="estante">${TEXTOS.map(t => `<a href="~/guias/${t.rota}"><h2>${t.titulo}</h2><p>${t.descricao}</p></a>`).join('')}</div></section>`
    },
    ...TEXTOS.map(pagina)];
