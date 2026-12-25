// Pedido do teste: resumo do plano, conferência dos campos e envio para o painel (ou WhatsApp, ou cópia).
import { $, $$, parado, espera, reais, DADOS, modulo, soma, raizDoSite } from './comum.js';

const form = $('[data-form]'), lado = $('[data-lado]'), papel = $('[data-papel]'), linhas = $('[data-linhas]'), total = $('[data-total]'), mudar = $$('[data-mudar]'), curto = $('[data-curto]'), geral = $('[data-geral]'), botao = $('[type=submit]', form);
const url = new URLSearchParams(location.search), conhecido = id => DADOS.modulos.some(m => m.id === id), doRamo = id => DADOS.ramos.find(r => r.id === id)?.modulos || [];
let guardado = null; try { guardado = JSON.parse(sessionStorage.getItem('plano')); } catch { /* aba sem memória */ }

let ramo = DADOS.ramos.some(r => r.id === url.get('ramo')) ? url.get('ramo') : guardado?.ramo || 'outro';
let ids = url.has('modulos') ? url.get('modulos').split(',').filter(conhecido) : url.has('ramo') ? doRamo(ramo) : (guardado?.ids || []).filter(conhecido);

const pinta = async anima => {
    const linha = (nome, preco) => { const l = document.createElement('span'), a = document.createElement('span'), b = document.createElement('span'); l.className = 'l'; a.textContent = nome.toUpperCase(); b.textContent = preco + ',00'; l.append(a, b); return l; };
    const novas = [linha(DADOS.base.nome, DADOS.base.preco), ...ids.map(id => linha(modulo(id).nome, modulo(id).preco))];
    linhas.replaceChildren(...novas); total.textContent = reais(soma(ids)); form.modulos.value = ids.join(','); form.ramo.value = ramo;
    mudar.forEach(a => { a.href = new URL(`precos/?ramo=${ramo}&modulos=${ids.join(',')}`, raizDoSite()).href; });
    curto.textContent = `${ids.length ? `Financeiro e mais ${ids.length} ${ids.length === 1 ? 'módulo' : 'módulos'}` : 'Só o Financeiro'}, ${reais(soma(ids))} por mês`;
    if (anima && !parado) novas.slice(1).forEach((l, i) => l.animate([{ opacity: 0, transform: 'translateY(-.7em)' }, { opacity: 1, transform: 'none' }], { duration: 260, delay: i * 70, easing: 'steps(5)', fill: 'backwards' }));
};
pinta(true);
// Trocou o ramo sem ter mexido nos módulos: o plano sugerido troca junto.
form.ramo.addEventListener('change', () => { const seguia = [...ids].sort().join() === [...doRamo(ramo)].sort().join(); ramo = form.ramo.value; if (seguia) ids = [...doRamo(ramo)]; pinta(seguia); });

/* ------------------------------------------------------------- campos */
const soNumero = t => t.replace(/\D/g, '');
form.telefone.addEventListener('input', e => {
    const c = e.target, fim = c.selectionStart === c.value.length; let n = soNumero(c.value); if (n.length > 11 && n.startsWith('55')) n = n.slice(2); n = n.slice(0, 11);
    if (fim) c.value = n.length > 6 ? `(${n.slice(0, 2)}) ${n.slice(2, -4)}-${n.slice(-4)}` : n.length > 2 ? `(${n.slice(0, 2)}) ${n.slice(2)}` : n;
});
const erro = (campo, texto) => { form[campo].setAttribute('aria-invalid', !!texto); $(`[data-erro=${campo}]`).textContent = texto; };
const confere = () => {
    const fone = soNumero(form.telefone.value), email = form.email.value.trim(), emailBom = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email), foneBom = fone.length >= 10;
    erro('nome', form.nome.value.trim().length < 2 ? 'Escreva o seu nome.' : '');
    erro('telefone', fone && !foneBom ? 'Faltou número. Inclua o DDD.' : !fone && !email ? 'Deixe um telefone ou um e-mail para a gente responder.' : '');
    erro('email', email && !emailBom ? 'Confira o e-mail: faltou uma parte.' : '');
    const ruim = $('[aria-invalid=true]', form); ruim?.focus(); return !ruim;
};
form.addEventListener('input', e => { const m = e.target.name; if (form[m]?.getAttribute?.('aria-invalid') === 'true') { erro(m, ''); if (m === 'email' || m === 'telefone') erro(m === 'email' ? 'telefone' : 'email', ''); } geral.textContent = ''; });

