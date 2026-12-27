// As páginas por ramo: um objeto do dia a dia que responde ao toque, a rotina em cena, o plano somado e as dúvidas.
import { botao, TESTAR, RAMOS, perguntas, din } from '../moldura.mjs';
import { cena, plano, comanda, jornal } from '../arte.mjs';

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

/* ------------------------------------------------------------ transporte: a oferta anda na estrada */
const FRETE = { de: 4600, ate: 7200, oferta: 5900, piso: 5268.1, custo: 5136.71, comissao: .12 }, naEstrada = v => ((v - FRETE.de) / (FRETE.ate - FRETE.de)).toFixed(4);
const estrada = `<div class="estrada" data-frete data-piso="${FRETE.piso}" data-custo="${FRETE.custo}" data-comissao="${FRETE.comissao}" style="--p:${naEstrada(FRETE.oferta)};--e:${naEstrada(5837.17)}">
  ${[['Piso da ANTT', 'R$ 5.268', 5268.1, 1], ['Paga a viagem', 'R$ 5.838', 5838, 0], ['Sobra 10%', 'R$ 6.586', 6586, 1]].map(([t, v, n, alta]) => `<span class="placa${alta ? ' alta' : ''}" style="--em:${naEstrada(n)}">${t}<b>${v}</b></span>`).join('')}
  <svg class="caminhao" viewBox="0 0 132 60" aria-hidden="true"><path fill="#FDFEFC" d="M4 3h84a3 3 0 0 1 3 3v36H1V6a3 3 0 0 1 3-3z"/><path fill="#B9F23F" d="M1 36h90v6H1z"/><text x="46" y="26" text-anchor="middle" data-oferta>R$ 5.900</text><path fill="#B9F23F" stroke="#161814" stroke-width="1.6" stroke-linejoin="round" d="M95 13h17c2 0 3.400.8 4.300 2.300l11.700 15.200c.7.9 1 1.900 1 3V46H95z"/><path fill="#CFEFFB" stroke="#161814" stroke-width="1.6" stroke-linejoin="round" d="M103 18h9l9 12h-18z"/><path fill="#161814" d="M1 42h129v5H1z"/>${[15, 32, 74, 112].map(x => `<g class="roda" style="transform-origin:${x}px 49px"><circle cx="${x}" cy="49" r="8.500" fill="#161814"/><circle cx="${x}" cy="49" r="3.800" fill="#EEF1EA"/><path stroke="#161814" stroke-width="1.500" d="M${x - 3.8} 49h7.600"/></g>`).join('')}</svg>
  <div class="pista"><i class="trecho"></i></div>
  <input type="range" min="${FRETE.de}" max="${FRETE.ate}" step="50" value="${FRETE.oferta}" aria-label="Frete oferecido, em reais"></div>
  <p class="legenda-objeto"><span data-frase>Sobra</span>${din(55.29)}</p><p class="miudo"><span data-recado>De Londrina a Santos, com a volta vazia.</span> Arraste o caminhão para mudar a oferta.</p>`;
const fTransporte = [
    ['A tabela do piso da ANTT vem pronta?', 'Vem, e a tela mostra qual portaria está em uso e desde quando. O piso vale para carga completa e não inclui o pedágio.'],
    ['O motorista precisa de internet na estrada?', 'Só para ligar o celular dele na primeira vez. Depois ele lança sem sinal: tudo fica guardado no aparelho e sobe quando a conexão volta, sem duplicar.'],
    ['O motorista vê quanto eu ganho?', 'Não. Ele vê a viagem dele e o adiantamento. O frete, o lucro e as contas da empresa ficam com você.'],
    ['A Vinga emite CT-e, MDF-e e CIOT?', 'Hoje, não. Você emite esses documentos no emissor que já usa e cuida aqui do frete, dos gastos e da cobrança. Para entrega dentro da mesma cidade, a NFS-e sai pelo módulo Emissão de notas.'],
    ['Tenho só uma Fiorino. Serve?', 'Serve. Você cadastra o combinado com a empresa, por dia, por entrega, por km ou por rota, registra cada dia e fecha a cobrança no fim do período.']];

/* ------------------------------------------------------------ restaurante: a conta na mesa */
const cadeiras = (de, ligadas) => `<div class="cadeiras">${[0, 1, 2, 3].map(i => `<button type="button" class="cadeira" aria-pressed="${ligadas.includes(i)}" aria-label="Lugar ${de + i}"></button>`).join('')}</div>`;
const mesaConta = `<div class="mesa-conta" data-mesa-conta>${cadeiras(1, [1])}<div class="tampo">${comanda(`<button type="button" class="mao l" aria-pressed="true" data-servico><span>Serviço 10%</span><span>31,80</span></button>`, 'vivo')}</div>${cadeiras(5, [2])}</div>
  <p class="legenda-objeto"><span data-quantos>2 pessoas, cada uma paga</span>${din(174.9)}</p><p class="miudo">Toque nas cadeiras para dividir a conta, ou no serviço para tirar.</p>`;
