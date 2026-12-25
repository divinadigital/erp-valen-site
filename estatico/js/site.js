// Em toda página: menu, cena do celular, moedas do fim.
import { $, $$, parado, aoVer } from './comum.js';
import { moedas } from './moedas.js';

const topo = $('.topo'), menu = $('.menu'), abre = $('.abre-menu'), ramos = $('.menu-ramos > button');
// Com o menu aberto, o resto da página sai do caminho do teclado e do leitor de tela.
const atras = [...document.body.children].filter(e => e !== topo && !e.contains(topo) && !/SCRIPT|STYLE/.test(e.tagName));
const abreMenu = a => { topo.classList.toggle('aberto', a); abre.setAttribute('aria-expanded', a); abre.firstElementChild.textContent = a ? 'Fechar' : 'Menu'; document.body.style.overflow = a ? 'hidden' : ''; atras.forEach(e => { e.inert = a; }); (a ? $('a', menu) : abre).focus({ preventScroll: true }); };
abre.addEventListener('click', () => abreMenu(!topo.classList.contains('aberto')));
addEventListener('pageshow', e => { if (e.persisted && topo.classList.contains('aberto')) abreMenu(false); });
matchMedia('(min-width:1081px)').addEventListener('change', e => { if (e.matches && topo.classList.contains('aberto')) abreMenu(false); });
const mostraRamos = v => ramos.setAttribute('aria-expanded', v);
ramos.addEventListener('click', () => mostraRamos(ramos.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', e => { if (!e.target.closest('.menu-ramos')) mostraRamos(false); });
$('.menu-ramos').addEventListener('focusout', e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) mostraRamos(false); });
document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (topo.classList.contains('aberto')) abre.click(); if (ramos.getAttribute('aria-expanded') === 'true') { mostraRamos(false); ramos.focus(); } });

// A pílula do menu acompanha o ponteiro.
const pilula = $('.menu-pilula');
menu.addEventListener('pointerover', e => { const a = e.target.closest('.menu > a, .menu-ramos > button'); if (!a || e.pointerType === 'touch') return; const m = menu.getBoundingClientRect(), r = a.getBoundingClientRect(), nova = pilula.style.opacity !== '1'; if (nova) pilula.style.transition = 'opacity .2s'; Object.assign(pilula.style, { width: r.width + 'px', height: r.height + 'px', transform: `translate(${r.left - m.left}px,${r.top - m.top}px)`, opacity: 1 }); if (nova) requestAnimationFrame(() => { pilula.style.transition = ''; }); });
menu.addEventListener('pointerleave', () => { pilula.style.opacity = 0; });

// Cena: o passo que está no meio da tela manda no celular.
for (const c of $$('[data-cena]')) {
    const passos = $$('[data-passo]', c), fotos = $$('.fone-tela img', c), pontos = $$('.cena-pontos i', c);
    const vai = n => { passos.forEach((p, i) => p.classList.toggle('agora', i === n)); fotos.forEach((f, i) => { f.classList.toggle('antes', i < n); f.classList.toggle('depois', i > n); }); pontos.forEach((p, i) => p.classList.toggle('agora', i === n)); };
    vai(0); const o = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) vai(+e.target.dataset.passo); }, { rootMargin: '-48% 0px -48% 0px' });
    passos.forEach(p => o.observe(p));
}

// O objeto do ramo cresce da porta clicada até o topo da página dele.
if (!parado) document.addEventListener('click', e => { const porta = e.target.closest?.('.porta'); if (porta) $('.objeto', porta).style.viewTransitionName = 'objeto'; });

const fim = $('.fim'); if (fim) aoVer(fim, () => moedas($('.moedas', fim), $('[data-moedas]', fim)), .15);
