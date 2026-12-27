// Contadores, segurança e ajuda. Cada frase daqui foi conferida no sistema: ao mudar o sistema, confira de novo.
import { din, botao, TESTAR, RAMOS, perguntas } from '../moldura.mjs';
import { cupomFeira, caderno, contrato, recibo, chamada, carne, mercado, luz } from '../arte.mjs';

/* ------------------------------------------------------------ contadores */
const LANCES = [['servico', 'Serviço para a padaria', 3000, 'Feito em 18/12, recebido em 8/1', 'dez', 'jan'], ['material', 'Material do serviço', -800, 'Comprado e pago em 18/12', 'dez', 'dez'], ['aluguel', 'Aluguel de dezembro', -1200, 'Pago em 5/1', 'dez', 'jan']];
const mes = (id, nome) => { const l = LANCES.filter(x => x[4] === id); return `<div data-mes="${id}"><h3>${nome}</h3><ul>${l.map(([i, n, v, d, comp, caixa]) => `<li data-id="${i}" data-valor="${v}" data-competencia="${comp}" data-caixa="${caixa}"><span>${n}</span>${din(v, v < 0 ? 'sai' : '')}<small>${d}</small></li>`).join('')}</ul><p class="sobrou"><span>Resultado</span>${din(l.reduce((s, x) => s + x[2], 0))}</p></div>`; };
const SAIDAS = [['DRE por categoria', 'Tela e planilha CSV'], ['Receitas e despesas', 'Excel, PDF e CSV'], ['Fluxo de caixa', 'Excel, PDF e CSV'], ['Extrato das contas', 'Excel e impressão'], ['Balancete e balanço patrimonial', 'Tela e impressão'], ['Conciliação bancária', 'Excel e PDF'], ['Contas vencidas e a vencer', 'Excel e PDF']];

const contadores = {
    rota: 'contadores/', titulo: 'Para contadores', js: ['apoio'], fim: 'Comece por um cliente que ainda manda foto de caderno.',
    descricao: 'Um usuário seu no sistema do cliente: DRE, fluxo de caixa, extrato conciliado e as notas do mês num lugar só, em regime de caixa ou de competência.',
    corpo: `<section class="com-objeto"><div><h1>Um acesso seu no sistema do cliente.</h1><p>O cliente cria um usuário com senha para você, ou só um link de leitura na tela Meu contador. O extrato, as notas e os comprovantes do mês ficam lá, e você baixa sem esperar a pasta chegar.</p>
  <p class="acoes">${botao('~/assinar/', 'Pedir teste para um cliente')}${botao('~/contabilidade/', 'Vinga para o escritório', 'vazado')}</p></div>
  <div class="regime" data-regime><div class="escolhe escuro" role="group" aria-label="Regime"><button type="button" data-ramo="competencia" aria-pressed="true">Competência</button><button type="button" data-ramo="caixa" aria-pressed="false">Caixa</button></div>
    <div class="livro">${mes('dez', 'Dezembro')}${mes('jan', 'Janeiro')}</div><p class="miudo" data-frase aria-live="polite">Cada valor fica no mês em que aconteceu. Troque o regime e veja o mês mudar.</p></div></section>
<section class="folha duas"><div class="abre"><h2>O que sai do sistema</h2><p>Conforme o relatório, você filtra por período, banco, categoria e a quem o gasto pertence: empresa ou casa.</p></div>
  <dl class="sai-lista">${SAIDAS.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
<section><div class="abre"><h2>As notas do mês</h2></div>
  <div class="pontos"><div><h3>Recebidas</h3><p>O módulo Notas recebidas busca na SEFAZ o que foi emitido contra o CNPJ do cliente. Também lê o XML solto ou um .zip com o lote do mês. Depois da conferência, a nota vira conta a pagar.</p></div>
    <div><h3>Emitidas</h3><p>NF-e, NFC-e e NFS-e do padrão nacional, com cancelamento. A NF-e aceita também carta de correção. O XML de cada nota fica guardado para baixar.</p></div>
    <div><h3>Códigos fiscais</h3><p>NCM, CFOP e situação tributária ficam no cadastro. Você define com o cliente, testa no ambiente sem valor fiscal e só então libera para valer.</p></div>
    <div><h3>Diferença no banco</h3><p>Na conciliação, a linha do extrato que não bate com nenhum lançamento fica à vista até alguém resolver.</p></div></div></section>
<section class="folha duas"><div class="abre"><h2>Dúvidas de contador</h2></div>${perguntas([
        ['O sistema apura imposto ou gera SPED?', 'Não. Ele cuida do financeiro e emite as notas. Apuração, SPED e folha continuam no seu sistema contábil.'],
        ['Consigo ver vários clientes com a mesma senha?', 'Cada empresa tem o seu próprio acesso, com os dados separados. Com dez clientes, são dez entradas.'],
        ['O meu usuário pode só consultar?', 'Hoje existem dois tipos: administrador e usuário. O usuário também lança e altera contas. Combine com o cliente como vocês vão trabalhar.'],
        ['Dá para começar no meio do ano?', 'Dá. Cadastre as contas com o saldo de um dia, importe o extrato a partir dele e siga daí. O que veio antes continua onde está.']])}</section>`
};

