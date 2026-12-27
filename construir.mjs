// Gera o site em ./publico. Sem dependências.
//   node construir.mjs            gera
//   node construir.mjs --servir   gera, abre em http://localhost:4173 e refaz quando um arquivo muda
import { readFileSync, writeFileSync, mkdirSync, readdirSync, cpSync, existsSync, watch } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';

const AQUI = import.meta.dirname, SAIDA = join(AQUI, 'publico');

/** `troca` muda dados de site.json só nesta geração (os testes usam). */
export async function construir({ saida = SAIDA, troca = {} } = {}) {
    const carimbo = '?c=' + Date.now(), traz = f => import(pathToFileURL(join(AQUI, f)).href + carimbo);
    const planos = JSON.parse(readFileSync(join(AQUI, 'dados/planos.json'), 'utf8')), site = { ...JSON.parse(readFileSync(join(AQUI, 'dados/site.json'), 'utf8')), ...troca };
    planos.modulos = planos.modulos.filter(m => !(site.modulos_em_espera || []).includes(m.id));
    const { moldura } = await traz('moldura.mjs');
    const paginas = [];
    for (const f of readdirSync(join(AQUI, 'paginas')).filter(f => f.endsWith('.mjs')).sort()) {
        const p = (await traz('paginas/' + f)).default, r = typeof p === 'function' ? p({ planos, site }) : p;
        paginas.push(...[r].flat());
    }
    mkdirSync(saida, { recursive: true });   // só grava por cima; na publicação a pasta nasce vazia
    cpSync(join(AQUI, 'estatico'), join(saida, 'estatico'), { recursive: true });

    const versao = f => { const c = join(AQUI, f); return existsSync(c) ? '?v=' + createHash('sha1').update(readFileSync(c)).digest('hex').slice(0, 8) : ''; };
    const rotas = new Set(paginas.map(p => p.rota)), quebrados = [], base = new URL(site.endereco).pathname;
    for (const p of paginas) {
        const raiz = p.rota === '404.html' ? base : '../'.repeat((p.rota.match(/\//g) || []).length) || './';
        const html = moldura(p, { planos, site, paginas }).replace(/"~\/([^"]*)"/g, (_, alvo) => {
            const limpo = alvo.replace(/[?#].*$/, '');
            if (limpo.startsWith('estatico/')) { if (!existsSync(join(AQUI, limpo))) quebrados.push(p.rota + ' usa ' + limpo); return `"${raiz}${alvo}${/\.(css|js)$/.test(limpo) ? versao(limpo) : ''}"`; }
            if (!rotas.has(limpo)) quebrados.push((p.rota || 'início') + ' aponta para ' + (limpo || '/'));
            return `"${raiz}${alvo}"`;
        });
        const destino = join(saida, p.rota.endsWith('.html') ? p.rota : p.rota + 'index.html');
        mkdirSync(dirname(destino), { recursive: true }); writeFileSync(destino, html);
    }
    if (quebrados.length && !process.env.RASCUNHO) throw new Error('Links quebrados:\n  ' + quebrados.join('\n  '));

    const publicas = paginas.filter(p => p.rota !== '404.html' && !p.escondida);
    writeFileSync(join(saida, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + publicas.map(p => `  <url><loc>${site.endereco}${p.rota}</loc></url>`).join('\n') + '\n</urlset>\n');
    writeFileSync(join(saida, 'robots.txt'), site.aparecer_no_google ? `User-agent: *\nAllow: /\nSitemap: ${site.endereco}sitemap.xml\n` : 'User-agent: *\nDisallow: /\n');
    writeFileSync(join(saida, '.nojekyll'), '');
    return paginas.length;
}

const TIPO = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.xml': 'application/xml', '.txt': 'text/plain', '.json': 'application/json' };
export function servir(porta = 4173, pasta = SAIDA) {
    return createServer((q, r) => {
        let c = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (c.endsWith('/')) c += 'index.html';
        const f = join(pasta, c), ok = f.startsWith(pasta) && existsSync(f) && extname(f);
        r.writeHead(ok ? 200 : 404, { 'content-type': TIPO[ok ? extname(f) : '.html'] || 'application/octet-stream', 'cache-control': 'no-store' });
        r.end(readFileSync(ok ? f : join(pasta, '404.html')));
    }).listen(porta, '127.0.0.1');
}

if (process.argv[1] && import.meta.filename === process.argv[1]) {
    console.log(await construir(), 'páginas em ./publico');
    if (process.argv.includes('--servir')) {
        servir(); console.log('http://localhost:4173'); let espera;
        watch(AQUI, { recursive: true }, (_, f) => { if (!f || /^(publico|\.git)/.test(f)) return; clearTimeout(espera); espera = setTimeout(() => construir().then(n => console.log('refeito:', n), e => console.error(e.message)), 200); });
    }
}