const fRestaurante = [
    ['Preciso comprar equipamento?', 'A TV, o tablet e o celular que você já tem servem, desde que abram um site. O aparelho mostra um código de seis letras, você digita no sistema e escolhe o que ele vai ser: cardápio, cozinha ou garçom.'],
    ['Os pedidos do iFood já entram direto?', 'Hoje, não. O iFood testa e aprova cada sistema antes de liberar a conexão, e a Vinga ainda vai passar por isso. Até lá, você lança esses pedidos no Balcão, na aba Entrega.'],
    ['Só trabalho com entrega. Preciso das mesas?', 'Não. Desligue as mesas nos ajustes e as telas acompanham. Quem só atende no salão faz o contrário e desliga a entrega.'],
    ['A taxa de serviço entra no meu resultado?', 'Não. Ela pertence à equipe e aparece separada, com quanto cada garçom tem a receber. O cliente pode recusar, e a conta é refeita na hora.'],
    ['Consigo emitir a nota da mesa?', 'Sim, com o módulo Emissão de notas. A conta paga abre a NFC-e com os itens, os valores e a forma de pagamento. Você precisa de CNPJ, certificado digital A1 e credenciamento na Secretaria da Fazenda do seu estado.']];

/* ------------------------------------------------------------ contabilidade: a norma acende os clientes dela */
const CLIENTES = ['Doces da Neide', 'Autopeças Girassol', 'Téo Eletricista', 'Casa Jabuti', 'Clínica Vale', 'Estúdio Rute', 'Ferragens Boa Cunha', 'Imobiliária Araucária'];
const NORMAS = [['MEI: declaração anual ganha campo novo', [0, 2]], ['Folha: muda a data de envio ao eSocial', [0, 1, 3, 4, 6, 7]], ['Nota de serviço: regra nova de retenção', [2, 4, 5, 7]]];
const radar = `<div class="radar" data-radar>${jornal(NORMAS.map(([t, quem], i) => `<button type="button" aria-pressed="${!i}" data-atinge="${quem.join()}"><span>${t}</span></button>`), 'vivo')}
  <ul class="fichas">${CLIENTES.map((c, i) => `<li${NORMAS[0][1].includes(i) ? ' class="atinge"' : ''}>${c}</li>`).join('')}</ul></div>
  <p class="legenda-objeto"><span>Atinge</span><strong data-atingidos>2</strong><span>dos ${CLIENTES.length} clientes</span></p><p class="miudo">Toque numa norma. Normas e clientes são de exemplo.</p>`;
