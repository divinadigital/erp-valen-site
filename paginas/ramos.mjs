// As quatro páginas por ramo: um objeto do dia a dia que responde ao toque, a rotina em cena, o plano somado e as dúvidas.
import { botao, TESTAR, RAMOS, perguntas, din } from '../moldura.mjs';
import { cena, plano } from '../arte.mjs';

const ramo = id => RAMOS.find(r => r.id === id);
const abertura = (id, titulo, texto, miudo, objeto) => `<section class="abertura cor-${id}">
  <div><h1>${titulo}</h1><p>${texto}</p><p class="acoes">${botao(`~/assinar/?ramo=${id}`, TESTAR)}${botao('#plano', 'Ver o plano e o preço', 'vazado')}</p>${miudo ? `<p class="miudo">${miudo}</p>` : ''}</div>
  <div class="abertura-objeto">${objeto}</div></section>`;
const pontos = (titulo, texto, lista) => `<section><div class="abre"><h2>${titulo}</h2>${texto ? `<p>${texto}</p>` : ''}</div><div class="pontos">${lista.map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></section>`;
const duvidas = (lista, links) => `<section class="duas"><div class="abre"><h2>Perguntas de quem é do ramo</h2><p>${links}</p></div>${perguntas(lista)}</section>`;
const faq = lista => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: lista.map(([p, r]) => ({ '@type': 'Question', name: p, acceptedAnswer: { '@type': 'Answer', text: r.replace(/<[^>]+>/g, '') } })) });

/* ------------------------------------------------------------ comércio e feira */
const caderno = `<div class="papel caderno vivo" data-fiado style="--furo:var(--ambar)"><span class="mao t">Fiado</span>
  ${[['Dona Lúcia', 58], ['Seu Nilo', 44], ['Tereza', 12.5], ['Rosa', 86]].map(([n, v]) => `<button type="button" class="mao l" aria-pressed="false" data-valor="${v}"><span>${n}</span><span>${v.toFixed(2).replace('.', ',')}</span></button>`).join('')}</div>
  <p class="legenda-objeto"><span>Falta receber</span>${din(200.5)}</p><p class="miudo">Toque em quem pagou.</p>`;
const fComercio = [
    ['Preciso de internet na feira?', 'Para abrir a feira no começo do dia, sim. Depois disso as vendas funcionam sem sinal: ficam guardadas no aparelho e sobem quando a conexão volta.'],
    ['O dinheiro do Pix passa pelo sistema?', 'Não. O QR usa a sua chave Pix, e o dinheiro vai do banco do freguês direto para o seu. Por isso a conferência é no aplicativo do seu banco.'],
    ['Precisa ligar a balança no celular?', 'Não. Você lê o peso na sua balança e digita. O sistema multiplica pelo preço do quilo.'],
    ['Consigo emitir cupom fiscal?', 'Sim, com o módulo Emissão de notas. Você precisa de CNPJ, certificado digital A1 e credenciamento na Secretaria da Fazenda do seu estado. O sistema tem um ambiente de teste para conferir tudo antes de valer.'],
    ['E se eu tiver mais de uma feira?', 'Cada ponto tem o seu custo de banca e o seu resultado. O relatório compara as feiras, e fica fácil ver qual delas vale o sábado.']];

/* ------------------------------------------------------------ serviços */
const recibo = `<div class="bloco-recibo" data-recibos>
  <div class="papel recibo vivo"><span class="l"><strong>Recibo</strong><span class="num" data-numero>Nº 0147</span></span><span class="campo">Recebi de <span class="mao">Padaria Trigo Bom</span></span><span class="campo">a quantia de <span class="mao">quatrocentos e oitenta reais</span></span><span class="campo">referente a <span class="mao" data-mes>manutenção de janeiro</span></span><span class="valor">R$ 480,00</span><span class="selo" aria-hidden="true">Recebido</span></div></div>
  <ol class="meses" aria-hidden="true">${['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'].map(m => `<li>${m}</li>`).join('')}</ol>
  <p class="acoes"><button type="button" class="botao" data-carimbar>Carimbar recebido</button></p>
  <p class="legenda-objeto"><span>Recebido no ano</span>${din(0)}</p>`;
