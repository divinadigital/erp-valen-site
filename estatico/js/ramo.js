// O objeto de cada ramo responde ao toque.
import { $, $$, parado, espera, rolaDinheiro, poeDinheiro, aoVer } from './comum.js';

const legenda = $('.legenda-objeto .din');

/* Comércio: risca quem pagou, e o total cai. */
const fiado = $('[data-fiado]');
if (fiado) {
    const linhas = $$('button', fiado); let mexeu = false;
    legenda.dataset.n = linhas.reduce((s, b) => s + +b.dataset.valor, 0);
    const vira = b => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); rolaDinheiro(legenda, linhas.reduce((s, b) => s + (b.getAttribute('aria-pressed') === 'true' ? 0 : +b.dataset.valor), 0)); };
    fiado.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { mexeu = true; vira(b); } });
    if (!parado) espera(1300).then(() => { if (!mexeu) vira(linhas[1]); });   // um exemplo, para mostrar que dá para tocar
}

/* Serviços: o recibo do mês é carimbado, sai, e o do mês seguinte já está embaixo. */
const recibos = $('[data-recibos]');
if (recibos) {
    const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'], meses = $$('.meses li'), botao = $('[data-carimbar]');
    let n = 0, indo = false, mexeu = false; poeDinheiro(legenda, 0);
    const carimba = async () => {
        if (indo) return; indo = true;
        const atual = $('.recibo:last-of-type', recibos) || $('.recibo', recibos); atual.classList.add('carimbado'); await espera(parado ? 0 : 420);
        meses[n].classList.add('pago'); n++; rolaDinheiro(legenda, n * 480);
        if (n === 12) { botao.textContent = 'Começar outro ano'; indo = false; return; }
        const novo = atual.cloneNode(true); novo.classList.remove('carimbado'); $('[data-mes]', novo).textContent = 'manutenção de ' + MESES[n]; $('[data-numero]', novo).textContent = 'Nº ' + String(147 + n).padStart(4, '0');
        recibos.prepend(novo); await espera(parado ? 0 : 260); atual.classList.add('sai'); await espera(parado ? 0 : 430); atual.remove(); indo = false;
    };
    const recomeca = () => { n = 0; meses.forEach(m => m.classList.remove('pago')); rolaDinheiro(legenda, 0); const r = $('.recibo', recibos); r.classList.remove('carimbado'); $('[data-mes]', r).textContent = 'manutenção de janeiro'; $('[data-numero]', r).textContent = 'Nº 0147'; botao.textContent = 'Carimbar recebido'; };
    botao.addEventListener('click', () => { mexeu = true; n === 12 ? recomeca() : carimba(); });
    if (!parado) espera(1300).then(() => { if (!mexeu) carimba(); });
}

/* Escolas: todo mundo presente, e a falta mexe na frequência do ano. */
const chamada = $('[data-chamada]');
if (chamada) {
    const AULAS = 40, linhas = $$('button', chamada), resumo = $('[data-resumo]');
    const pinta = () => {
        for (const b of linhas) {
            const falta = b.getAttribute('aria-pressed') === 'true', f = Math.round((1 - (+b.dataset.faltas + falta) / AULAS) * 1000) / 10, e = $('.freq', b);
            $('i', b).textContent = falta ? 'F' : 'P'; e.textContent = f.toLocaleString('pt-BR') + '%'; e.classList.toggle('baixa', f < 75.5);
        }
        const n = linhas.filter(b => b.getAttribute('aria-pressed') === 'true').length;
        resumo.textContent = `${linhas.length - n} ${linhas.length - n === 1 ? 'presente' : 'presentes'}, ${n} ${n === 1 ? 'falta' : 'faltas'}`;
    };
    let mexeu = false; const vira = b => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); pinta(); };
    chamada.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { mexeu = true; vira(b); } });
    pinta(); if (!parado) espera(1300).then(() => { if (!mexeu) vira(linhas[2]); });
}

