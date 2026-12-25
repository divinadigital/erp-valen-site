// Montar o plano: lista de módulos (página Módulos) e cupom que imprime (página Preços).
import { $, $$, parado, espera, rolaDinheiro, DADOS, modulo, soma, linkAssinar, escolhe } from './comum.js';

const url = new URLSearchParams(location.search), conhecido = id => DADOS.modulos.some(m => m.id === id);
const lembra = v => { try { if (v) sessionStorage.setItem('plano', JSON.stringify(v)); return JSON.parse(sessionStorage.getItem('plano')); } catch { return null; } };
const nomes = ids => ids.map(id => modulo(id).nome).join(', ').replace(/, ([^,]*)$/, ' e $1');

/* ------------------------------------------------------------ módulos */
const sacola = $('[data-sacola]');
if (sacola) {
    let { ramo = 'outro', ids = [] } = lembra() || {}; ids = ids.filter(conhecido);
    const botoes = $$('[data-por]'), total = $('.din', sacola); total.dataset.n = DADOS.base.preco;
    const pinta = () => {
        botoes.forEach(b => { const tem = ids.includes(b.dataset.por); b.setAttribute('aria-pressed', tem); b.textContent = tem ? 'No plano' : 'Pôr no plano'; b.closest('.peca').classList.toggle('no-plano', tem); });
        sacola.hidden = !ids.length; $('[data-quais]', sacola).textContent = `${DADOS.base.nome} mais ${ids.length === 1 ? modulo(ids[0]).nome : ids.length + ' módulos'}`;
        rolaDinheiro(total, soma(ids)); $('[data-assinar]', sacola).href = linkAssinar(ramo, ids);
    };
    botoes.forEach(b => b.addEventListener('click', () => { const id = b.dataset.por; ids = ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id]; lembra({ ramo, ids }); pinta(); }));
    pinta();

    // Com o ponteiro em cima da linha, a tela do módulo acompanha.
    const espia = $('.espia'), foto = $('img', espia);
    if (!parado && matchMedia('(hover:hover) and (min-width:1081px)').matches) {
        let x = 0, y = 0, ax = 0, ay = 0, quadro = 0;
        const anda = () => { ax += (x - ax) * .16; ay += (y - ay) * .16; espia.style.transform = `translate(${ax}px,${ay}px) rotate(${Math.max(-9, Math.min(9, (x - ax) * .06))}deg)`; quadro = espia.classList.contains('ve') || Math.abs(x - ax) > .5 ? requestAnimationFrame(anda) : 0; };
        $('.pecas').addEventListener('pointermove', e => {
            const p = e.target.closest('.peca'), f = p?.dataset.foto, livre = !e.target.closest('button');
            x = Math.min(e.clientX + 34, innerWidth - 250); y = Math.max(80, Math.min(e.clientY - 200, innerHeight - 440));
            if (f && livre) { if (foto.getAttribute('src') !== f) foto.src = f; if (!espia.classList.contains('ve')) { ax = x; ay = y + 40; } }
            espia.classList.toggle('ve', !!f && livre); if (!quadro) quadro = requestAnimationFrame(anda);
        });
        $('.pecas').addEventListener('pointerleave', () => espia.classList.remove('ve'));
    }
}

/* ------------------------------------------------------------- preços */
const monta = $('[data-monta]');
if (monta) {
    const chaves = $$('.chaves input[value]', monta).filter(c => conhecido(c.value)), linhas = $('[data-linhas]', monta), total = $('[data-total]', monta), barra = $('.grande-b', monta), fala = $('[data-fala]', monta);
    let ramo = 'outro'; barra.dataset.n = DADOS.base.preco; total.dataset.n = DADOS.base.preco;
    const imprime = async id => {
        const m = modulo(id), l = document.createElement('span'), n = document.createElement('span'), v = document.createElement('span');
        l.className = 'l nova'; l.dataset.id = id; n.textContent = m.nome.toUpperCase(); v.textContent = m.preco + ',00'; l.append(n, v); linhas.append(l);
        if (!parado) { const a = l.offsetHeight; await l.animate([{ height: 0, opacity: 0 }, { height: a + 'px', opacity: 1 }], { duration: 300, easing: 'steps(6)' }).finished; }
        l.classList.remove('nova');
    };
    const risca = async id => {
        const l = $(`[data-id="${id}"]`, linhas); if (!l || l.dataset.sai) return; l.dataset.sai = 1; l.classList.add('riscada');
        if (!parado) { await espera(260); const a = l.offsetHeight; await l.animate([{ height: a + 'px', opacity: 1 }, { height: 0, opacity: 0 }], { duration: 240, easing: 'cubic-bezier(.4,0,.2,1)' }).finished; }
        l.remove();
    };
    let mexeu = false;   // sem uma escolha da pessoa, nada fica guardado
    const soTotal = () => {
        const ids = chaves.filter(c => c.checked).map(c => c.value), v = soma(ids);
        rolaDinheiro(total, v); rolaDinheiro(barra, v); fala.textContent = ids.length ? `${DADOS.base.nome}, ${nomes(ids)}.` : 'Só o Financeiro.';
        $$('[data-assinar]', monta).forEach(a => { a.href = linkAssinar(ramo, ids); }); if (mexeu) { lembra({ ramo, ids }); history.replaceState(null, '', `?ramo=${ramo}&modulos=${ids.join(',')}`); }
    };
    const muda = c => { c.checked ? imprime(c.value) : risca(c.value); soTotal(); };
    const poe = async quer => { const agora = ramo; for (const c of chaves.filter(c => c.checked !== quer.includes(c.value))) { if (ramo !== agora) return; c.checked = !c.checked; muda(c); if (!parado) await espera(120); } soTotal(); };
    const marca = escolhe($('[data-ramos]'), id => { mexeu = true; ramo = id; poe(DADOS.ramos.find(r => r.id === id).modulos); });
    chaves.forEach(c => c.addEventListener('change', () => { mexeu = true; muda(c); }));
    $$('[data-abre-ramo]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); mexeu = true; ramo = a.dataset.abreRamo; marca(ramo); monta.scrollIntoView({ behavior: parado ? 'auto' : 'smooth', block: 'start' }); poe(DADOS.ramos.find(r => r.id === ramo).modulos); }));

    const guardado = lembra(), pedido = url.get('ramo');
    if (DADOS.ramos.some(r => r.id === pedido)) { mexeu = true; ramo = pedido; marca(ramo); poe(url.has('modulos') ? url.get('modulos').split(',').filter(conhecido) : DADOS.ramos.find(r => r.id === ramo).modulos); }
    else if (guardado?.ids) { mexeu = true; ramo = guardado.ramo; marca(ramo); poe(guardado.ids.filter(conhecido)); }
    else { ramo = 'comercio'; marca(ramo); poe(DADOS.ramos[0].modulos); }
}