const fContabilidade = [
    ['Substitui o meu sistema contábil?', 'Não. Escrituração, balancete e folha continuam no sistema que você já usa. A Vinga cuida das normas, dos prazos, dos documentos e dos honorários. De quem também usa a Vinga, você baixa as notas em XML, os comprovantes e as planilhas do mês.'],
    ['Quais fontes ela lê?', 'O Diário Oficial da União, a Receita Federal, o eSocial, o Conselho Federal de Contabilidade e a Agência Brasil. Normas dos estados e das prefeituras ainda não entram.'],
    ['Quem decide se a norma vale para o cliente?', 'O contador. O sistema sugere pelo assunto, pelo regime e por quem tem empregados, mostra o link do texto oficial e deixa você marcar ou desmarcar cada cliente.'],
    ['Meu cliente precisa instalar alguma coisa?', 'Não. Ele abre um link no celular, que é só dele, e não cria senha. Se o link parar em mão errada, você troca na ficha e o antigo deixa de abrir na hora.'],
    ['Dá para trazer a carteira de uma planilha?', 'Dá. Cole a lista com nome, regime, honorário e WhatsApp, um cliente por linha. Só o nome é obrigatório.']];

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
    },
    {
        rota: ramo('transporte').rota, titulo: 'Sistema para frete, caminhão e entregas', js: ['ramo'], estruturado: [faq(fTransporte)], fim: 'Saiba o lucro antes de ligar o motor.',
        descricao: 'Compare a oferta com o piso da ANTT e com o seu custo, acompanhe a viagem pelo celular do motorista e veja quanto sobrou. Para carreta, truck, van e Fiorino.',
        corpo: abertura('transporte', 'Saiba se o frete compensa antes de dizer sim.', 'Compare a oferta com o piso da ANTT e com o que a viagem custa para você. Depois, acompanhe cada gasto até o lucro.', 'Para carreta, truck, van e Fiorino.', estrada)
            + cena('Uma carga, da oferta ao lucro', 'As telas são do sistema, com dados de exemplo.', [
                ['frete-conta', 'Confira a oferta', 'Valor, trajeto e veículo. Na hora aparecem o piso da ANTT, o que ofereceram e o seu custo, com o valor para empatar e para sobrar 10%.', 'Comparação do frete com o piso da ANTT e com o custo da viagem'],
                ['frete-motorista', 'Mande a viagem para o motorista', 'Ele entra com um código, sem criar senha, e vê só a viagem dele. O frete e o lucro não aparecem.', 'Celular do motorista com os botões da viagem'],
                ['frete-gasto', 'Cada parada já fica lançada', 'Foto do recibo, litros e km do painel. Sem sinal, o gasto fica guardado no aparelho e sobe depois.', 'Abastecimento lançado pelo motorista, com o consumo calculado'],
                ['frete-espera', 'Cobre a espera', 'Passou de 5 horas no cliente, a estadia conta desde a chegada. Aqui são 7 horas, 32 toneladas e R$ 2,50: R$ 560,00, com a mensagem de cobrança pronta.', 'Contador da espera no cliente com o valor da estadia'],
                ['frete-viagem', 'Feche e veja o que ficou', 'De um frete de R$ 4.800,00 saíram combustível, motorista, pedágio e o resto. Ficaram R$ 820,69, ou R$ 1,20 por km rodado.', 'Conta da viagem, do frete ao lucro'],
                ['frete-entregas', 'Entrega todo dia? Feche a quinzena', 'Por dia, por entrega, por km ou por rota. O motorista registra, e no fim do período o extrato e a cobrança saem prontos.', 'Fechamento da quinzena de uma Fiorino, dia a dia']])
            + pontos('Entre uma viagem e outra', '', [
                ['Quem ainda deve', 'Adiantamento, saldo, estadia e pedágio a devolver de cada empresa, com o atrasado na frente e em quantos dias ela costuma pagar.'],
                ['Acerto com o motorista', 'Comissão ou diária, menos o adiantamento, mais o que ele pagou com recibo. A viagem fechou, a conta está feita.'],
                ['Veículo parado também custa', 'Parcela, seguro e IPVA viram custo por dia. Você vê quanto saiu cada dia na oficina.'],
                ['Resumo para o contador', 'O que foi faturado, recebido e pago em cada mês do ano. Quem é MEI vê quanto falta para o limite.']])
            + plano(planos, 'transporte', 'O plano da estrada', 'Tire ou ponha módulos: o preço acompanha.')
            + duvidas(fTransporte, 'Quer saber quanto vale a sua hora? A <a href="~/calculadoras/#hora-de-trabalho">calculadora da hora de trabalho</a> é aberta. E se o dinheiro do frete paga também o mercado, veja <a href="~/guias/separar-casa-e-negocio/">como separar a casa do negócio</a>.')
    },
    {
        rota: ramo('restaurante').rota, titulo: 'Sistema para restaurante, bar e lanchonete', js: ['ramo'], estruturado: [faq(fRestaurante)], fim: 'Feche o caixa sem refazer a conta.',
        descricao: 'Mesas, garçom no celular, tela da cozinha, QR na mesa, link de entrega sem comissão e caixa no mesmo sistema. Veja o que sobra em cada prato.',
        corpo: abertura('restaurante', 'O pedido entra uma vez e vai até o caixa.', 'O garçom, o QR da mesa, o balcão e o seu link de entrega caem na mesma cozinha. Quando o caixa fecha, a venda já está no financeiro.', 'Para restaurante, lanchonete, pizzaria, bar, café e cozinha só de entrega.', mesaConta)
            + cena('Uma noite de casa cheia, da mesa ao resultado', 'As telas são do sistema, com dados de exemplo.', [
                ['mesa-mapa', 'Veja a casa inteira', 'A cor diz o que cada mesa precisa: ocupada, pronto para servir, pediu a conta ou está chamando. Toque nela para abrir, pedir ou cobrar.', 'Mapa das mesas do salão, com uma cor para cada situação'],
                ['mesa-garcom', 'Anote na mesa', 'O garçom lança no celular e a cozinha recebe na hora. Se a internet cair, o pedido fica no aparelho e sobe quando ela volta.', 'Celular do garçom com os pedidos da mesa'],
                ['mesa-cardapio', 'Ou deixe o cliente pedir', 'Ele aponta a câmera para o QR e vê o cardápio no idioma do celular dele, com a promoção que vale naquela hora.', 'Cardápio aberto pelo QR da mesa'],
                ['mesa-conta', 'Feche a conta', 'Dividida por quantos quiserem, com o serviço separado e o Pix no valor certo.', 'Conta da mesa com o serviço e a divisão'],
                ['mesa-entrega', 'Entregue pelo seu link', 'O cliente pede no seu endereço, sem comissão de aplicativo, e acompanha o pedido até a porta.', 'Acompanhamento do pedido que saiu para entrega'],
                ['mesa-resultado', 'Saiba o que sobrou', 'De R$ 145.266,49 vendidos em 30 dias, saíram ingredientes, taxas, entregadores e perdas. Ficaram R$ 93.334,10 para pagar aluguel, salários, luz e impostos.', 'Para onde foi o dinheiro da venda em 30 dias']])
            + pontos('No meio do serviço', '', [
                ['A TV troca a promoção sozinha', 'Almoço, happy hour, jantar: cada promoção tem dia e hora para entrar e sair, na tela e no preço.'],
                ['Mapa de calor das mesas', 'Quanto cada mesa rendeu, quantas vezes girou e quais ficam vazias, no almoço ou na noite.'],
                ['Cozinha e bar em telas separadas', 'Cada lugar vê só o que é dele, com o tempo de cada pedido correndo.'],
                ['Caixa que confere a gaveta', 'Você conta o dinheiro e o sistema mostra a diferença. A venda no cartão entra no dia em que a maquininha paga.']])
            + plano(planos, 'restaurante', 'O plano do restaurante', 'Tire ou ponha módulos: o preço acompanha.')
            + duvidas(fRestaurante, 'Quer acertar o preço do prato antes? A <a href="~/calculadoras/#preco-de-venda">calculadora do preço de venda</a> é aberta, e o guia explica <a href="~/guias/margem-e-markup/">margem e markup</a>.')
    },
    {
        rota: ramo('contabilidade').rota, titulo: 'Sistema para escritório de contabilidade', js: ['ramo'], estruturado: [faq(fContabilidade)], fim: 'Comece o mês com os prazos na tela.',
        descricao: 'Radar de normas com os clientes que cada uma atinge, prazos do mês, celular do cliente para mandar documento e pagar guia, e o que sobra em cada honorário.',
        corpo: abertura('contabilidade', 'Saiu uma norma hoje. Veja quais clientes ela atinge.', 'A Vinga lê o Diário Oficial e mais quatro fontes, separa o que mexe com a sua rotina e monta os prazos de cada cliente.', 'Trabalha ao lado do sistema contábil que o escritório já usa.', radar)
            + cena('Do Diário Oficial ao celular do cliente', 'As telas são do sistema, com dados de exemplo. As normas são de dezembro de 2026.', [
                ['contab-radar', 'Leia só o que interessa', 'Em seis dias saíram 2.548 atos no Diário Oficial. Ficaram 16 na sua frente, cada um com o número de clientes que atinge.', 'Radar de normas com o número de clientes atingidos'],
                ['contab-norma', 'Confira quem ela atinge', 'O sistema sugere, você decide: desmarque quem não entra, crie uma tarefa para cada cliente e mande o aviso.', 'Lista dos clientes atingidos por uma norma'],
                ['contab-celular', 'Peça o documento pelo celular', 'O cliente abre o link, lê o aviso, tira a foto e copia o Pix da guia. Não instala nada nem cria senha.', 'Celular do cliente com o aviso e os documentos pedidos'],
                ['contab-prazos', 'Acompanhe as entregas do mês', 'O que está pronto e o que parou, com o motivo escrito: falta a folha de ponto, falta o extrato, certificado vencido.', 'Prazos do mês, cliente por cliente'],
                ['contab-honorarios', 'Descubra qual cliente dá lucro', 'Um honorário de R$ 190,00 levou 6h51 da equipe e ficou R$ 186,75 no vermelho. A tela diz para quanto ele precisaria ir.', 'Honorários com o que sobra em cada cliente'],
                ['contab-mes', 'Receba o mês pronto', 'Se o cliente também usa a Vinga, as notas em XML, os comprovantes e as planilhas vêm num arquivo só.', 'Mês de um cliente, pronto para baixar']])
            + pontos('O escritório por dentro', '', [
                ['Datas com feriado e fim de semana', 'As entregas federais já vêm com a regra do vencimento. Quando a Receita publica a agenda do mês, a data oficial entra no lugar.'],
                ['Limite do Simples e do MEI', 'Digite a receita do mês e veja quanto do limite já foi, e em que mês ele estoura nesse ritmo.'],
                ['Honorários num toque', 'O mês de todos os clientes vai para Contas a Receber, com os serviços à parte. Tocar outra vez não cobra em dobro.'],
                ['Certificado, procuração e alvará', 'Um mês antes de vencer, o cliente aparece na lista do dia.']])
            + plano(planos, 'contabilidade', 'O plano do escritório', 'Tire ou ponha módulos: o preço acompanha.')
            + duvidas(fContabilidade, 'Toda empresa que usa a Vinga, em qualquer plano, tem a tela Meu contador: um link só de leitura para você baixar o mês dela. Veja <a href="~/contadores/">como funciona para contadores</a>.')
    },
];