const fServicos = [
    ['Preciso ter CNPJ para usar?', 'Para controlar o dinheiro, não. O CNPJ só entra se você quiser emitir nota pelo sistema, junto com o certificado digital A1.'],
    ['E o cliente que paga metade agora e metade depois?', 'Você registra a parte que entrou, e a conta continua aberta com o que falta. A mesma conta aceita quantos pagamentos forem precisos.'],
    ['Como funciona o contrato sem data para acabar?', 'Você cria uma recorrência: semanal, quinzenal, mensal, bimestral, trimestral, semestral ou anual. O sistema lança a próxima conta sozinho até você encerrar.'],
    ['Dá para separar o pessoal do profissional?', 'Dá. Cada lançamento tem o campo Pertence, que diz se é da casa ou do negócio, e os relatórios filtram por ele.'],
    ['Minha equipe entra com o mesmo login?', 'Cada pessoa tem o seu usuário e a sua senha. Nos projetos, cada uma registra as próprias horas.']];

/* ------------------------------------------------------------ escolas */
const diario = `<div class="papel diario vivo" data-chamada><span class="l"><strong>8º ano B</strong><span>quinta-feira</span></span>
  ${[['Ana Clara', 0], ['Bia Duarte', 3], ['Caio Reis', 9], ['Davi Lima', 1], ['Elisa Prado', 5]].map(([n, f]) => `<button type="button" class="l linha-c" aria-pressed="false" data-faltas="${f}"><span>${n}</span><span class="freq"></span><i class="P">P</i></button>`).join('')}</div>
  <p class="legenda-objeto"><span data-resumo>5 presentes, 0 faltas</span></p><p class="miudo">Toque em quem faltou. A frequência é a do ano, com 40 aulas dadas.</p>`;
const NIVEIS = [['Creche', 'Diário do dia: alimentação, sono, humor, trocas e com quem a criança saiu. Sem nota.'], ['Pré-escola', 'Relatório de desenvolvimento por criança, nos campos de experiência da BNCC.'], ['Fundamental', 'Chamada do dia nos anos iniciais e por matéria nos anos finais, com notas e boletim.'], ['Ensino médio', 'Matérias, bimestres, recuperação e a média que a escola definir.'], ['Técnico', 'Turmas por módulo, com as matérias que você cadastrar.'], ['Superior', 'Do 1º ao 10º período, com disciplina, frequência e média.'], ['Curso livre', 'Dança, esporte, idioma, música: turma, chamada e mensalidade, com nota só se quiser.']];
const fEscolas = [
    ['Dá para lançar bolsa e desconto?', 'Sim. O desconto entra na matrícula, em porcentagem, e as mensalidades do ano já saem com ele.'],
    ['O que acontece na virada do ano?', 'A rematrícula é por turma: você escolhe quem segue, para qual série, e o sistema cria as novas matrículas e as parcelas do ano.'],
    ['Como a família recebe a cobrança?', 'O botão Cobrar monta a mensagem com o nome do aluno, o valor de hoje com multa e juros e o Pix copia e cola. O WhatsApp abre com tudo escrito, e quem aperta enviar é você.'],
    ['Os pais têm acesso ao sistema?', 'Hoje, não. Quem usa é a equipe da escola. O boletim, as declarações e o recado do diário você imprime, salva em PDF ou manda pelo WhatsApp.'],
    ['E escola de patinação?', `Tem um módulo só dela, com turmas por local, fechamento mensal e aluguel de patins. Ele aparece na lista de <a href="~/modulos/#patinacao">módulos</a>.`]];

/* ------------------------------------------------------------ casa */
const mes = `<div class="folha-casa" data-mes-casa><p class="caixa-topo"><strong>Dezembro</strong><span>Salário de R$ 5.200,00 no dia 5</span></p>
  <svg viewBox="0 0 480 220" role="img" aria-label="Saldo dia a dia"><line class="zero" x1="0" x2="480" y1="150" y2="150"/><path class="area"/><path class="linha-saldo"/><circle class="fim-ponto" r="7"/></svg>
  <label class="campo-n"><span>Mercado por semana</span><output>R$ 320</output><input type="range" min="120" max="700" step="10" value="320" aria-label="Mercado por semana, em reais"></label>
  <p class="sobrou"><span data-frase>Sobra no dia 31</span>${din(839.87)}</p></div>`;
