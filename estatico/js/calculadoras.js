// Uma conta por vez. Cada função recebe os campos e devolve o número grande, a frase e as fatias.
import { $, $$, parado, reais, rolaDinheiro, escolhe } from './comum.js';

const pct = n => n.toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%', inteiro = n => Math.ceil(n - 1e-9).toLocaleString('pt-BR');
export const CONTAS = {
    'preco-de-venda': ({ custo, taxa, imposto, despesas, margem }) => {
        const soma = taxa + imposto + despesas + margem;
        if (soma >= 95) return { erro: `Taxa, imposto, despesas e lucro somam ${pct(soma)} do preço. Não sobra espaço para pagar o produto: baixe algum deles.` };
        if (!custo) return { erro: 'Escreva quanto custa o produto para ver o preço.' };
        const p = custo / (1 - soma / 100), v = x => p * x / 100;
        return { titulo: 'Venda por', valor: p, frase: `É o custo vezes ${(p / custo).toLocaleString('pt-BR', { maximumFractionDigits: 2 })}. Em cada venda ficam ${reais(v(margem))} de lucro.`, fatias: [['Produto', custo, '#161814'], ['Cartão', v(taxa), '#70C7ED'], ['Imposto', v(imposto), '#F4B854'], ['Despesas', v(despesas), '#FC907B'], ['Lucro', v(margem), '#B9F23F']] };
    },
    'lucro-da-feira': ({ vendas, mercadoria, perdas, banca, cartao, taxa }) => {
        if (!vendas) return { erro: 'Escreva quanto a feira vendeu para ver o que sobrou.' };
        const maquina = vendas * Math.min(100, cartao) / 100 * Math.min(100, taxa) / 100, lucro = vendas - mercadoria - perdas - banca - maquina;
        return { titulo: lucro < 0 ? 'A feira deu prejuízo de' : 'Sobrou', valor: Math.abs(lucro), ruim: lucro < 0, frase: lucro < 0 ? 'O que entrou não pagou a mercadoria e os custos do dia.' : `De cada R$ 100 vendidos, ficaram ${reais(lucro / vendas * 100)} com você.`, fatias: [['Mercadoria', mercadoria, '#161814'], ['Perdas', perdas, '#FC907B'], ['Banca', banca, '#F4B854'], ['Maquininha', maquina, '#70C7ED'], ['Lucro', Math.max(0, lucro), '#B9F23F']] };
    },
    maquininha: ({ quero, taxa }) => {
        if (taxa >= 100) return { erro: 'Com uma taxa de 100% ou mais, nada cai na conta. Confira o número.' };
        const p = quero / (1 - taxa / 100), errado = quero * (1 + taxa / 100);
        return { titulo: 'Passe na máquina', valor: p, frase: `Se você só somasse ${pct(taxa)}, passaria ${reais(errado)} e cairiam ${reais(errado * (1 - taxa / 100))}.`, fatias: [['Cai na conta', quero, '#B9F23F'], ['Fica na maquininha', p - quero, '#70C7ED']] };
    },
    'hora-de-trabalho': ({ renda, custos, dias, horas, folga }) => {
        const h = (52 - folga) * Math.min(7, dias) * Math.min(24, horas); if (!(h > 0)) return { erro: 'Assim não sobra nenhuma hora para vender no ano. Aumente os dias ou as horas.' };
        const v = (renda + custos) * 12 / h;
        return { titulo: 'Cobre por hora', valor: v, frase: `São ${inteiro(h)} horas para vender no ano, umas ${Math.round(h / 12)} por mês. Um trabalho de 3 horas sai por ${reais(v * 3)}.`, fatias: [['Sua renda', renda, '#B9F23F'], ['Custos', custos, '#161814']] };
    },
    'ponto-de-equilibrio': ({ fixos, preco, custo }) => {
        if (custo >= preco) return { erro: 'O custo é igual ou maior que o preço. Assim, cada venda aumenta o prejuízo: revise o preço antes.' };
        const q = Math.max(0, Math.ceil(fixos / (preco - custo) - 1e-9)), sobra = reais(preco - custo);
        return { titulo: 'Venda no mês', valor: q * preco, frase: !q ? `Sem custo fixo, a primeira venda já deixa ${sobra}.` : `${q === 1 ? 'É 1 venda' : `São ${inteiro(q)} vendas`} de ${reais(preco)}${q < 39 ? '' : `, umas ${inteiro(q / 26)} por dia aberto`}. Cada uma deixa ${sobra} para pagar o fixo.`, fatias: [['Mercadoria', q * custo, '#161814'], ['Custos fixos', q * (preco - custo), '#F4B854']] };
    },
    inadimplencia: ({ alunos, mensalidade, atraso, meses }) => {
        const atrasados = alunos * Math.min(100, atraso) / 100, mes = atrasados * mensalidade, parado = mes * meses, tudo = alunos * mensalidade;
        return { titulo: 'Parado agora', valor: parado, ruim: parado > 0, frase: `Todo mês, ${reais(mes)} deixam de entrar no dia certo. Isso é ${pct(tudo ? mes / tudo * 100 : 0)} do que a escola fatura.`, fatias: [['Em dia', Math.max(0, tudo - mes), '#B9F23F'], ['Atrasado no mês', mes, '#FC907B']] };
    },
    meta: ({ valor, tenho, meses }) => {
        const falta = Math.max(0, valor - tenho); if (falta && !meses) return { erro: 'Diga em quantos meses você quer chegar.' };
        const m = falta ? falta / meses : 0;
        return { titulo: falta ? 'Guarde por mês' : 'Você já chegou', valor: m, frase: falta ? `Dá ${reais(m * 12 / 52)} por semana. Falta juntar ${reais(falta)}.` : 'O que você tem já cobre o valor.', fatias: [['Já tenho', Math.min(tenho, valor), '#161814'], ['Falta', falta, '#B9F23F']] };
    }
};

