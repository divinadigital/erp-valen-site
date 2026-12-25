// Pedido do teste, privacidade e termos. O pedido vai para o painel SaaS (dados/site.json, "painel").
import { h, din } from '../moldura.mjs';

const falta = 'ainda não informado nesta versão do site';
const contato = site => site.empresa.email_dos_dados ? `o e-mail <a href="mailto:${h(site.empresa.email_dos_dados)}">${h(site.empresa.email_dos_dados)}</a>` : site.whatsapp ? `o <a href="https://wa.me/${h(site.whatsapp)}">nosso WhatsApp</a>` : 'o contato que aparece no rodapé';
const responsavel = site => `<ul><li>Responsável: ${h(site.empresa.razao_social || falta)}</li><li>CNPJ: ${h(site.empresa.cnpj || falta)}</li><li>Endereço: ${h(site.empresa.endereco || falta)}</li></ul>`;

export default ({ planos, site }) => [
    {
        rota: 'assinar/', titulo: `Pedir o teste de ${planos.teste_dias} dias`, js: ['assinar'], semFim: true, classe: 'no-pedido',
        descricao: `Mande o pedido com o seu ramo e os módulos que quer usar. O teste dura ${planos.teste_dias} dias e não pede cartão.`,
        corpo: `<section class="folha pagina-pedido"><div class="pedido">
  <div data-lado><div class="abre"><h1>Teste por ${planos.teste_dias} dias.</h1><p>Preencha e mande. A gente fala com você, libera o acesso, e a contagem começa nesse dia.</p><p class="curto"><span data-curto>Só o Financeiro</span>. <a href="~/precos/" data-mudar>Mudar</a></p></div>
    <form class="form" method="post" action="${site.painel ? h(site.painel) + '/saas/interesse' : '#'}" novalidate data-form>
      <label>Seu nome<input name="nome" autocomplete="name" maxlength="120" required><span class="erro" data-erro="nome"></span></label>
      <label>Empresa <small>(se tiver)</small><input name="empresa" autocomplete="organization" maxlength="120"></label>
      <label>WhatsApp com DDD<input name="telefone" type="tel" inputmode="tel" autocomplete="tel-national" maxlength="20" placeholder="(00) 00000-0000"><span class="erro" data-erro="telefone"></span></label>
      <label>E-mail<input name="email" type="email" autocomplete="email" maxlength="120"><span class="erro" data-erro="email"></span></label>
      <label class="inteiro">Seu ramo<select name="ramo">${planos.ramos.map(r => `<option value="${r.id}">${r.nome}</option>`).join('')}</select></label>
      <label class="inteiro">Quer contar algo? <small>(opcional)</small><textarea name="mensagem" rows="3" maxlength="1000"></textarea></label>
      <label class="site" aria-hidden="true">Deixe em branco<input name="site" tabindex="-1" autocomplete="off"></label>
      <input type="hidden" name="modulos" value=""><input type="hidden" name="origem" value="assinar">
      <p class="acoes inteiro"><button class="botao escuro" type="submit">Pedir o teste grátis</button><span class="miudo">Usamos estes dados só para falar com você. <a href="~/privacidade/">Privacidade</a></span></p>
      <p class="erro inteiro" role="alert" data-geral></p>
    </form>
    <noscript><p class="miudo">Para mandar por aqui, ligue o JavaScript do navegador.</p></noscript></div>
  <aside class="resumo" aria-label="Seu plano"><div class="papel-c" data-papel><span class="papel cupom"><span class="cupom-t">ERP VALEN<br>cada centavo conta</span><span data-linhas><span class="l"><span>${planos.base.nome.toUpperCase()}</span><span>${planos.base.preco},00</span></span></span><span class="corte"></span><span class="l forte"><span>POR MÊS</span><span data-total>R$ ${planos.base.preco},00</span></span><span class="cupom-t rodape">${planos.teste_dias} dias de teste<br>sem cobrança</span><span class="barras"></span></span><span class="selo" aria-hidden="true">Pedido feito</span></div>
    <p class="miudo"><a href="~/precos/" data-mudar>Mudar os módulos</a></p></aside>
</div></section>`
    },
    {
        rota: 'privacidade/', titulo: 'Política de privacidade', semFim: true, descricao: 'Que dados este site recebe, para que servem, quanto tempo ficam e como pedir para apagar.',
        corpo: `<article class="prosa"><h1>Privacidade</h1><p>Esta página explica o que acontece com os seus dados quando você usa este site e o ERP Valen. Vale a partir de 24 de dezembro de 2026.</p>
<h2>Quem responde pelos dados</h2>${responsavel(site)}<p>Para qualquer pedido sobre os seus dados, use ${contato(site)}.</p>
<h2>O que o site recebe</h2><p>Só o que você escreve no pedido de teste: nome, empresa, telefone, e-mail, ramo, módulos escolhidos e a mensagem. Junto vai o nome da página de onde o pedido saiu.</p>
<p>Para barrar robôs, o servidor guarda um código feito a partir do seu endereço de internet. Ele muda todo dia e não permite voltar ao endereço original.</p>
<p>O site não usa cookies de propaganda nem ferramenta de estatística. Os módulos que você marca ficam guardados na própria aba do navegador e somem quando ela fecha. As contas feitas nas calculadoras não saem do seu aparelho.</p>
<h2>Para que serve</h2><p>Para falar com você, liberar o teste e montar o plano. A base legal é o pedido que você mesmo fez, conforme o artigo 7º, inciso V, da Lei Geral de Proteção de Dados (Lei 13.709/2018).</p>
<h2>Quem mais recebe</h2><p>O site fica hospedado no GitHub Pages e carrega as letras do Google Fonts. Ao abrir uma página, esses serviços recebem o endereço de internet do seu aparelho, como em qualquer site. Se você continuar a conversa pelo WhatsApp, valem também as regras do WhatsApp. Não vendemos nem trocamos dados.</p>
<h2>Quanto tempo fica</h2><p>O pedido fica guardado enquanto a conversa estiver aberta. Se você não quiser seguir, peça e ele é apagado.</p>
<h2>Os seus direitos</h2><p>Você pode pedir para ver, corrigir, levar ou apagar os seus dados, e pode reclamar à Autoridade Nacional de Proteção de Dados. É só usar o contato acima.</p>
<h2>Dentro do sistema</h2><p>Quando você é cliente, os dados que coloca no ERP Valen são seus. Você decide o que cadastrar e por quê, e nós guardamos e processamos em seu nome. Isso inclui dados de alunos e crianças, no caso das escolas: a escola precisa ter a autorização da família para o que registra.</p>
<p>Veja também <a href="~/seguranca/">como os dados são guardados</a>.</p></article>`
    },
    {
        rota: 'termos/', titulo: 'Termos de uso', semFim: true, descricao: 'As regras do teste, do plano e do uso do ERP Valen, em linguagem direta.',
        corpo: `<article class="prosa"><h1>Termos de uso</h1><p>São as regras para testar e usar o ERP Valen. Valem a partir de 24 de dezembro de 2026.</p>
<h2>Quem presta o serviço</h2>${responsavel(site)}
<h2>O teste</h2><p>Dura ${planos.teste_dias} dias, contados do dia em que o seu acesso é liberado. Não pede cartão e não vira cobrança sozinho. Se quiser continuar, a gente combina o plano com você.</p>
<h2>O plano e o preço</h2><p>O Financeiro custa ${din(planos.base.preco)} por mês. Cada módulo soma o preço mostrado na página de <a href="~/precos/">preços</a>. A forma de pagamento, a data e as condições de reajuste e de encerramento são combinadas por escrito na contratação.</p>
<h2>O que fica por sua conta</h2><ul><li>Manter a sua senha em segredo e dar acesso só a quem precisa.</li><li>Conferir os lançamentos, os valores e o recebimento do Pix no seu banco.</li><li>Ter o certificado digital e as autorizações para emitir notas fiscais.</li><li>Definir os códigos fiscais e os impostos com o seu contador.</li><li>Ter a autorização das pessoas cujos dados você cadastra.</li></ul>
<h2>O que o sistema não faz</h2><p>O ERP Valen organiza as suas contas e emite documentos com os dados que você informa. Ele não é banco, não guarda o seu dinheiro e não substitui o contador nem o advogado. As calculadoras e os guias do site são uma ajuda para pensar, sem valor de parecer.</p>
<h2>Uso que não é permitido</h2><p>Usar o sistema para emitir documento falso, guardar dado de outra pessoa sem autorização ou tentar entrar na conta de outra empresa. Nesses casos, o acesso pode ser suspenso.</p>
<h2>Mudanças</h2><p>Se estas regras mudarem, a data no alto muda junto, e quem já é cliente é avisado antes.</p>
<h2>Onde resolver</h2><p>Valem as leis do Brasil. Se você for consumidor, o foro é o da sua cidade.</p>
<p>Veja também a <a href="~/privacidade/">política de privacidade</a>.</p></article>`
    }];
