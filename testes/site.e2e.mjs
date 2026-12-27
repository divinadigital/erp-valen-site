// Confere o site inteiro num Chrome sem janela:  node testes/site.e2e.mjs [paginas|preco|contas|pedido|resto]
import { createServer } from 'node:http';
import { readFileSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { construir, servir } from '../construir.mjs';
import { abrir, espera } from './navegador.mjs';

const parte = process.argv[2] || '', quer = p => !parte || parte === p;
let certos = 0; const ruins = [];
const ok = (nome, cond, extra = '') => { if (cond) certos++; else { ruins.push(nome); console.log('FALHOU', nome, extra); } };
const planos = JSON.parse(readFileSync(join(import.meta.dirname, '../dados/planos.json'), 'utf8')), espera_ = JSON.parse(readFileSync(join(import.meta.dirname, '../dados/site.json'), 'utf8')).modulos_em_espera || [], preco = ids => planos.base.preco + ids.reduce((s, id) => s + planos.modulos.find(m => m.id === id).preco, 0);
planos.modulos = planos.modulos.filter(m => !espera_.includes(m.id));
const reais = n => 'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2 });
const sobe = async (pasta, troca) => { await construir({ saida: pasta, troca }); const s = servir(0, pasta); await new Promise(r => s.listening ? r() : s.once('listening', r)); return { s, url: `http://127.0.0.1:${s.address().port}/`, fecha: () => { s.closeAllConnections?.(); s.close(); } }; };
const pasta = () => mkdtempSync(join(tmpdir(), 'site-teste-'));
const LIMPO = 'const limpo = t => t.replace(/\\u00a0/g, " ").trim(); const q = s => document.querySelector(s), qa = s => [...document.querySelectorAll(s)]; const dorme = ms => new Promise(r => setTimeout(r, ms));';

const site = await sobe(pasta(), { painel: '', whatsapp: '' }), nav = await abrir();
const mapa = readFileSync(join(import.meta.dirname, '../dados/site.json'), 'utf8'), base = JSON.parse(mapa).endereco;
const rotas = (await (await fetch(site.url + 'sitemap.xml')).text()).match(/<loc>[^<]+/g).map(l => l.slice(5).replace(base, ''));

if (quer('paginas')) {
    ok('todas as páginas estão no mapa', rotas.length >= 24, rotas.length);
    await Promise.all([[1366, 768], [1140, 760], [820, 1100], [390, 800, true], [320, 640, true]].map(async ([w, h, celular]) => {   // uma aba por largura, ao mesmo tempo
        const aba = await nav.aba({ w, h, celular });
        for (const r of [...rotas, 'nao-existe/']) {
            aba.erros.length = 0; await aba.vai(site.url + r); await espera(120);
            const d = await aba.js(LIMPO + `if (!q('meta[name=description]')) throw new Error('sem página em ' + location.href + ': ' + document.body.innerText.slice(0, 200)); return { larg: document.documentElement.scrollWidth, h1: qa('h1').length, titulo: document.title, desc: q('meta[name=description]').content.length,
                semAlt: qa('img:not([alt])').length, vazios: qa('a, button').filter(e => !(e.textContent.trim() || e.getAttribute('aria-label'))).length, semNome: qa('input:not([type=hidden]), select, textarea').filter(e => !e.labels?.length && !e.getAttribute('aria-label') && !e.closest('[aria-hidden]') && e.getAttribute('aria-hidden') !== 'true').length,
                ids: qa('[id]').map(e => e.id).filter((x, i, l) => l.indexOf(x) !== i), espremido: qa('.botao, .escolhe button').filter(b => b.offsetHeight > 3 * parseFloat(getComputedStyle(b).fontSize) * 1.7 && b.offsetWidth < b.offsetHeight * 1.6).map(b => b.textContent) }`);
            const nome = `${w}px /${r}`;
            ok(nome + ': cabe na tela', d.larg <= w, d.larg); ok(nome + ': um título', d.h1 === 1, d.h1); ok(nome + ': imagens com texto', !d.semAlt); ok(nome + ': botões com nome', !d.vazios); ok(nome + ': campos com nome', !d.semNome, d.semNome); ok(nome + ': ids únicos', !d.ids.length, d.ids); ok(nome + ': botão sem texto espremido', !d.espremido.length, d.espremido);
            if (w === 1366 && r !== 'nao-existe/') ok(nome + ': título e descrição', d.titulo.length < 95 && d.desc > 60 && d.desc < 190, d.titulo.length + ' ' + d.desc);
            const erros = aba.erros.filter(e => !(r === 'nao-existe/' && /404/.test(e))); ok(nome + ': sem erros', !erros.length, erros);
        }
        await aba.fecha();
    }));
}

if (quer('preco')) {
    const aba = await nav.aba({ calmo: true });
    await aba.vai(`${site.url}precos/`); await espera(200);
    const olhou = await aba.js(LIMPO + `const n = sessionStorage.getItem('plano'), u = location.search; qa('[data-linhas]').length; q('input[value=feira]').click(); await dorme(60); const g = JSON.parse(sessionStorage.getItem('plano')); qa('.monta-secao input:checked:not(:disabled), [data-monta] input:checked:not(:disabled)').forEach(c => c.click()); await dorme(60); return { n, u, g: g?.ids?.length, z: JSON.parse(sessionStorage.getItem('plano')).ids.length }`);
    ok('olhar os preços não guarda plano', olhou.n === null && olhou.u === '', JSON.stringify(olhou)); ok('escolher guarda, e a lista vazia também', olhou.g > 0 && olhou.z === 0, JSON.stringify(olhou));
    await aba.vai(`${site.url}precos/`); await espera(200); ok('voltar com a lista vazia mostra só o Financeiro', await aba.js(LIMPO + `return limpo(q('[data-total]').textContent)`) === reais(planos.base.preco));
    for (const r of planos.ramos) {
        await aba.vai(`${site.url}precos/?ramo=${r.id}`); await espera(150);
        const d = await aba.js(LIMPO + `return { total: limpo(q('[data-total]').textContent), linhas: qa('[data-linhas] .l').length, link: q('[data-assinar]').href, marcado: q('[data-ramos] [aria-pressed=true]').dataset.ramo }`);
        ok(`preço de ${r.id}`, d.total === reais(preco(r.modulos)), d.total); ok(`cupom de ${r.id} com uma linha por módulo`, d.linhas === r.modulos.length + 1, d.linhas); ok(`pedido de ${r.id} leva os módulos`, d.marcado === r.id && r.modulos.every(m => new URL(d.link).searchParams.get('modulos').split(',').includes(m)), d.link);
    }
    await aba.vai(`${site.url}precos/?ramo=escolas&modulos=escola,inventado`); await espera(150);
    let d = await aba.js(LIMPO + `const t = () => limpo(q('[data-total]').textContent), a = t(); q('input[value=contratos]').click(); await dorme(60); const b = t(), l = qa('[data-linhas] .l').length; q('input[value=escola]').click(); q('input[value=contratos]').click(); await dorme(60); return { a, b, l, c: t(), fala: q('[data-fala]').textContent, url: location.search }`);
    ok('endereço com módulo inventado é ignorado', d.a === reais(preco(['escola'])), d.a); ok('ligar um módulo soma', d.b === reais(preco(['escola', 'contratos'])) && d.l === 3, d.b); ok('desligar tudo volta à base', d.c === reais(planos.base.preco) && d.fala === 'Só o Financeiro.', d.c); ok('o endereço acompanha', d.url === '?ramo=escolas&modulos=', d.url);
    await aba.vai(site.url + 'precos/'); await espera(120); d = await aba.js(LIMPO + `return limpo(q('[data-total]').textContent)`); ok('a aba lembra do plano montado', d === reais(preco(planos.ramos[0].modulos)) || d === reais(planos.base.preco), d);
    await aba.vai(site.url + 'modulos/#patinacao'); await espera(150);
    d = await aba.js(LIMPO + `const antes = q('[data-sacola]').hidden; qa('[data-por]').filter(b => b.getAttribute('aria-pressed') === 'true').forEach(b => b.click()); q('[data-por=feira]').click(); q('[data-por=projetos]').click(); await dorme(60); return { visivel: !q('[data-sacola]').hidden, total: limpo(q('[data-sacola] .din').textContent), link: q('[data-sacola] a').href, topo: Math.round(q('#patinacao').getBoundingClientRect().top) }`);
    ok('módulos: a soma aparece', d.visivel && d.total === reais(preco(['feira', 'projetos'])), d.total); ok('módulos: o pedido leva os escolhidos', new URL(d.link).searchParams.get('modulos') === 'feira,projetos', d.link);
    await aba.vai(site.url); await espera(150);
    d = await aba.js(LIMPO + `const t = () => limpo(q('.caixa .sobrou .din').textContent), a = t(); q('.solto[data-id=luz]').click(); await dorme(80); const b = t(); q('.solto[data-id=luz]').click(); await dorme(80); const p = q('.janela-preco .din'); q('#monte [data-ramo=casa]').click(); await dorme(80); return { a, b, c: t(), casa: limpo(p.textContent) }`);
    ok('início: soma da mesa', d.a === 'R$ 1.061,27' && d.c === d.a, d.a); ok('início: tirar a conta de luz', d.b === 'R$ 1.272,50', d.b); ok('início: preço do ramo casa', d.casa === reais(preco(planos.ramos.find(r => r.id === 'casa').modulos)), d.casa);
    ok('preços sem erros', !aba.erros.length, aba.erros); await aba.fecha();
}

if (quer('contas')) {
    const aba = await nav.aba({ calmo: true }), CERTAS = { 'preco-de-venda': 'R$ 36,36', 'lucro-da-feira': 'R$ 395,91', maquininha: 'R$ 104,71', 'hora-de-trabalho': 'R$ 60,26', 'ponto-de-equilibrio': 'R$ 10.416,00', inadimplencia: 'R$ 9.072,00', meta: 'R$ 650,00' };
    for (const [id, valor] of Object.entries(CERTAS)) {
        await aba.vai(`${site.url}calculadoras/?${id}#${id}`); await espera(120);
        const d = await aba.js(LIMPO + `const c = q('[data-conta]:not([hidden])'); return { id: c.id, n: qa('[data-conta]:not([hidden])').length, v: limpo(c.querySelector('.grande').textContent), aberto: q('[data-calculos] [aria-pressed=true]').dataset.ramo }`);
        ok('conta ' + id, d.id === id && d.n === 1 && d.aberto === id && d.v === valor, JSON.stringify(d));
    }
    const muda = (conta, trocas) => aba.js(LIMPO + `q('[data-ramo="${conta}"]').click(); const c = document.getElementById('${conta}'); for (const [n, v] of Object.entries(${JSON.stringify(trocas)})) { const i = c.querySelector('[name=' + n + ']'); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); } await dorme(40); return { v: limpo(c.querySelector('.grande').textContent), escondido: c.querySelector('.grande').hidden, titulo: c.querySelector('.titulo-r').textContent, frase: limpo(c.querySelector('.frase').textContent) }`);
    let d = await muda('preco-de-venda', { custo: '1.234,56', taxa: '0', imposto: '0', despesas: '0', margem: '50' }); ok('valor digitado com ponto e vírgula', d.v === 'R$ 2.469,12', d.v);
    d = await muda('preco-de-venda', { margem: '99' }); ok('margem impossível explica o motivo', d.escondido && /não fecha/.test(d.titulo) && /99%/.test(d.frase), JSON.stringify(d));
    d = await muda('ponto-de-equilibrio', { custo: '42' }); ok('custo igual ao preço explica o motivo', d.escondido, d.titulo);
    d = await muda('lucro-da-feira', { vendas: '100', mercadoria: '680' }); ok('feira no prejuízo', /prejuízo/.test(d.titulo), d.titulo);
    d = await muda('lucro-da-feira', { vendas: '0', mercadoria: '0', perdas: '0', banca: '0' }); ok('feira zerada não quebra', !/NaN|∞/.test(d.v + d.frase), d.v + d.frase);
    d = await muda('hora-de-trabalho', { dias: '0' }); ok('zero dias não quebra', !/NaN|∞/.test(d.v + d.frase), d.v + d.frase);
    d = await muda('meta', { meses: '0' }); ok('zero meses não quebra', !/NaN|∞/.test(d.v + d.frase), d.v + d.frase);
    d = await muda('meta', { valor: '100', tenho: '500', meses: '3' }); ok('meta já cumprida', /já chegou/.test(d.titulo), d.titulo);
    d = await muda('maquininha', { taxa: '100' }); ok('taxa de 100% não quebra', !/NaN|∞|Infinity/.test(d.v + d.frase), d.v + d.frase);
    ok('calculadoras sem erros', !aba.erros.length, aba.erros); await aba.fecha();
}

if (quer('pedido')) {
    const PREENCHE = `const poe = (n, v) => { const i = q('[name=' + n + ']'); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); }; const manda = () => q('[data-form]').requestSubmit();`;
    const aba = await nav.aba(); await aba.vai(site.url + 'assinar/?ramo=escolas&modulos=escola'); await espera(200);
    let d = await aba.js(LIMPO + PREENCHE + `manda(); await dorme(50); const vazio = { nome: q('[data-erro=nome]').textContent, fone: q('[data-erro=telefone]').textContent, foco: document.activeElement.name }; poe('nome', 'Ana'); poe('telefone', '199'); poe('email', 'ana@'); manda(); await dorme(50); return { vazio, fone: q('[data-erro=telefone]').textContent, email: q('[data-erro=email]').textContent, total: limpo(q('[data-total]').textContent), mod: q('[name=modulos]').value }`);
    ok('pedido vazio aponta os campos', d.vazio.nome && d.vazio.fone && d.vazio.foco === 'nome', JSON.stringify(d.vazio)); ok('telefone e e-mail pela metade', d.fone && d.email); ok('resumo do plano pedido', d.total === reais(preco(['escola'])) && d.mod === 'escola', d.total);
    d = await aba.js(LIMPO + PREENCHE + `poe('telefone', '5511987654321'); const m = q('[name=telefone]').value; poe('telefone', '1133334444'); const fixo = q('[name=telefone]').value; poe('email', ''); q('[name=ramo]').value = 'casa'; q('[name=ramo]').dispatchEvent(new Event('change', { bubbles: true })); await dorme(30); const mod = q('[name=modulos]').value; poe('mensagem', 'Oi <b>x</b>'); manda(); await dorme(200); return { m, fixo, mod, titulo: q('.enviado h2').textContent, pre: limpo(q('.enviado pre').innerHTML), botao: q('.enviado button').textContent, foco: document.activeElement.className }`);
    ok('telefone com máscara', d.m === '(11) 98765-4321' && d.fixo === '(11) 3333-4444', d.m + ' ' + d.fixo); ok('módulos escolhidos à mão não mudam com o ramo', d.mod === 'escola', d.mod);
    ok('sem painel, mostra o pedido para copiar', /ainda não saiu/.test(d.titulo) && /Copiar/.test(d.botao) && /Financeiro, Escola/.test(d.pre) && d.pre.includes('&lt;b&gt;'), JSON.stringify(d)); ok('o foco vai para o resultado', /enviado/.test(d.foco), d.foco);
    await aba.vai(site.url + 'assinar/?ramo=comercio'); await espera(100); d = await aba.js(LIMPO + `const a = q('[name=modulos]').value; q('[name=ramo]').value = 'casa'; q('[name=ramo]').dispatchEvent(new Event('change', { bubbles: true })); await dorme(30); return [a, q('[name=modulos]').value]`);
    ok('o plano sugerido troca com o ramo', d[0] === planos.ramos[0].modulos.join() && d[1] === 'planejamento,mercado', d);

    // Com o painel ligado: um servidor de mentira responde como o SaaS.
    let resposta = [200, { ok: true, mensagem: 'Pedido recebido. Vamos falar com você para liberar o teste.' }], chegou = null;
    const painel = createServer((q, r) => { let c = ''; q.on('data', x => { c += x; }); q.on('end', () => { chegou = { url: q.url, tipo: q.headers['content-type'], aceita: q.headers.accept, dados: Object.fromEntries(new URLSearchParams(c)) }; if (!resposta) return q.socket.destroy(); r.writeHead(resposta[0], { 'content-type': 'application/json', 'access-control-allow-origin': q.headers.origin || '*' }); r.end(JSON.stringify(resposta[1])); }); }).listen(0, '127.0.0.1');
    await new Promise(r => painel.listening ? r() : painel.once('listening', r));
    const ligado = await sobe(pasta(), { painel: `http://127.0.0.1:${painel.address().port}`, whatsapp: '5500000000000' });
    const pede = async () => { await aba.vai(ligado.url + 'assinar/?ramo=servicos&modulos=contratos,projetos'); await espera(150); return aba.js(LIMPO + PREENCHE + `poe('nome', 'Ana Teste'); poe('empresa', 'Oficina'); poe('telefone', '19987654321'); poe('mensagem', 'Olá'); manda(); await dorme(900); return { titulo: q('.enviado h2')?.textContent, texto: q('.enviado p')?.textContent, geral: q('[data-geral]')?.textContent, zap: q('.enviado a')?.href, selo: q('[data-papel]').classList.contains('feito'), nome: q('[name=nome]')?.value, botao: q('[type=submit]')?.textContent }`); };
    d = await pede(); ok('pedido chega ao painel', d.titulo === 'Pedido recebido' && d.selo && chegou.url === '/saas/interesse', JSON.stringify(d));
    ok('campos combinados com o painel', chegou.dados.nome === 'Ana Teste' && chegou.dados.modulos === 'contratos,projetos' && chegou.dados.ramo === 'servicos' && chegou.dados.site === '' && chegou.dados.origem === 'assinar' && /urlencoded/.test(chegou.tipo) && /json/.test(chegou.aceita), JSON.stringify(chegou));
    ok('conversa do WhatsApp leva o pedido', d.zap.startsWith('https://wa.me/5500000000000?text=') && decodeURIComponent(d.zap).includes('Contratos, Projetos'), d.zap);
    resposta = [422, { ok: false, mensagem: 'Informe um telefone com DDD ou um e-mail válido.' }]; aba.erros.length = 0; d = await pede(); ok('recusa do painel aparece e nada se perde', /telefone com DDD/.test(d.geral) && d.nome === 'Ana Teste' && d.botao === 'Pedir o teste grátis', JSON.stringify(d));
    resposta = null; d = await pede(); ok('sem conexão, oferece o WhatsApp', /Não conseguimos/.test(d.titulo) && d.zap.includes('wa.me'), JSON.stringify(d));
    painel.closeAllConnections?.(); painel.close(); ligado.fecha(); await aba.fecha();
}

if (quer('resto')) {
    const aba = await nav.aba({ calmo: true });
    await aba.vai(site.url + 'ajuda/'); await espera(100);
    let d = await aba.js(LIMPO + `const b = q('[data-busca]'), poe = v => { b.value = v; b.dispatchEvent(new Event('input')); return qa('.grupo details').filter(x => x.offsetParent).length; }; const tudo = poe(''), acento = poe('conciliacao'), dois = poe('pix confira'), nada = poe('xylofone'), aviso = !q('[data-nada]').hidden, volta = poe(''); return { tudo, acento, dois, nada, aviso, volta }`);
    ok('ajuda: busca sem acento', d.acento > 0 && d.acento < d.tudo, JSON.stringify(d)); ok('ajuda: duas palavras', d.dois > 0 && d.dois < 4, d.dois); ok('ajuda: nada encontrado avisa', d.nada === 0 && d.aviso && d.volta === d.tudo);
    await aba.vai(site.url + 'ajuda/#esqueci-a-senha'); await espera(100); ok('ajuda: link abre a pergunta', await aba.js(`return document.getElementById('esqueci-a-senha').open`));
    await aba.vai(site.url + 'contadores/'); await espera(100);
    d = await aba.js(LIMPO + `const s = () => qa('.livro .sobrou .din').map(e => limpo(e.textContent)), a = s(); q('[data-ramo=caixa]').click(); await dorme(50); return { a, b: s(), itens: qa('.livro li').length }`); ok('contadores: caixa e competência', d.a.join() === 'R$ 1.000,00,R$ 0,00' && d.b.join() === '-R$ 800,00,R$ 1.800,00' && d.itens === 3, JSON.stringify(d));
    await aba.vai(site.url + 'seguranca/'); await espera(300); d = await aba.js(LIMPO + `const n = () => qa('.gaveta.aberta').length, a = n(); qa('.gaveta button')[3].click(); const b = [n(), qa('.gaveta button')[3].getAttribute('aria-expanded')]; qa('.gaveta button')[3].click(); return { a, b, c: n() }`); ok('segurança: uma gaveta por vez', d.a === 1 && d.b[0] === 1 && d.b[1] === 'true' && d.c === 0, JSON.stringify(d));
    for (const [r, teste] of [['comercio-e-feira/', `const a = limpo(q('.legenda-objeto .din').textContent); qa('[data-fiado] button').find(b => b.getAttribute('aria-pressed') !== 'true').click(); await dorme(40); return a !== limpo(q('.legenda-objeto .din').textContent)`], ['servicos-e-autonomos/', `q('[data-carimbar]').click(); await dorme(80); return limpo(q('.legenda-objeto .din').textContent) === 'R$ 480,00'`], ['escolas-e-cursos/', `const a = q('[data-resumo]').textContent; qa('[data-chamada] button')[0].click(); await dorme(40); return a !== q('[data-resumo]').textContent`], ['transporte-e-entregas/', `const i = q('[data-frete] input'), poe = async v => { i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); await dorme(40); return q('[data-frase]').textContent + ' ' + limpo(q('.legenda-objeto .din').textContent); }; return (await poe(5900)) === 'Sobra R$ 55,29' && (await poe(5000)) === 'Falta R$ 736,71' && /Abaixo do piso/.test(q('[data-recado]').textContent) && (await poe(6600)) === 'Sobra R$ 671,29'`], ['restaurante-e-alimentacao/', `const v = () => limpo(q('.legenda-objeto .din').textContent), c = qa('.cadeira'); c.filter(b => b.getAttribute('aria-pressed') === 'true').forEach(b => b.click()); await dorme(750); const um = v(); c.filter(b => b.getAttribute('aria-pressed') !== 'true').slice(0, 3).forEach(b => b.click()); await dorme(750); const quatro = v(); q('[data-servico]').click(); await dorme(750); return um === 'R$ 349,80' && quatro === 'R$ 87,45' && v() === 'R$ 79,50'`], ['contabilidade/', `const n = qa('[data-radar] button'); n[2].click(); await dorme(60); return q('[data-atingidos]').textContent === '4' && qa('.fichas .atinge').length === 4 && n.filter(b => b.getAttribute('aria-pressed') === 'true').length === 1`], ['casa-e-familia/', `const a = limpo(q('[data-mes-casa] .din').textContent), i = q('[data-mes-casa] input'); i.value = i.max; i.dispatchEvent(new Event('input', { bubbles: true })); await dorme(40); return a !== limpo(q('[data-mes-casa] .din').textContent)`]]) { await aba.vai(site.url + r); await espera(150); ok(r + ' objeto responde', await aba.js(LIMPO + teste)); }
    ok('sem erros com movimento reduzido', !aba.erros.length, aba.erros); await aba.fecha();

    // Teclado: menu Para quem, Escape e foco visível.
    const t = await nav.aba(); await t.vai(site.url); await espera(300); await t.tecla('Tab'); ok('Tab: primeiro o atalho para o conteúdo', await t.js(`return document.activeElement.className`) === 'pular');
    await t.js(`document.querySelector('.menu-ramos > button').focus()`); await t.tecla('Enter'); await espera(80); ok('Enter abre o menu de ramos', await t.js(`return document.querySelector('.menu-ramos > button').getAttribute('aria-expanded')`) === 'true'); await t.tecla('Escape'); ok('Escape fecha', await t.js(`return document.querySelector('.menu-ramos > button').getAttribute('aria-expanded')`) === 'false'); await t.fecha();
    const m = await nav.aba({ w: 390, h: 800, celular: true }); await m.vai(site.url + 'modulos/'); await espera(200); d = await m.js(LIMPO + `q('.abre-menu').click(); await dorme(700); const v = getComputedStyle(q('.menu')).visibility, t = q('.abre-menu').textContent; q('.abre-menu').click(); return { v, t, solto: document.body.style.overflow }`); ok('celular: menu abre e fecha', d.v === 'visible' && d.t === 'Fechar' && d.solto === '', JSON.stringify(d));
    d = await m.js(LIMPO + `q('.abre-menu').click(); await dorme(60); const foco = !!document.activeElement.closest('.menu'), preso = q('main').inert; document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); await dorme(60); return { foco, preso, volta: document.activeElement.className, livre: !q('main').inert }`); ok('celular: menu aberto tira a página do teclado', d.foco && d.preso && d.livre && /abre-menu/.test(d.volta), JSON.stringify(d)); await m.fecha();
    // A pilha de moedas para abaixo dos botões e do contador.
    for (const [w, h] of [[1366, 768], [1140, 800], [390, 844]]) for (const calmo of [false, true]) {
        const p = await nav.aba({ w, h, calmo, celular: w < 700 }); await p.vai(site.url + 'precos/'); for (let i = 0; i < 3; i++) { await p.js(`document.querySelector('.fim').scrollIntoView({ block: 'end', behavior: 'instant' }); return 1`); await espera(300); } await espera(calmo ? 300 : 7000);
        d = await p.js(`const c = document.querySelector('.fim .moedas'), k = c.getContext('2d'), R = c.getBoundingClientRect(), e = c.width / R.width, b = document.querySelector('.fim-texto').getBoundingClientRect(), t = k.getImageData(0, 0, c.width, Math.floor((b.bottom - R.top) * e)).data, f = k.getImageData(0, c.height - 30, c.width, 30).data, n = x => { let s = 0; for (let i = 3; i < x.length; i += 4) if (x[i] > 40) s++; return s; }; return { texto: n(t), fundo: n(f) }`);
        ok(`moedas abaixo do texto em ${w}${calmo ? ' sem movimento' : ''}`, d.texto < 1500 && d.fundo > 1000, JSON.stringify(d)); await p.fecha();
    }
    const s = await nav.aba({ semJs: true }); await s.vai(site.url); await espera(400); await s.cdp('Emulation.setScriptExecutionDisabled', { value: false }); ok('sem JavaScript o texto e a mesa aparecem', await s.js(`return !document.documentElement.classList.contains('js') && getComputedStyle(document.querySelector('.mesa')).visibility === 'visible' && document.querySelectorAll('.portas a').length === 7`)); await s.fecha();
}

await nav.fechar(); site.fecha();
console.log(`${certos} certos, ${ruins.length} com problema`); process.exit(ruins.length ? 1 : 0);
