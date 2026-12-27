// O que toda página tem: cabeçalho, menu, chamada final e rodapé.
export const h = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
/** O logo da Vinga. As letras seguem a cor do texto; a folha é lima, ou da mesma cor onde o CSS mudar --lima. */
export const logo = '<svg class="logo" viewBox="4.3 -54.6 463.7 198.6" aria-hidden="true"><path fill="currentColor" d="M14.5 0L19.5 0C25.1 0 30.2 3.7 31.9 9.1L46.1 54.4C47 57.2 51 57.2 51.9 54.4L56.6 39.1C57.3 37 59.5 35.8 61.6 36.5L78.3 41.8C81 42.7 82.5 45.7 81.5 48.3L64.9 92.2C63.2 96.9 58.7 100 53.7 100L44.4 100C39.4 100 34.9 96.8 33.1 92.1L4.9 13.6C2.5 7 7.4 0 14.5 0ZM125.4 13C128.8 13 132 15.6 132 19.5L132 87C132 94.2 126.2 100 119 100C111.8 100 106 94.2 106 87L106 31.9C106 30.5 106.5 29.3 107.5 28.3L120.9 14.9C122.2 13.6 123.8 13 125.4 13ZM181.7 9.2C186 1.5 190.9 -1.2 200 -1.2C226.5 -1.2 248 21.3 248 49L248 87C248 94.2 242.2 100 235 100C227.8 100 222 94.2 222 87L222 49C222 34.5 212.2 22.8 200 22.8C187.8 22.8 178 34.5 178 49L178 87C178 94.2 172.2 100 165 100C157.8 100 152 94.2 152 87L152 13C152 5.8 157.8 0 165 0C170.7 0 175.5 3.7 177.3 8.8C178 10.7 180.6 11 181.7 9.2ZM310 22.8C297.8 22.8 288 35 288 50C288 65 297.8 77.2 310 77.2C322.2 77.2 332 65 332 50C332 35 322.2 22.8 310 22.8ZM327.6 92.1C323.4 98.7 318.6 101.2 310 101.2C283.5 101.2 262 78.3 262 50C262 21.7 283.5 -1.2 310 -1.2C319.1 -1.2 323.9 1.6 328.3 9.2C329.4 11 332 10.8 332.7 8.8C334.4 3.7 339.3 0 345 0C352.2 0 358 5.8 358 13L358 98C358 123.4 337 144 311 144C301.4 144 291.9 141.1 284 135.7C278.4 131.8 277.3 124.1 281.4 118.7C285.6 113.3 293.5 112 299 116C302.5 118.6 306.7 120 311 120C322.6 120 332 110.2 332 98L332 93.3C332 90.9 328.8 90 327.6 92.1ZM420 22.8C407.8 22.8 398 35 398 50C398 65 407.8 77.2 420 77.2C432.2 77.2 442 65 442 50C442 35 432.2 22.8 420 22.8ZM438.3 90.8C433.9 98.4 429.1 101.2 420 101.2C393.5 101.2 372 78.3 372 50C372 21.7 393.5 -1.2 420 -1.2C429.1 -1.2 433.9 1.6 438.3 9.2C439.4 11 442 10.8 442.7 8.8C444.4 3.7 449.3 0 455 0C462.2 0 468 5.8 468 13L468 87C468 94.2 462.2 100 455 100C449.3 100 444.4 96.3 442.7 91.2C442 89.2 439.4 89 438.3 90.8Z"/><path fill="var(--lima)" d="M126.1 -54.6C127.7 -54.6 129.2 -53.3 129.3 -51.5C131.8 -17.3 114.6 16.5 87.1 34.9C86.3 35.5 85.2 35.6 84.2 35.3L62.5 28.4C61.1 28 60.2 26.7 60.1 25.2C59.3 -12.8 84.5 -48.1 125.5 -54.5C125.7 -54.6 125.9 -54.6 126.1 -54.6Z"/></svg>';
/** Dinheiro da casa: os centavos sempre aparecem, e sempre destacados. */
export const din = (n, classe = '') => { const [r, c] = Math.abs(n).toFixed(2).split('.'); return `<b class="din${classe ? ' ' + classe : ''}">${n < 0 ? '-' : ''}R$ ${r.replace(/\B(?=(\d{3})+$)/g, '.')}<i>,${c}</i></b>`; };
export const botao = (href, texto, classe = '') => `<a class="botao${classe ? ' ' + classe : ''}" href="${href}">${texto}</a>`;
export const TESTAR = 'Testar 14 dias grátis';
export const RAMOS = [
    { id: 'comercio', rota: 'comercio-e-feira/', nome: 'Comércio e feira', frase: 'Pese, cobre no Pix, anote o fiado e feche a feira com o lucro do dia.' },
    { id: 'restaurante', rota: 'restaurante-e-alimentacao/', nome: 'Restaurante e alimentação', frase: 'Mesa, cozinha, entrega e caixa no mesmo pedido.' },
    { id: 'transporte', rota: 'transporte-e-entregas/', nome: 'Transporte e entregas', frase: 'Saiba se o frete compensa e quanto sobrou de cada viagem.' },
    { id: 'servicos', rota: 'servicos-e-autonomos/', nome: 'Serviços e autônomos', frase: 'Contrato assinado vira cobrança todo mês, com a nota no mesmo lugar.' },
    { id: 'escolas', rota: 'escolas-e-cursos/', nome: 'Escolas e cursos', frase: 'Quem pagou, quem faltou e quem passou, da creche à faculdade.' },
    { id: 'contabilidade', rota: 'contabilidade/', nome: 'Contabilidade', frase: 'A norma que saiu hoje, com os clientes que ela atinge.' },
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
<link rel="icon" href="~/estatico/favicon-32.png" sizes="32x32"><link rel="icon" href="~/estatico/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="~/estatico/apple-touch-icon.png">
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
  <a class="marca" href="~/" aria-label="${h(site.nome)}, início">${logo}</a>
  <nav class="menu" id="menu" aria-label="Principal">
    <span class="menu-pilula" aria-hidden="true"></span>
    <div class="menu-ramos"><button type="button" aria-expanded="false" aria-controls="ramos"${ramo ? ' class="aqui"' : ''}>Para quem</button>
      <div class="ramos" id="ramos">${RAMOS.map(r => `<a href="~/${r.rota}" class="cor-${r.id}"${ramo === r ? ' aria-current="page"' : ''}><strong>${r.nome}</strong><span>${r.frase}</span></a>`).join('')}<a href="~/precos/" class="outro-ramo"><strong>Outro ramo</strong><span>Comece pelo Financeiro e ligue só o que você usa.</span></a></div></div>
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
  <div class="pe-marca"><a class="marca" href="~/" aria-label="${h(site.nome)}, início">${logo}</a><p>${h(site.slogan)}.</p></div>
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