const fCasa = [
    ['O sistema entra na minha conta do banco?', 'Não. Você baixa o extrato no aplicativo do banco e importa o arquivo. A senha do banco nunca é pedida.'],
    ['Mais de uma pessoa da casa pode usar?', 'Pode. Cada uma entra com o próprio usuário e a própria senha, e vocês veem as mesmas contas.'],
    ['Tenho um negócio pequeno misturado com a casa. E aí?', 'Marque em cada lançamento a quem ele pertence. A geladeira do salão fica no salão, o mercado fica na casa, e cada relatório mostra só o seu lado.'],
    ['Preciso digitar cada item do mercado?', 'Só se quiser. Dá para fotografar o cupom e conferir o que o sistema leu antes de gravar.'],
    ['Serve no computador e no celular?', 'Sim. O endereço é o mesmo e a tela se ajusta.']];

export default ({ planos }) => [
    {
        rota: ramo('comercio').rota, titulo: 'Sistema para feira, mercado e loja', js: ['ramo'], estruturado: [faq(fComercio)], fim: 'Chegue em casa com a feira fechada.',
        descricao: 'Venda no celular mesmo sem internet, com peso, Pix e fiado. No fim do dia, o lucro da feira já descontado da mercadoria, da banca e da maquininha.',
        corpo: abertura('comercio', 'Saiba o lucro da feira antes de desmontar a barraca.', 'Pese, cobre no Pix, anote o fiado. No fim do dia, veja o que ficou depois da mercadoria, da banca e da maquininha.', 'Funciona no celular que você já usa.', caderno)
            + cena('Uma manhã de feira, da primeira venda ao lucro', 'As telas são do sistema, com dados de exemplo.', [
                ['vender', 'Toque no produto', 'Peixe, queijo, verdura: cada um num botão grande, separado por tipo. Se o sinal cair, a venda fica no aparelho e sobe depois.', 'Tela de venda com os produtos da banca'],
                ['peso', 'Digite o peso', '1,250 kg de filé de tilápia a R$ 42,90 o quilo dá R$ 53,63. A conta aparece enquanto você digita.', 'Teclado de peso com o valor calculado'],
                ['pix', 'Mostre o Pix', 'O QR já sai com o valor da venda. O freguês aponta a câmera, e você confere no aplicativo do banco antes de entregar.', 'QR code do Pix com o valor da venda'],
                ['fiado', 'Anote o fiado', 'Cada freguês tem a sua conta, com a data combinada. Pagou uma parte? O sistema abate e mostra quanto falta.', 'Caderneta de fiado com quatro fregueses'],
                ['feira-lucro', 'Feche o dia', 'Na Feira da Vila entraram R$ 1.123,04. Tirando mercadoria, perdas, banca e maquininha, ficaram R$ 395,50.', 'Resultado do dia de feira, com o lucro'],
                ['feira-resultado', 'No fim do mês, compare', 'Cada coluna é uma feira. As sete de dezembro venderam R$ 7.817,43 e deixaram R$ 2.751,34. Embaixo, para onde foi a diferença.', 'Gráfico com as vendas e o lucro de cada feira do mês']])
            + pontos('Loja, mercado e hortifrúti', 'O que muda para quem tem ponto fixo e nota para emitir.', [
                ['Cupom fiscal da venda', 'Da venda da feira você abre a NFC-e já preenchida. A NF-e de mercadoria também sai daqui, com carta de correção e cancelamento.'],
                ['A nota do fornecedor, sem digitar', 'Toque em Buscar na SEFAZ e veja o que emitiram contra o seu CNPJ. Você confere e a nota vira conta a pagar.'],
                ['O preço certo por quilo', 'O custo da compra entra no resultado do dia. Se a tilápia subiu e o preço ficou, o lucro mostra.'],
                ['Perda também é número', 'O que estragou fica registrado, com o valor, e a sobra boa entra na próxima feira. No fim do mês você sabe quanto custou comprar demais.']])
            + plano(planos, 'comercio', 'O plano da barraca e da loja', 'Tire ou ponha módulos: o preço acompanha.')
            + duvidas(fComercio, 'Quer fazer a conta antes? A <a href="~/calculadoras/#lucro-da-feira">calculadora do lucro da feira</a> é aberta, e o guia mostra <a href="~/guias/sair-do-caderno-de-fiado/">como sair do caderno de fiado</a>.')
    },
    {
        rota: ramo('servicos').rota, titulo: 'Sistema para prestadores de serviço e autônomos', js: ['ramo'], estruturado: [faq(fServicos)], fim: 'Comece o mês com as cobranças prontas.',
        descricao: 'O contrato vira parcelas a receber, o cliente fixo é lançado todo mês e a NFS-e sai do mesmo lugar. Para oficinas, salões, técnicos, consultores e agências.',
        corpo: abertura('servicos', 'Cliente fixo cobrado todo mês, sem depender da sua memória.', 'O contrato vira parcelas, as parcelas viram contas a receber, e o que atrasou fica separado na sua frente.', '', recibo)
            + cena('Do contrato assinado ao dinheiro na conta', 'As telas são do sistema, com dados de exemplo.', [
                ['contratos', 'Cadastre o contrato', 'Valor, número de parcelas e dia do vencimento. As doze contas a receber aparecem na mesma hora, com o arquivo do contrato anexado.', 'Lista de contratos ativos com o total a receber'],
                ['recorrencias', 'Deixe o fixo no automático', 'Suporte mensal, aluguel da sala, assinatura: a regra lança a conta em cada vencimento, até você encerrar.', 'Recorrências que geram contas a receber'],
                ['receber', 'Veja quem falta pagar', 'O que vence, o que atrasou e o que já entrou, cada um com a sua soma. Toque em Vencidas e a lista mostra só quem atrasou.', 'Contas a receber separadas por situação'],
                ['nfse', 'Emita a nota do serviço', 'NFS-e no padrão nacional, com o seu certificado digital. Dá para testar tudo antes de emitir a primeira que vale.', 'Formulário de emissão de NFS-e'],
                ['projeto', 'Acompanhe a entrega', 'Tarefas, cronograma e as horas de cada pessoa ficam em um só lugar, com o orçamento do projeto.', 'Cronograma de um projeto com as tarefas do mês']])
            + pontos('Um jeito para cada rotina', '', [
                ['Oficina e assistência técnica', 'Entrada no dia e o resto em parcelas, cada uma com o seu vencimento.'],
                ['Salão e estética', 'Um atalho para cada serviço que se repete. Toque em Escova, mude o valor se precisar e grave.'],
                ['Agência e consultoria', 'Um contrato por cliente, um projeto com prazo e as horas gastas em cada tarefa.'],
                ['Quem atende na rua', 'Registre o recebimento no celular antes de sair da casa do cliente.']])
            + plano(planos, 'servicos', 'O plano de quem vende serviço', 'Trabalha sem projeto ou sem nota? Desligue o módulo e pague menos.')
            + duvidas(fServicos, 'Não sabe quanto cobrar? A <a href="~/calculadoras/#hora-de-trabalho">calculadora da hora de trabalho</a> parte da renda que você quer. E o guia explica <a href="~/guias/margem-e-markup/">margem e markup</a> com números.')
    },
    {
        rota: ramo('escolas').rota, titulo: 'Sistema para escolas e cursos', js: ['ramo'], estruturado: [faq(fEscolas)], fim: 'Comece o ano letivo com a secretaria em dia.',
        descricao: 'Matrícula, mensalidade, chamada, notas e boletim da creche ao ensino superior, com cobrança pelo WhatsApp e Pix. Também para cursos livres.',
        corpo: abertura('escolas', 'Quem pagou, quem faltou e quem passou de ano, na mesma ficha.', 'Matrícula, mensalidade, chamada, notas e boletim, da creche ao ensino superior. A secretaria lança uma vez, e o financeiro já enxerga.', '', diario)
            + cena('A semana da secretaria', 'As telas são do sistema, com alunos de exemplo.', [
                ['escola-chamada', 'Faça a chamada', 'A turma abre com todo mundo presente. O professor toca só em quem faltou, e a porcentagem de presença se atualiza.', 'Chamada de uma turma do 3º ano'],
                ['escola-notas', 'Lance as notas', 'Prova, trabalho, participação: cada avaliação com o seu peso. A média do bimestre e a do ano ficam ao lado da nota.', 'Notas de português do 3º bimestre'],
                ['escola-mensalidades', 'Cobre quem atrasou', 'O valor de hoje já vem com multa e juros. O botão Cobrar escreve a mensagem do WhatsApp com o Pix copia e cola.', 'Mensalidades em atraso com o botão Cobrar'],
                ['escola-diario', 'Conte o dia da creche', 'Comeu, dormiu, chorou, trocou. No fim da tarde, um botão abre o WhatsApp da família com o resumo. A alergia fica sempre à vista da equipe.', 'Diário da creche com alimentação e sono'],
                ['escola-boletim', 'Entregue o boletim', 'Um por aluno ou a turma inteira, para imprimir ou salvar em PDF. As declarações de matrícula e frequência saem do mesmo lugar.', 'Boletim de um aluno com as médias por matéria']])
            + `<section class="folha"><div class="abre"><h2>Do berçário à faculdade</h2><p>Cada nível abre com as séries e o jeito de avaliar que ele pede. Da educação infantil ao médio, já vem com os campos ou as matérias. Você ajusta o que for diferente na sua escola.</p></div><dl class="niveis">${NIVEIS.map(([n, d]) => `<div><dt>${n}</dt><dd>${d}</dd></div>`).join('')}</dl></section>`
            + plano(planos, 'escolas', 'O plano da escola', 'O preço é por módulo, e a soma está à vista.')
            + duvidas(fEscolas, 'Quanto fica parado todo mês em mensalidade atrasada? <a href="~/calculadoras/#inadimplencia">Calcule aqui</a>. E veja no guia o que a lei permite em <a href="~/guias/mensalidade-atrasada/">multa, juros e cobrança</a>.')
    },
    {
        rota: ramo('casa').rota, titulo: 'Controle das contas da casa e da família', js: ['ramo'], estruturado: [faq(fCasa)], fim: 'Descubra hoje como dezembro termina.',
        descricao: 'Contas da casa, parcelas do cartão, compras do mercado, orçamento e metas numa projeção só, para ver o fim do mês com antecedência.',
        corpo: abertura('casa', 'Veja o fim do mês antes que ele chegue.', 'As contas da casa, as parcelas do cartão e a compra do mercado numa projeção só. Dá tempo de mexer no dia 10.', 'Arraste o gasto do mercado e veja o dia 31.', mes)
            + cena('Para onde vai o salário', 'As telas são do sistema, com uma família de exemplo.', [
                ['casa-painel', 'Abra e veja o mês', 'O que falta pagar, o que falta entrar e o resultado até agora, na primeira tela. Logo abaixo, o ano mês a mês.', 'Painel do mês com contas a pagar e a receber'],
                ['casa-cartoes', 'Some as faturas', 'Uma compra em dez vezes aparece nas dez faturas. Você sabe hoje quanto do mês que vem já está gasto.', 'Cartões de crédito com o total das faturas em aberto'],
                ['casa-mercado', 'Guarde a compra do mercado', 'O café subiu? O histórico mostra quanto e em qual mercado ele estava mais barato.', 'Compras de mercado mês a mês, por categoria'],
                ['casa-orcamento', 'Dê um limite a cada gasto', 'Aluguel, mercado, combustível: o que você planejou ao lado do que aconteceu.', 'Orçado e realizado do mês'],
                ['casa-projecao', 'Ache o dia mais apertado', 'A linha mostra quanto fica na conta em cada dia dos próximos três meses. Nesta casa, o aperto é em 5 de janeiro, com R$ 4.034,25.', 'Projeção do saldo da casa, dia a dia'],
                ['casa-metas', 'Junte com data marcada', 'A viagem, a reforma, a reserva. O sistema divide o que falta pelos meses e diz quanto guardar.', 'Metas da família com o progresso']])
            + plano(planos, 'casa', 'O plano da casa', 'Comece por aqui. Se o bico virar negócio, é só ligar outro módulo.')
            + duvidas(fCasa, 'Quer juntar um valor até uma data? <a href="~/calculadoras/#meta">Veja quanto guardar por mês</a>. E o guia ajuda a <a href="~/guias/separar-casa-e-negocio/">separar o dinheiro da casa e o do negócio</a>.')
    }];