/* -------------------------------------------------------------- segurança */
const GAVETAS = [['Barraca da Tereza', 'ambar', [cupomFeira(), caderno([['Dona Lúcia', '58,00'], ['Seu Nilo', '44,00', 'pago'], ['Rosa', '86,00']])]], ['Oficina do Nilo', 'ceu', [contrato(), recibo()]], ['Colégio Horizonte', 'lima', [chamada(), carne('10', '10/12', '420,00')]], ['Família Prado', 'coral', [mercado(), luz()]]];

const seguranca = {
    rota: 'seguranca/', titulo: 'Segurança e dados', js: ['apoio'],
    descricao: 'Um banco de dados por empresa, senhas que ninguém lê, bloqueio de tentativas e registro de cada entrada do suporte.',
    corpo: `<section class="com-objeto"><div><h1>Cada empresa na sua gaveta.</h1><p>Os dados de cada cliente ficam num banco de dados só dele. Quem entra numa empresa não alcança as outras.</p>
    <p class="acoes">${botao('~/assinar/', TESTAR)}${botao('~/privacidade/', 'Ler a política de privacidade', 'vazado')}</p></div>
  <div><div class="arquivo" data-arquivo>${GAVETAS.map(([nome, cor, papeis], i) => `<div class="gaveta" style="--cor:var(--${cor})"><div class="dentro" aria-hidden="true">${papeis.join('')}</div><button type="button" aria-expanded="false"><span class="etiqueta">${nome}</span><span class="puxador" aria-hidden="true"></span></button></div>`).join('')}</div>
    <p class="arquivo-fala" aria-live="polite" data-fala>Puxe uma gaveta.</p></div></section>
<section class="folha"><div class="abre"><h2>O que o sistema faz</h2></div>
  <div class="pontos"><div><h3>Senha que ninguém lê</h3><p>A sua senha é guardada em um código sem volta. Nem a nossa equipe consegue ver. Quando você troca, as entradas abertas em outros aparelhos caem.</p></div>
    <div><h3>Cinco erros, 15 minutos de espera</h3><p>Depois de cinco senhas erradas, aquela entrada fica fechada por 15 minutos. Quem tenta adivinhar desiste antes.</p></div>
    <div><h3>Uma pessoa, um usuário</h3><p>Cada um entra com o próprio e-mail. Quando alguém sai da equipe, você tira só o acesso dela.</p></div>
    <div><h3>Certificado cifrado</h3><p>O certificado digital fica cifrado no servidor e só é aberto na hora de falar com a SEFAZ.</p></div>
    <div><h3>Arquivos com porteiro</h3><p>Contratos, comprovantes e fotos só abrem para quem entrou no sistema da sua empresa. O endereço do arquivo, sozinho, não mostra nada.</p></div>
    <div><h3>Longe da senha do banco</h3><p>Você importa o arquivo do extrato. O sistema nunca pede a senha do seu banco e não movimenta dinheiro.</p></div></div></section>
<section class="duas"><div class="abre"><h2>Quando a nossa equipe entra</h2></div><div class="pontos" style="grid-template-columns:minmax(0,1fr)"><div><h3>Com nome na porta</h3><p>Para ajudar, alguém da equipe pode entrar na sua conta. Enquanto isso, o nome no alto da tela aparece com a palavra (suporte), e a entrada fica registrada com data e hora.</p></div>
    <div><h3>Quando a inteligência artificial entra</h3><p>Ao usar o assistente, ler um cupom por foto ou pedir a análise da projeção de caixa, o que for necessário para responder vai para o serviço de inteligência artificial configurado. As anotações do cofre não vão.</p></div></div></section>
<section class="folha duas"><div class="abre"><h2>A sua parte</h2></div><div class="sai-lista">${[['Use uma senha só daqui', 'Senha repetida em outro site é a porta mais comum.'], ['Tire o acesso de quem saiu', 'Leva um minuto, na tela de Usuários.'], ['Confira o Pix no banco', 'Olhe no aplicativo antes de entregar a mercadoria.'], ['Guarde os relatórios do mês', 'Exporte em Excel, CSV ou PDF e deixe uma cópia com você.']].map(([a, b]) => `<div style="grid-template-columns:minmax(0,1fr)"><h3>${a}</h3><p style="color:var(--tinta-2)">${b}</p></div>`).join('')}</div></section>`
};

