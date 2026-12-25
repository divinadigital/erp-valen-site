// O que toda página tem: cabeçalho, menu, chamada final e rodapé.
export const h = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
/** Dinheiro da casa: os centavos sempre aparecem, e sempre destacados. */
export const din = (n, classe = '') => { const [r, c] = Math.abs(n).toFixed(2).split('.'); return `<b class="din${classe ? ' ' + classe : ''}">${n < 0 ? '-' : ''}R$ ${r.replace(/\B(?=(\d{3})+$)/g, '.')}<i>,${c}</i></b>`; };
export const botao = (href, texto, classe = '') => `<a class="botao${classe ? ' ' + classe : ''}" href="${href}">${texto}</a>`;
export const TESTAR = 'Testar 14 dias grátis';
export const RAMOS = [
    { id: 'comercio', rota: 'comercio-e-feira/', nome: 'Comércio e feira', frase: 'Pese, cobre no Pix, anote o fiado e feche a feira com o lucro do dia.' },
    { id: 'servicos', rota: 'servicos-e-autonomos/', nome: 'Serviços e autônomos', frase: 'Contrato assinado vira cobrança todo mês, com a nota no mesmo lugar.' },
    { id: 'escolas', rota: 'escolas-e-cursos/', nome: 'Escolas e cursos', frase: 'Quem pagou, quem faltou e quem passou, da creche à faculdade.' },
    { id: 'casa', rota: 'casa-e-familia/', nome: 'Casa e família', frase: 'As contas, o cartão e o mercado do mês num orçamento só.' }];
const MENU = [['modulos/', 'Módulos'], ['precos/', 'Preços'], ['calculadoras/', 'Calculadoras'], ['guias/', 'Guias'], ['ajuda/', 'Ajuda']];

/** Perguntas e respostas que abrem e fecham. */
export const perguntas = lista => `<div class="perguntas">${lista.map(([p, r]) => `<details><summary>${p}</summary><div class="resposta"><p>${r}</p></div></details>`).join('')}</div>`;