/* Casa: o saldo do mês, dia a dia, conforme o gasto do mercado. */
const casa = $('[data-mes-casa]');
if (casa) {
    const FIXAS = { 5: 5200, 6: -1450, 10: -219.13, 12: -389.9, 15: -211.23, 18: -129.9, 20: -640.2, 24: -280 }, INICIO = 240.23;
    const campo = $('input', casa), saida = $('output', casa), valor = $('.din', casa), frase = $('[data-frase]', casa), linha = $('.linha-saldo', casa), area = $('.area', casa), ponto = $('.fim-ponto', casa);
    const calcula = semana => { let s = INICIO; const dias = []; for (let d = 1; d <= 31; d++) { s += FIXAS[d] || 0; if (d % 7 === 5) s -= semana; dias.push(Math.round(s * 100) / 100); } return dias; };
    let atual = null, quadro;
    const desenha = dias => {
        const x = d => d / 30 * 472 + 4, y = v => 150 - v / 5200 * 135, p = dias.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`);
        linha.setAttribute('d', 'M' + p.join('L')); area.setAttribute('d', `M${x(0)},150L${p.join('L')}L${x(30)},150Z`); ponto.setAttribute('cx', x(30)); ponto.setAttribute('cy', y(dias[30]));
    };
    const muda = (tempo = 260) => {
        const novo = calcula(+campo.value), de = atual || novo, t0 = performance.now(), sobra = novo[30], vira = novo.findIndex((v, i) => i > 4 && v < 0);
        saida.textContent = 'R$ ' + campo.value; campo.style.setProperty('--v', (campo.value - campo.min) / (campo.max - campo.min) * 100 + '%');
        casa.classList.toggle('falta', sobra < 0); frase.textContent = sobra < 0 ? `Falta no dia 31. Acaba no dia ${vira + 1}` : 'Sobra no dia 31'; rolaDinheiro(valor, sobra, 240);
        cancelAnimationFrame(quadro); const anda = t => { const k = parado ? 1 : Math.min(1, (t - t0) / tempo); atual = novo.map((v, i) => de[i] + (v - de[i]) * k); desenha(atual); if (k < 1) quadro = requestAnimationFrame(anda); }; anda(t0);
    };
    campo.addEventListener('input', () => muda()); muda();
    if (!parado) aoVer(casa, () => { linha.style.strokeDasharray = linha.getTotalLength(); linha.animate([{ strokeDashoffset: linha.getTotalLength() }, { strokeDashoffset: 0 }], { duration: 1500, easing: 'cubic-bezier(.4,0,.2,1)' }).finished.then(() => { linha.style.strokeDasharray = ''; }); area.animate([{ opacity: 0 }, { opacity: 0, offset: .6 }, { opacity: 1 }], 1700); ponto.animate([{ opacity: 0 }, { opacity: 0, offset: .85 }, { opacity: 1 }], 1600); });
}

/* Transporte: arrastar o caminhão muda a oferta. O custo da viagem é o do sistema: gastos fixos mais a comissão do motorista. */
const frete = $('[data-frete]');
if (frete) {
    const campo = $('input', frete), frase = $('[data-frase]'), recado = $('[data-recado]'), placa = $('[data-oferta]', frete), { piso, custo, comissao } = Object.fromEntries(['piso', 'custo', 'comissao'].map(k => [k, +frete.dataset[k]])), redondo = n => 'R$ ' + n.toLocaleString('pt-BR');
    const mostra = () => {
        const v = +campo.value, sobra = Math.round((v * (1 - comissao) - custo) * 100) / 100, falta = sobra < 0;
        frete.style.setProperty('--p', (v - campo.min) / (campo.max - campo.min)); frete.classList.toggle('falta', falta); placa.textContent = redondo(v); frase.textContent = falta ? 'Falta' : 'Sobra'; poeDinheiro(legenda, Math.abs(sobra));
        recado.textContent = v < piso ? 'Abaixo do piso da ANTT, e não paga a viagem.' : falta ? 'Passa do piso da ANTT, mas não paga a viagem.' : `Paga a viagem e deixa ${Math.max(1, Math.round(sobra / v * 100))}% com você.`;
        campo.setAttribute('aria-valuetext', `${redondo(v)}, ${falta ? 'falta' : 'sobra'} ${legenda.textContent}`);
    };
    let mexeu = false; campo.addEventListener('input', () => { mexeu = true; mostra(); });
    if (!parado) espera(1300).then(() => {   // um exemplo: pedir mais e ver o que muda
        const inicio = performance.now(), de = +campo.value, passo = agora => { if (mexeu) return; const t = Math.min(1, (agora - inicio) / 1500), k = t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2; campo.value = de + (6600 - de) * k; mostra(); if (t < 1) requestAnimationFrame(passo); };
        requestAnimationFrame(passo);
    });
}

/* Restaurante: cada cadeira ocupada divide a conta; o serviço é opcional. */
const mesaConta = $('[data-mesa-conta]');
if (mesaConta) {
    const lugares = $$('.cadeira', mesaConta), servico = $('[data-servico]', mesaConta), quantos = $('[data-quantos]'), CONTA = 318; let mexeu = false; legenda.dataset.n = 174.9;
    const refaz = () => { const n = lugares.filter(c => c.getAttribute('aria-pressed') === 'true').length; quantos.textContent = n === 1 ? '1 pessoa paga' : `${n} pessoas, cada uma paga`; rolaDinheiro(legenda, Math.round(CONTA * (servico.getAttribute('aria-pressed') === 'true' ? 1.1 : 1) / n * 100) / 100); };
    const vira = b => { const ligada = b.getAttribute('aria-pressed') === 'true'; if (ligada && b !== servico && lugares.filter(c => c.getAttribute('aria-pressed') === 'true').length === 1) return; b.setAttribute('aria-pressed', !ligada); refaz(); };
    mesaConta.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { mexeu = true; vira(b); } });
    if (!parado) (async () => { for (const i of [2, 5]) { await espera(i === 2 ? 1300 : 450); if (mexeu) return; vira(lugares[i]); } })();
}

/* Contabilidade: a norma tocada acende as fichas dos clientes que ela atinge. */
const radar = $('[data-radar]');
if (radar) {
    const normas = $$('button', radar), fichas = $$('.fichas li', radar), total = $('[data-atingidos]'); let mexeu = false;
    const abre = b => { const quem = b.dataset.atinge.split(',').map(Number); normas.forEach(n => n.setAttribute('aria-pressed', n === b)); fichas.forEach((f, i) => { f.style.transitionDelay = parado ? '' : i * 35 + 'ms'; f.classList.toggle('atinge', quem.includes(i)); }); total.textContent = quem.length; };
    radar.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { mexeu = true; abre(b); } });
    if (!parado) espera(1500).then(() => { if (!mexeu) abre(normas[1]); });
}