const le = t => { const n = parseFloat(String(t).replace(/[^\d,.-]/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.')); return Number.isFinite(n) ? n : 0; };
const escreve = (n, tipo) => tipo === '$' ? n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : n.toLocaleString('pt-BR', { maximumFractionDigits: 2 });

for (const conta of $$('[data-conta]')) {
    const resposta = $('[data-resposta]', conta), textos = $$('.campo-n input:not([type=range])', conta), f = CONTAS[conta.dataset.conta];
    resposta.innerHTML = '<p class="titulo-r"></p><p class="grande"><b class="din"></b></p><div class="fatias" aria-hidden="true"></div><div class="legenda"></div><p class="frase"></p>';
    const [titulo, grande, fatias, legenda, frase] = resposta.children, din = $('.din', grande);
    const faz = () => {
        const v = Object.fromEntries(textos.map(t => [t.name, Math.max(0, le(t.value))])), r = f(v);
        titulo.textContent = r.erro ? 'Essa conta não fecha' : r.titulo; frase.textContent = r.erro || r.frase; grande.hidden = fatias.hidden = legenda.hidden = !!r.erro; conta.classList.toggle('nao-fecha', !!r.erro);
        if (r.erro) return;
        din.classList.toggle('ruim', !!r.ruim); rolaDinheiro(din, r.valor, 260);
        const soma = r.fatias.reduce((s, x) => s + x[1], 0) || 1;
        r.fatias.forEach(([nome, n, cor], i) => {
            const b = fatias.children[i] || fatias.appendChild(document.createElement('i')), l = legenda.children[i] || legenda.appendChild(document.createElement('span'));
            b.style.setProperty('--w', n / soma * 100 + '%'); b.style.background = cor; l.style.setProperty('--c', cor); l.textContent = `${nome} ${reais(n)}`;
        });
    };
    for (const t of textos) {
        const barra = t.closest('.campo-n').querySelector('[type=range]'), pinta = () => barra.style.setProperty('--v', (barra.value - barra.min) / (barra.max - barra.min) * 100 + '%');
        barra.addEventListener('input', () => { t.value = escreve(+barra.value, t.dataset.tipo); pinta(); faz(); });
        t.addEventListener('input', () => { barra.value = le(t.value); pinta(); faz(); });
        t.addEventListener('blur', () => { t.value = escreve(Math.max(0, le(t.value)), t.dataset.tipo); });
        t.addEventListener('focus', () => t.select()); pinta();
    }
    faz();
}

// Mostra uma por vez; o endereço com # abre a certa. A que entra vem do lado para onde se andou.
const grupo = $('[data-calculos]'), contas = $$('[data-conta]'), ordem = contas.map(c => c.id); let atual = 0;
const mostra = (id, anima = true) => {
    const n = Math.max(0, ordem.indexOf(id)), lado = n > atual ? 1 : -1, mudou = n !== atual; atual = n;
    contas.forEach((c, i) => { c.hidden = i !== n; });
    if (anima && mudou && !parado) contas[n].animate([{ transform: `translateX(${lado * 3.5}rem)`, opacity: .2 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)' });
};
const marca = escolhe(grupo, id => { mostra(id); history.replaceState(null, '', '#' + id); });
const doEndereco = anima => { const id = location.hash.slice(1); if (ordem.includes(id)) { marca(id); mostra(id, anima); grupo.scrollIntoView({ block: 'start' }); } else mostra(ordem[0], false); };
doEndereco(false); addEventListener('hashchange', () => doEndereco(true));