export function moldura(p, { planos, site }) {
    const aqui = r => p.rota === r || (r !== '' && p.rota.startsWith(r)), ramo = RAMOS.find(r => aqui(r.rota));
    const titulo = p.rota === '' ? `${site.nome}: ${p.titulo}` : `${p.titulo} | ${site.nome}`, origemPainel = site.painel ? new URL(site.painel).origin : '';
    const csp = `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' ${origemPainel}; form-action 'self' ${origemPainel}; base-uri 'self'; object-src 'none'`;
    const dados = { whatsapp: site.whatsapp, telefone: site.whatsapp ? '' : site.telefone_de_exemplo, painel: site.painel, email: site.email, teste: planos.teste_dias, base: planos.base, modulos: planos.modulos, ramos: planos.ramos };
    const estruturado = [{ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: site.nome, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', inLanguage: 'pt-BR', url: site.endereco, offers: { '@type': 'Offer', price: planos.base.preco.toFixed(2), priceCurrency: 'BRL' } }, ...(p.estruturado || [])];
    const assinar = '~/assinar/' + (ramo ? '?ramo=' + ramo.id : '');
    return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<title>${h(titulo)}</title>
<meta name="description" content="${h(p.descricao)}">
<meta name="robots" content="${site.aparecer_no_google && !p.escondida ? 'index, follow' : 'noindex, nofollow'}">
${p.rota === '404.html' ? '' : `<link rel="canonical" href="${site.endereco}${p.rota}">`}
<meta name="theme-color" content="#131411">
<meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="${h(site.nome)}">
<meta property="og:title" content="${h(titulo)}"><meta property="og:description" content="${h(p.descricao)}"><meta property="og:url" content="${site.endereco}${p.rota}">
<meta property="og:image" content="${site.endereco}estatico/fotos/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="~/estatico/centavo.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300..700&family=Reenie+Beanie&display=swap" rel="stylesheet">
<link rel="stylesheet" href="~/estatico/site.css">
<script src="~/estatico/js/pronto.js"></script>
<script type="module" src="~/estatico/js/site.js"></script>
${(p.js || []).map(j => `<script type="module" src="~/estatico/js/${j}.js"></script>`).join('\n')}
<script type="application/json" id="dados">${JSON.stringify(dados).replace(/</g, '\\u003c')}</script>
${estruturado.map(e => `<script type="application/ld+json">${JSON.stringify(e).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body class="${p.classe || ''}">
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<header class="topo">
  <a class="marca" href="~/" aria-label="${h(site.nome)}, início"><i class="centavo" aria-hidden="true"></i>${h(site.nome)}</a>
  <nav class="menu" id="menu" aria-label="Principal">
    <span class="menu-pilula" aria-hidden="true"></span>
    <div class="menu-ramos"><button type="button" aria-expanded="false" aria-controls="ramos"${ramo ? ' class="aqui"' : ''}>Para quem</button>
      <div class="ramos" id="ramos">${RAMOS.map(r => `<a href="~/${r.rota}" class="cor-${r.id}"${ramo === r ? ' aria-current="page"' : ''}><strong>${r.nome}</strong><span>${r.frase}</span></a>`).join('')}</div></div>
    ${MENU.map(([r, t]) => `<a href="~/${r}"${aqui(r) ? ' aria-current="page"' : ''}>${t}</a>`).join('\n    ')}
    ${site.entrar ? `<a href="${h(site.entrar)}">Entrar</a>` : ''}
  </nav>
  <a class="botao pequeno" href="${assinar}" data-testar><span>Testar <i>14 dias </i>grátis</span></a>
  <button type="button" class="abre-menu" aria-expanded="false" aria-controls="menu"><span>Menu</span></button>
  <i class="trilho" aria-hidden="true"><i class="rola"></i></i>
</header>
<main id="conteudo">
${p.corpo}
</main>
${p.semFim ? '' : `<section class="fim">
  <canvas class="moedas" aria-hidden="true"></canvas>
  <div class="fim-texto"><h2>${p.fim || 'Feche este mês sabendo quanto sobrou.'}</h2>
    <p>Mande o pedido, a gente libera o acesso e você usa por ${planos.teste_dias} dias. O teste não pede cartão.</p>
    <p class="acoes">${botao(assinar, TESTAR)}${botao('~/precos/', 'Montar o meu plano', 'vazado')}</p>
    <p class="contagem" aria-hidden="true"><span data-moedas>R$ 0,00</span> em centavos. Toque para juntar mais.</p></div>
</section>`}
<footer class="pe">
  <div class="pe-marca"><a class="marca" href="~/"><i class="centavo" aria-hidden="true"></i>${h(site.nome)}</a><p>${h(site.slogan)}.</p></div>
  <div><h2>Para quem</h2>${RAMOS.map(r => `<a href="~/${r.rota}">${r.nome}</a>`).join('')}</div>
  <div><h2>Sistema</h2><a href="~/modulos/">Módulos</a><a href="~/precos/">Preços</a><a href="~/seguranca/">Segurança e dados</a><a href="~/contadores/">Para contadores</a></div>
  <div><h2>Aprender</h2><a href="~/calculadoras/">Calculadoras</a><a href="~/guias/">Guias</a><a href="~/ajuda/">Ajuda</a></div>
  <div><h2>Contato</h2><a href="~/assinar/">Pedir o teste grátis</a>${site.whatsapp ? `<a href="https://wa.me/${h(site.whatsapp)}">WhatsApp</a>` : `<span>WhatsApp <span class="junto">${h(site.telefone_de_exemplo)}</span></span>`}${site.email ? `<a href="mailto:${h(site.email)}">${h(site.email)}</a>` : ''}<a href="~/privacidade/">Privacidade</a><a href="~/termos/">Termos de uso</a></div>
  <p class="pe-fim">${site.empresa.razao_social ? h(site.empresa.razao_social) + (site.empresa.cnpj ? ', CNPJ ' + h(site.empresa.cnpj) : '') : h(site.nome)}. Preços em reais, por mês.</p>
</footer>
</body>
</html>
`;
}
