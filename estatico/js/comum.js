// Pequenas peças que as páginas dividem.
export const $ = (s, raiz = document) => raiz.querySelector(s);
export const $$ = (s, raiz = document) => [...raiz.querySelectorAll(s)];
export const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const DADOS = JSON.parse($('#dados').textContent);
export const espera = ms => new Promise(r => setTimeout(r, ms));
export const reais = n => (n < -.004 ? '-' : '') + 'R$\u00a0' + Math.abs(n).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Escreve um valor com os centavos destacados. */
export function poeDinheiro(el, n) {
    const [r, c] = reais(n).split(','), i = document.createElement('i');
    i.textContent = ',' + c; el.replaceChildren(r, i); el.dataset.n = n;
}
/** O valor anda do que estava para o novo; os centavos chegam por último. */
export function rolaDinheiro(el, ate, tempo = 620) {
    const de = +(el.dataset.n || 0); cancelAnimationFrame(el._quadro);
    if (parado || Math.abs(de - ate) < .005) return poeDinheiro(el, ate);
    const inicio = performance.now();
    const passo = agora => { const t = Math.min(1, (agora - inicio) / tempo), k = 1 - (1 - t) ** 4; poeDinheiro(el, t < 1 ? Math.round((de + (ate - de) * k) * 100) / 100 : ate); if (t < 1) el._quadro = requestAnimationFrame(passo); };
    el._quadro = requestAnimationFrame(passo);
}
/** Mudou a lista: quem ficou desliza para o lugar novo. */
export function desliza(raiz, seletor, muda, tempo = 420) {
    const antes = new Map($$(seletor, raiz).map(e => [e.dataset.id, e.getBoundingClientRect()])); muda();
    if (parado) return;
    for (const e of $$(seletor, raiz)) {
        const a = antes.get(e.dataset.id), d = e.getBoundingClientRect();
        if (!a) e.animate([{ opacity: 0, transform: 'translateY(.8rem) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: tempo, easing: 'cubic-bezier(.34,1.45,.64,1)' });
        else if (Math.abs(a.left - d.left) + Math.abs(a.top - d.top) > 1) e.animate([{ transform: `translate(${a.left - d.left}px,${a.top - d.top}px)` }, { transform: 'none' }], { duration: tempo, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
}
/** Roda uma vez, quando o elemento aparece. */
export function aoVer(el, fn, quanto = .35) { const o = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { o.disconnect(); fn(); } }, { threshold: quanto }); o.observe(el); }
export const modulo = id => id === DADOS.base.id ? DADOS.base : DADOS.modulos.find(m => m.id === id);
export const soma = ids => DADOS.base.preco + ids.reduce((s, id) => s + (modulo(id)?.preco || 0), 0);
export const linkAssinar = (ramo, ids) => new URL(`assinar/?ramo=${ramo}&modulos=${ids.join(',')}`, raizDoSite()).href;
export const raizDoSite = () => new URL($('.topo .marca').getAttribute('href'), location.href).href;

/** Botões de escolha com a marca que desliza até o escolhido. */
export function escolhe(grupo, aoMudar) {
    const marca = document.createElement('span'); marca.className = 'marca-escolha'; marca.setAttribute('aria-hidden', 'true'); grupo.prepend(marca);
    const vai = () => { const b = $('[aria-pressed=true]', grupo); marca.style.opacity = b ? 1 : 0; if (b) { marca.style.width = b.offsetWidth + 'px'; marca.style.height = b.offsetHeight + 'px'; marca.style.transform = `translate(${b.offsetLeft}px,${b.offsetTop}px)`; } };
    grupo.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; marcaRamo(b.dataset.ramo); aoMudar(b.dataset.ramo); });
    const marcaRamo = id => { $$('button', grupo).forEach(b => b.setAttribute('aria-pressed', b.dataset.ramo === id)); vai(); };
    new ResizeObserver(vai).observe(grupo); document.fonts?.ready.then(vai); vai();
    return marcaRamo;
}