/* -------------------------------------------------------------- envio */
const resumo = () => ['Oi! Quero testar o ERP Valen.', '', 'Nome: ' + form.nome.value.trim(), form.empresa.value.trim() && 'Empresa: ' + form.empresa.value.trim(), form.telefone.value && 'Telefone: ' + form.telefone.value, form.email.value.trim() && 'E-mail: ' + form.email.value.trim(), 'Ramo: ' + DADOS.ramos.find(r => r.id === ramo).nome, 'Módulos: ' + [DADOS.base.nome, ...ids.map(id => modulo(id).nome)].join(', '), 'Valor depois do teste: ' + reais(soma(ids)) + ' por mês', form.mensagem.value.trim() && '\n' + form.mensagem.value.trim()].filter(l => l !== '' || true).filter(l => typeof l === 'string').join('\n').replace(/\n{3,}/g, '\n\n');
const zap = () => `https://wa.me/${DADOS.whatsapp}?text=${encodeURIComponent(resumo())}`;
const mostra = (titulo, texto, { classe = '', botoes = [], recado = '' } = {}) => {
    const c = document.createElement('div'), t = document.createElement('h2'), p = document.createElement('p'); c.className = 'enviado ' + classe; c.tabIndex = -1; t.textContent = titulo; p.textContent = texto; c.append(t, p);
    if (recado) { const r = document.createElement('pre'); r.textContent = recado; c.append(r); }
    if (botoes.length) { const a = document.createElement('p'); a.className = 'acoes'; a.append(...botoes); a.style.marginTop = '1.2rem'; c.append(a); }
    form.replaceWith(c); $('.abre', lado).hidden = true; c.focus({ preventScroll: true }); c.scrollIntoView({ block: 'center', behavior: parado ? 'auto' : 'smooth' });
    if (!parado) c.animate([{ opacity: 0, transform: 'translateY(1rem)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' });
    return c;
};
const link = (texto, href) => { const a = document.createElement('a'); a.className = 'botao escuro'; a.href = href; a.target = '_blank'; a.rel = 'noopener'; a.textContent = texto; return a; };
const copia = texto => { const b = document.createElement('button'); b.type = 'button'; b.className = 'botao escuro'; b.textContent = 'Copiar o pedido'; b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(texto); b.textContent = 'Copiado'; } catch { getSelection().selectAllChildren($('.enviado pre')); b.textContent = 'Selecionado: use Ctrl+C'; } await espera(2200); b.textContent = 'Copiar o pedido'; }); return b; };
const deuCerto = async mensagem => { mostra('Pedido recebido', mensagem, { botoes: DADOS.whatsapp ? [link('Adiantar a conversa no WhatsApp', zap())] : [] }); await espera(parado ? 0 : 380); papel.classList.add('feito'); mudar.forEach(a => { a.hidden = true; }); };

form.addEventListener('submit', async e => {
    e.preventDefault(); if (botao.getAttribute('aria-busy') === 'true' || !confere()) return;
    if (!DADOS.painel) {
        if (DADOS.whatsapp) { const z = zap(); window.open(z, '_blank', 'noopener'); mostra('Falta um toque', 'Abrimos o WhatsApp com o pedido escrito. É só enviar a mensagem. Se ele não abriu, use o botão.', { classe: 'espera', botoes: [link('Abrir o WhatsApp', z)] }); }
        else { const r = resumo(); mostra('O pedido está pronto, mas ainda não saiu daqui', 'Este site ainda não foi ligado ao painel. Copie o texto e mande para quem lhe passou este endereço.', { classe: 'espera', recado: r, botoes: [copia(r)] }); }
        return;
    }
    botao.setAttribute('aria-busy', 'true'); botao.textContent = 'Mandando...'; geral.textContent = '';
    try {
        const c = new AbortController(), t = setTimeout(() => c.abort(), 15000), r = await fetch(DADOS.painel.replace(/\/$/, '') + '/saas/interesse', { method: 'POST', headers: { Accept: 'application/json' }, body: new URLSearchParams(new FormData(form)), signal: c.signal }); clearTimeout(t);
        const d = await r.json().catch(() => null); if (r.ok && d?.ok) return deuCerto(d.mensagem);
        geral.textContent = d?.mensagem || 'O pedido não chegou. Tente de novo em um minuto.';
    } catch {
        const r = resumo();
        if (DADOS.whatsapp) return void mostra('Não conseguimos mandar daqui', 'Pode ser a internet. O pedido está escrito: mande pelo WhatsApp, que chega do mesmo jeito.', { classe: 'espera', botoes: [link('Mandar pelo WhatsApp', zap())] });
        geral.textContent = 'Não deu para mandar agora. Confira a internet e tente de novo: o que você escreveu continua aqui.';
    } finally { botao.setAttribute('aria-busy', 'false'); botao.textContent = 'Pedir o teste grátis'; }
});