/* ------------------------------------------------------------------ ajuda */
const AJUDA = planos => [
    ['Começar', [
        ['teste', 'Como funciona o teste grátis?', `Você manda o pedido, a gente libera o acesso e a contagem de ${planos.teste_dias} dias começa nesse dia. O teste não pede cartão. <a href="~/assinar/">Pedir o teste</a>.`],
        ['instalar', 'Preciso instalar alguma coisa?', 'Não. O sistema abre no navegador do computador, do tablet e do celular.'],
        ['celular', 'Funciona bem no celular?', 'Funciona. As telas se ajustam ao tamanho do aparelho, e a venda da feira foi desenhada para o toque, com botões grandes.'],
        ['primeiro-dia', 'O que eu faço no primeiro dia?', 'Escolha o seu ramo na primeira entrada. Depois cadastre a conta do banco com o saldo de hoje e lance o que vence nesta semana. O resto entra aos poucos.'],
        ['trazer-dados', 'Posso trazer dados de outro sistema?', 'O extrato entra por arquivo OFX, CSV ou Excel, e as notas recebidas entram por XML ou .zip. Clientes, fornecedores e contas em aberto você cadastra na tela.'],
        ['idiomas', 'Em que idiomas o sistema funciona?', 'Português, inglês, espanhol, chinês e alemão. A moeda acompanha o idioma, com os valores convertidos pela cotação do dia. Se preferir, deixe tudo em reais.']]],
    ['Contas, bancos e cartões', [
        ['baixa', 'Como marco uma conta como paga?', 'Em Contas a Pagar, toque em Quitar. Em Contas a Receber, toque em Receber tudo. Confira a data, o valor e o banco, e confirme: o saldo do banco muda na hora. Para registrar só uma parte, use Parcial.'],
        ['parcial', 'O cliente pagou só uma parte. E agora?', 'Informe o valor que entrou. O restante continua em aberto na mesma conta, com o histórico do que já foi pago.'],
        ['repetidas', 'Aluguel e internet precisam ser lançados todo mês?', 'Não. Cadastre uma recorrência: semanal, quinzenal, mensal, bimestral, trimestral, semestral ou anual. O sistema lança as próximas para você.'],
        ['cartao', 'Como ficam as compras parceladas no cartão?', 'Cada parcela cai na fatura certa, conforme o dia de fechamento. Quando a fatura fecha, o total vira uma conta a pagar só, com o vencimento do cartão.'],
        ['conciliacao', 'Para que serve a conciliação?', 'Para conferir o sistema com o banco. Você importa o extrato, o que bate fica ligado, e o que sobra aparece para lançar ou corrigir.'],
        ['senha-banco', 'O sistema entra no meu banco?', 'Não. Ele lê o arquivo do extrato que você baixou. Nunca pede a senha do banco e não movimenta dinheiro.'],
        ['caixa-competencia', 'O que muda entre caixa e competência?', 'Competência mostra o mês em que a conta aconteceu. Caixa mostra o mês em que o dinheiro entrou ou saiu. <a href="~/guias/caixa-e-competencia/">Veja um exemplo com três contas</a>.'],
        ['casa-negocio', 'Dá para separar a casa do negócio?', 'Dá. Cada lançamento diz a quem pertence, e os relatórios filtram por isso. <a href="~/guias/separar-casa-e-negocio/">Leia o guia</a>.']]],
    ['Feira e balcão', [
        ['sem-internet', 'Vendo num lugar sem sinal. Funciona?', 'Abra o dia de feira ainda com internet. Depois disso, a venda fica guardada no celular e é enviada quando o sinal volta.'],
        ['pix', 'Como funciona o Pix na venda?', 'O sistema mostra um QR com o valor da venda, usando a sua própria chave. O dinheiro vai direto para a sua conta. Confira no aplicativo do banco antes de entregar.'],
        ['fiado', 'Como anoto o fiado?', 'Na hora de cobrar, escolha Fiado e o nome do freguês. Ele ganha uma página com o que levou, o que pagou e quanto falta.'],
        ['balanca', 'A balança conversa com o sistema?', 'Não. Você lê o peso na balança e digita. O valor aparece enquanto você digita, e também dá para fazer o contrário: digitar R$ 20,00 e ver quantos gramas são.'],
        ['cupom', 'Posso emitir cupom fiscal de uma venda?', 'Pode, com o módulo Emissão de notas. A NFC-e abre já preenchida com os itens da venda. O botão aparece nas vendas que não são fiado.']]],
    ['Notas fiscais', [
        ['quais-notas', 'Quais notas o sistema emite?', 'NF-e de mercadoria, NFC-e de balcão e NFS-e de serviço no padrão nacional.'],
        ['para-emitir', 'O que preciso para emitir?', 'O certificado digital A1 da empresa, o credenciamento na SEFAZ do seu estado e os códigos fiscais dos produtos. O seu contador ajuda nessa parte.'],
        ['homologacao', 'Dá para treinar sem valer?', 'Dá. O sistema começa no ambiente de teste, em que a nota é transmitida mas não tem valor fiscal. Você muda para valer quando estiver tudo certo.'],
        ['prefeitura', 'A minha prefeitura aceita?', 'A NFS-e sai pelo padrão nacional. Confira no portal nacional da NFS-e se o seu município já participa.'],
        ['corrigir', 'Errei a nota. Como corrijo?', 'Na tela da nota, o administrador cancela dentro do prazo do seu estado. Na NF-e, dá para mandar uma carta de correção quando o erro permite.']]],
    ['Escola', [
        ['niveis', 'Serve para creche e também para faculdade?', 'Serve. Ao criar a turma, você escolhe a etapa: creche, pré, fundamental, médio, técnico, superior ou curso livre. As telas mudam conforme a etapa.'],
        ['media', 'Consigo usar a regra de notas da minha escola?', 'Consegue. Você define a média para passar, os pesos das avaliações, a recuperação e se o ano é dividido em bimestres, trimestres ou semestres.'],
        ['atraso', 'O sistema calcula multa e juros da mensalidade?', 'Calcula, com as porcentagens que você define nos ajustes. O botão Cobrar escreve a mensagem com o valor do dia e o Pix. <a href="~/guias/mensalidade-atrasada/">O que a lei permite</a>.'],
        ['pais', 'Os pais têm acesso ao sistema?', 'Não. O boletim sai em PDF para imprimir ou mandar, e os recados do diário da creche vão pelo WhatsApp da escola.'],
        ['bolsa', 'Como dou desconto ou bolsa?', 'Informe a porcentagem na matrícula. As parcelas já saem com o valor certo.']]],
    ['Plano, acesso e dados', [
        ['quanto-custa', 'Quanto custa?', `O Financeiro custa ${din(planos.base.preco)} por mês, e cada módulo soma o seu preço. <a href="~/precos/">Monte o seu plano</a> e veja o total.`],
        ['mais-modulo', 'Como peço mais um módulo?', 'O administrador abre a tela Módulos, dentro do sistema, e toca em Quero este módulo. A gente recebe o pedido, combina com você e libera.'],
        ['desligar', 'Desliguei um módulo. Perdi os dados?', 'Não. Ele some do menu e os dados ficam guardados. Quando você liga de novo, tudo volta como estava.'],
        ['novo-usuario', 'Como dou acesso para outra pessoa?', 'O administrador abre Usuários e cadastra o e-mail dela. Só administradores criam usuários.'],
        ['esqueci-a-senha', 'Esqueci a minha senha', 'Peça para um administrador da sua empresa definir outra na tela de Usuários. Se você é o único administrador, fale com a gente.'],
        ['quem-ve', 'Quem consegue ver os meus dados?', 'As pessoas que você cadastrou e, quando for ajudar, a nossa equipe, com a entrada registrada. <a href="~/seguranca/">Veja como os dados são guardados</a>.'],
        ['levar-dados', 'Consigo levar os meus dados embora?', 'Consegue. Extratos, receitas e despesas, fluxo de caixa e DRE saem em planilha, e as notas saem em XML.']]]];

