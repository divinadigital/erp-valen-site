// Contadores (troca de regime), segurança (gavetas) e ajuda (busca).
import { $, $$, parado, espera, rolaDinheiro, desliza, escolhe, aoVer } from './comum.js';

/* Contadores: os mesmos lançamentos mudam de mês conforme o regime. */
const regime = $('[data-regime]');
if (regime) {
    const meses = Object.fromEntries($$('[data-mes]', regime).map(m => [m.dataset.mes, m])), frase = $('[data-frase]', regime), itens = $$('li[data-id]', regime);
    const total = m => $$('li', m).reduce((s, l) => s + +l.dataset.valor, 0);
    for (const m of Object.values(meses)) $('.sobrou .din', m).dataset.n = total(m);
    let mexeu = false;
    const vai = r => {
        desliza(regime, 'li[data-id]', () => itens.forEach(l => $('ul', meses[l.dataset[r]]).append(l)), 620);
        for (const m of Object.values(meses)) rolaDinheiro($('.sobrou .din', m), total(m));
        frase.textContent = r === 'caixa' ? 'Cada valor fica no mês em que o dinheiro se mexeu. A soma dos dois meses é a mesma.' : 'Cada valor fica no mês em que aconteceu. A soma dos dois meses é a mesma.';
    };
    const marca = escolhe($('.escolhe', regime), r => { mexeu = true; vai(r); });
    if (!parado) aoVer(regime, async () => { await espera(900); if (!mexeu) { marca('caixa'); vai('caixa'); } }, .7);   // mostra uma vez que dá para trocar
}

/* Segurança: uma gaveta aberta por vez. */
const arquivo = $('[data-arquivo]');
if (arquivo) {
    const gavetas = $$('.gaveta', arquivo), fala = $('[data-fala]'); let mexeu = false;
    const abre = g => {
        const vai = !g.classList.contains('aberta');
        gavetas.forEach(o => { const a = o === g && vai; o.classList.toggle('aberta', a); $('button', o).setAttribute('aria-expanded', a); });
        fala.textContent = vai ? `${$('.etiqueta', g).textContent} abre só a própria gaveta. As outras três continuam fechadas.` : 'Todas fechadas.';
    };
    gavetas.forEach(g => $('button', g).addEventListener('click', () => { mexeu = true; abre(g); }));
    espera(parado ? 0 : 900).then(() => { if (!mexeu) abre(gavetas[1]); });
}

/* Ajuda: filtra enquanto digita, sem ligar para acento. */
const busca = $('[data-busca]');
if (busca) {
    const limpa = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), grupos = $$('.grupo'), perguntas = $$('.grupo details'), textos = new Map(perguntas.map(d => [d, limpa(d.textContent)])), achou = $('[data-achou]'), nada = $('[data-nada]');
    const pinta = palavras => {
        if (!('highlights' in CSS)) return; CSS.highlights.delete('busca'); if (!palavras.length) return;
        const faixas = [];
        for (const d of perguntas.filter(d => !d.hidden)) {
            const anda = document.createTreeWalker(d, NodeFilter.SHOW_TEXT);
            while (anda.nextNode()) { const no = anda.currentNode, t = [...no.data].map(limpa).join(''); if (t.length !== no.data.length) continue; for (const p of palavras) for (let i = t.indexOf(p); i >= 0; i = t.indexOf(p, i + p.length)) { const f = new Range(); f.setStart(no, i); f.setEnd(no, i + p.length); faixas.push(f); } }
        }
        if (faixas.length) CSS.highlights.set('busca', new Highlight(...faixas));
    };
    const filtra = () => {
        const palavras = limpa(busca.value).split(/\s+/).filter(p => p.length > 1); let n = 0;
        for (const d of perguntas) { d.hidden = !palavras.every(p => textos.get(d).includes(p)); n += !d.hidden; }
        grupos.forEach(g => { g.hidden = !$$('details', g).some(d => !d.hidden); }); nada.hidden = n > 0;
        achou.textContent = palavras.length ? (n ? `${n} ${n === 1 ? 'resposta' : 'respostas'}` : '') : '';
        if (palavras.length && n > 0 && n <= 2) perguntas.filter(d => !d.hidden).forEach(d => { d.open = true; }); pinta(palavras);
    };
    busca.addEventListener('input', filtra);
    const q = new URLSearchParams(location.search).get('q'); if (q) { busca.value = q; filtra(); }
    const abreHash = () => { const d = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null; if (d?.matches('details')) { d.open = true; d.scrollIntoView({ block: 'center' }); } };
    abreHash(); addEventListener('hashchange', abreHash);
}
