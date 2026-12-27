import { $, $$, parado, espera, poeDinheiro, rolaDinheiro, desliza, aoVer, DADOS, soma, linkAssinar, escolhe } from './comum.js';

/* ------------------------------------------------------------ a mesa */
const mesa = $('[data-mesa]');
if (mesa) {
    const caixa = $('.caixa', mesa), lista = $('ol', caixa), total = $('.sobrou .din', caixa), papeis = $$('.solto', mesa);
    const linhas = new Map($$('li', lista).map(l => [l.dataset.id, l])), dentro = new Set(papeis.map(p => p.dataset.id));
    let mexeu = false, z = 6;

    const conta = () => rolaDinheiro(total, papeis.reduce((s, p) => s + (dentro.has(p.dataset.id) ? +p.dataset.valor : 0), 0));
    const lugar = (p, lancado) => {
        p.setAttribute('aria-pressed', lancado); p.classList.toggle('lancado', lancado); p.style.zIndex = lancado ? '' : ++z;
        if (!parado && (p._x || p._y)) p.animate([{ translate: `${p._x}px ${p._y}px` }, { translate: '0 0' }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' });
        p.style.translate = ''; p._x = p._y = 0;
    };

    /** O papel é lido, o valor voa para a folha, o carimbo bate e ele vai para trás da folha. */
    const lanca = async p => {
        const id = p.dataset.id, linha = linhas.get(id);
        if (dentro.has(id)) return;
        dentro.add(id);
        if (parado) { lista.append(linha); lugar(p, true); return conta(); }

        p.classList.add('lendo'); await espera(300); p.classList.remove('lendo');
        if (!dentro.has(id)) return;
        desliza(lista, 'li', () => lista.append(linha));
        linha.animate([{ opacity: 0 }, { opacity: 0 }], 430);

        const valor = $('.din', linha), m = mesa.getBoundingClientRect(), a = p.getBoundingClientRect(), b = valor.getBoundingClientRect(), voa = document.createElement('b');
        voa.className = +p.dataset.valor < 0 ? 'voa sai' : 'voa'; voa.textContent = valor.textContent; mesa.append(voa);
        const x0 = a.left - m.left + a.width / 2 - voa.offsetWidth / 2, y0 = a.top - m.top + a.height / 2 - 16, x1 = b.right - m.left - voa.offsetWidth + 12, y1 = b.top - m.top - 4;
        await voa.animate([
            { transform: `translate(${x0}px,${y0}px) scale(.6)`, opacity: 0 },
            { transform: `translate(${x0}px,${y0 - 26}px) scale(1.12)`, opacity: 1, offset: .3, easing: 'cubic-bezier(.5,0,.3,1)' },
            { transform: `translate(${x1}px,${y1}px) scale(.94)`, opacity: 1 }], { duration: 470, fill: 'forwards' }).finished;
        voa.remove();
        if (dentro.has(id)) { lugar(p, true); conta(); }
    };
    const tira = p => {
        if (!dentro.delete(p.dataset.id)) return;
        desliza(lista, 'li', () => linhas.get(p.dataset.id).remove()); lugar(p, false); conta();
    };

    lista.addEventListener('click', e => {
        const l = e.target.closest('li'); if (!l) return;
        const p = papeis.find(p => p.dataset.id === l.dataset.id); mexeu = true; tira(p); p.focus({ preventScroll: true });
    });
    const sobreFolha = e => { const b = caixa.getBoundingClientRect(); return e.clientX > b.left && e.clientX < b.right && e.clientY > b.top && e.clientY < b.bottom; };
    for (const p of papeis) {
        let de = null, andou = 0;
        p.addEventListener('pointerdown', e => { if (e.button) return; mexeu = true; de = { x: e.clientX, y: e.clientY }; andou = 0; p.setPointerCapture(e.pointerId); });
        p.addEventListener('pointermove', e => {
            if (!de) return;
            p._x = e.clientX - de.x; p._y = e.clientY - de.y; andou = Math.max(andou, Math.hypot(p._x, p._y));
            if (andou < 6) return;
            p.classList.add('pega'); p.style.translate = `${p._x}px ${p._y}px`; caixa.classList.toggle('recebe', sobreFolha(e));
        });
        const solta = e => {
            if (!de) return;
            de = null; p.classList.remove('pega'); caixa.classList.remove('recebe');
            const lancado = dentro.has(p.dataset.id), toque = andou < 6;
            if (e.type === 'pointercancel') return lugar(p, lancado);
            const quer = toque ? !lancado : sobreFolha(e);       // tocar troca; arrastar vale onde soltou
            if (quer === lancado) return lugar(p, lancado);
            quer ? lanca(p) : tira(p);
        };
        p.addEventListener('pointerup', solta); p.addEventListener('pointercancel', solta);
        p.addEventListener('click', e => { if (e.detail) return; mexeu = true; dentro.has(p.dataset.id) ? tira(p) : lanca(p); });   // teclado
    }

    if (!parado) {
        // Uma vez só, na chegada: os papéis caem na mesa e vão sendo lançados. Quem mexer primeiro assume.
        dentro.clear(); lista.replaceChildren(); poeDinheiro(total, 0);
        papeis.forEach(p => { p.classList.remove('lancado'); p.setAttribute('aria-pressed', false); });
        mesa.classList.add('pronta');
        papeis.forEach((p, i) => p.animate([{ translate: `${(i - 2) * 40}px -48rem`, rotate: `${(i % 2 ? 1 : -1) * 50}deg` }, { translate: '0 0' }], { duration: 780, delay: 120 + i * 90, easing: 'cubic-bezier(.2,.9,.3,1.1)', fill: 'backwards' }));
        (async () => { await espera(1650); for (const p of papeis) { if (mexeu) return; lanca(p); await espera(720); } })();
    }
}

/* -------------------------------------------------- quadro de módulos */
const janela = $('[data-janela]');
if (janela) {
    const FIXOS = ['Dashboard', 'Contas a pagar', 'Contas a receber', 'Bancos', 'Relatórios'];
    const TELA = {   // nome no menu, ladrilho, valor e, quando faz sentido, a barra
        planejamento: ['Metas', 'Reserva', '62% guardado', 62], analise: ['Análises', 'Margem do mês', '34%', 34], contratos: ['Contratos', 'Vencem nesta semana', '3 parcelas'],
        notas_recebidas: ['Notas recebidas', 'Para conferir', '2 notas'], notas_fiscais: ['Emitir notas', 'Última emitida', 'NFC-e 1.027'], feira: ['Feira', 'Lucro de hoje', 'R$ 395,50'],
        transporte: ['Transporte', 'Sobrou da viagem', 'R$ 820,69'], restaurante: ['Restaurante', 'Conta da mesa 2', 'R$ 349,80'], contabilidade: ['Contabilidade', 'Entregas do mês', '71 de 81', 88],
        escola: ['Escola', 'Em atraso', '7 alunos'], patinacao: ['Patinação', 'Patins livres', '4 pares'], projetos: ['Projetos', 'Loja virtual', '50% pronto', 50],
        mercado: ['Mercado', 'Café, em 6 meses', 'subiu 8%'], assistente: ['Assistente', 'Boleto lido', 'R$ 211,23'] };
    const menu = $('.janela-menu ul', janela), corpo = $('.ladrilhos', janela), preco = $('.janela-preco .din', janela), chaves = $$('.chaves input'), assinar = $('[data-assinar]', janela);
    let ramo = DADOS.ramos[0].id;

    const junta = (raiz, tag, classe, itens) => {
        const tem = new Map([...raiz.children].map(e => [e.dataset.id, e]));
        raiz.replaceChildren(...itens.map(([id, html]) => { let e = tem.get(id); if (!e) { e = document.createElement(tag); e.dataset.id = id; e.innerHTML = html; } e.className = classe; return e; }));
    };
    const pinta = novo => {
        const ids = chaves.filter(c => c.checked).map(c => c.value);
        desliza(menu, 'li', () => junta(menu, 'li', '', [...FIXOS.map(f => [f, f]), ...ids.map(id => [id, TELA[id][0]])]));
        desliza(corpo, '.ladrilho', () => junta(corpo, 'div', 'ladrilho', [
            ['sobra', '<small>Sobrou no mês</small><strong>R$ 1.061,27</strong>'], ['aberto', '<small>A receber</small><strong>R$ 2.480,00</strong>'],
            ...ids.map(id => { const [, t, v, barra] = TELA[id]; return [id, `<small>${t}</small><strong>${v}</strong>${barra ? `<span class="nivel" style="--v:${barra}%"></span>` : ''}`]; })]));
        $$('li', menu).forEach(l => l.classList.toggle('agora', l.dataset.id === (novo || 'Dashboard')));
        rolaDinheiro(preco, soma(ids)); assinar.href = linkAssinar(ramo, ids);
    };
    const marca = escolhe($('[data-ramos]'), async id => {
        ramo = id; const quer = DADOS.ramos.find(r => r.id === id).modulos;
        for (const c of chaves.filter(c => c.checked !== quer.includes(c.value))) { c.checked = !c.checked; if (!parado) { pinta(c.checked ? c.value : null); await espera(110); } if (ramo !== id) return; }
        pinta();
    });
    chaves.forEach(c => c.addEventListener('change', () => { pinta(c.checked ? c.value : null); }));
    preco.dataset.n = DADOS.base.preco; marca(ramo); pinta();
}

/* ------------------------------------------------ conferência do extrato */
const confere = $('[data-confere]');
if (confere) {
    const pares = $$('.par:not(.par-cab)', confere), doSistema = p => $('.linha:not(.banco)', p);
    const roda = async () => {
        if (parado) return;
        pares.forEach(p => p.classList.add('solta'));
        // Os lançamentos chegam fora de ordem e procuram a linha certa do banco.
        const cheios = pares.filter(p => !p.classList.contains('falta')), topo = cheios.map(p => doSistema(p).getBoundingClientRect().top), ordem = [1, 2, 0];
        cheios.forEach((p, i) => { const de = `translateY(${topo[ordem[i]] - topo[i]}px)`; doSistema(p).animate([{ transform: de }, { transform: de, offset: .35 }, { transform: 'none' }], { duration: 1250, easing: 'cubic-bezier(.6,0,.2,1)' }); });
        await espera(1200);
        for (const p of pares) { p.classList.remove('solta'); await espera(330); }
    };
    if (!parado) pares.forEach(p => p.classList.add('solta'));
    aoVer(confere, roda, .5); $('[data-conferir]').addEventListener('click', roda);
}