const ajuda = planos => {
    const grupos = AJUDA(planos), limpo = t => t.replace(/<[^>]+>/g, '');
    return {
        rota: 'ajuda/', titulo: 'Ajuda', js: ['apoio'], fim: 'Não achou? Pergunte no pedido de teste.',
        descricao: 'Respostas sobre o teste, contas e bancos, feira, notas fiscais, escola, plano e acesso à Vinga.',
        estruturado: [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: grupos.flatMap(g => g[1]).map(([, p, r]) => ({ '@type': 'Question', name: p, acceptedAnswer: { '@type': 'Answer', text: limpo(r) } })) }],
        corpo: `<section class="simples"><h1>O que você quer saber?</h1><label class="so-leitor" for="busca">Buscar na ajuda</label><input class="busca" id="busca" type="search" placeholder="Digite uma palavra, como fiado ou boletim" autocomplete="off" data-busca><p class="achou miudo" aria-live="polite" data-achou></p></section>
<section style="padding-top:0" data-grupos>${grupos.map(([nome, ps]) => `<div class="grupo duas"><h2>${nome}</h2><div class="perguntas">${ps.map(([id, p, r]) => `<details id="${id}"><summary>${p}</summary><div class="resposta"><p>${r}</p></div></details>`).join('')}</div></div>`).join('')}
  <div class="nada" data-nada hidden><h2>Nada com essas palavras.</h2><p>Tente uma palavra só, ou escreva a sua dúvida no campo de mensagem do <a href="~/assinar/">pedido de teste</a>.</p></div></section>`
    };
};

export default ({ planos }) => [contadores, seguranca, ajuda(planos)];
