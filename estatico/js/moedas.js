// A pilha de centavos do fim da página: círculos que caem, se apoiam e fogem do dedo.
import { parado, reais } from './comum.js';

export function moedas(tela, contador) {
    const c = tela.getContext('2d'), lista = [], dono = tela.parentElement;
    let L, A, R, quadro = 0, quieto = 0, dedo = null;

    const mede = () => {
        const d = Math.min(2, devicePixelRatio), r = tela.getBoundingClientRect();
        L = r.width; A = r.height; R = Math.max(13, Math.min(23, L / 62));
        tela.width = L * d; tela.height = A * d; c.setTransform(d, 0, 0, d, 0, 0);
    };
    const nova = (x, y, v = (Math.random() - .5) * 2) => {
        lista.push({ x, y, px: x - v, py: y, r: R * (.86 + Math.random() * .28), a: Math.random() * 6.3, fora: x > L });
        if (lista.length > 340) lista.shift();
        contador.textContent = reais(lista.length / 100); acorda();
    };

    const passo = () => {
        for (const m of lista) {
            const vx = (m.x - m.px) * .992, vy = (m.y - m.py) * .992;
            m.px = m.x; m.py = m.y; m.x += vx; m.y += vy + .42; m.a += vx / m.r;
            if (dedo) {
                const dx = m.x - dedo.x, dy = m.y - dedo.y, d = Math.hypot(dx, dy) || 1;
                if (d < 85) { m.x += dx / d * (85 - d) * .16; m.y += dy / d * (85 - d) * .16; }
            }
        }
        for (let volta = 0; volta < 5; volta++) {
            lista.sort((a, b) => a.x - b.x);   // só compara quem está perto
            for (let i = 0; i < lista.length; i++) {
                const a = lista[i];
                for (let j = i + 1; j < lista.length; j++) {
                    const b = lista[j], dx = b.x - a.x, s = a.r + b.r;
                    if (dx > s) break;
                    const dy = b.y - a.y, q = dx * dx + dy * dy;
                    if (q >= s * s || !q) continue;
                    const d = Math.sqrt(q), f = (s - d) / d / 2;
                    a.x -= dx * f; a.y -= dy * f; b.x += dx * f; b.y += dy * f;
                    if (!volta) { const atrito = ((a.x - a.px) - (b.x - b.px)) * .07; a.px += atrito; b.px -= atrito; }
                }
                if (a.x < a.r) a.x = a.r;
                if (a.x > L - a.r) { if (!a.fora) a.x = L - a.r; } else a.fora = false;
                if (a.y > A - a.r) { a.y = A - a.r; a.px += (a.x - a.px) * .2; }
            }
        }
    };
    const pinta = () => {
        c.clearRect(0, 0, L, A); c.lineCap = 'round'; c.lineJoin = 'round';
        for (const m of lista) {
            c.save(); c.translate(m.x, m.y); c.rotate(m.a);
            c.fillStyle = '#B9F23F'; c.beginPath(); c.arc(0, 0, m.r, 0, 7); c.fill();
            c.strokeStyle = '#7FB31A'; c.lineWidth = 1.4; c.beginPath(); c.arc(0, 0, m.r * .77, 0, 7); c.stroke();
            c.strokeStyle = '#33500a'; c.lineWidth = m.r * .17; c.beginPath(); c.moveTo(-m.r * .16, -m.r * .3); c.lineTo(m.r * .06, -m.r * .45); c.lineTo(m.r * .06, m.r * .43); c.stroke();
            c.restore();
        }
    };
    const anda = () => {
        passo(); pinta();
        const mexe = lista.some(m => Math.abs(m.x - m.px) + Math.abs(m.y - m.py) > .35);
        quieto = mexe || dedo ? 0 : quieto + 1;
        quadro = quieto > 40 || document.hidden ? 0 : requestAnimationFrame(anda);   // pilha parada não gasta bateria
    };
    const acorda = () => { quieto = 0; if (!quadro) quadro = requestAnimationFrame(anda); };

    mede();
    const total = Math.round(Math.min(230, L / 6.2));
    if (parado) {
        for (let i = 0; i < total; i++) { const x = Math.random() * L, y = A - Math.random() * 120; lista.push({ x, y, px: x, py: y, r: R, a: 0 }); }
        for (let i = 0; i < 260; i++) passo();
        contador.textContent = reais(lista.length / 100); pinta(); return;
    }

    // Elas chegam por onde a moeda do topo chegou: o canto direito. No celular entram por baixo do texto, para não passar por trás dele.
    let caiu = 0; const estreita = L < 1000, texto = dono.querySelector('.fim-texto'), abaixo = estreita ? texto.getBoundingClientRect().bottom - tela.getBoundingClientRect().top + R : 0;
    const chuva = setInterval(() => {
        for (let i = 0; i < 3 && caiu < total; i++, caiu++) estreita ? nova(L + R + Math.random() * 90, abaixo + Math.random() * 50, -3 - Math.random() * 7) : nova(L - R - Math.random() * L * .3, -30 - Math.random() * 160, -Math.random() * 7);
        if (caiu >= total) clearInterval(chuva);
    }, 50);

    const onde = e => { const r = tela.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    dono.addEventListener('pointermove', e => { dedo = onde(e); if (dedo.y > A * .45) acorda(); });
    dono.addEventListener('pointerleave', () => { dedo = null; });
    dono.addEventListener('pointerup', e => { if (e.pointerType === 'touch') dedo = null; });
    dono.addEventListener('click', e => { if (e.target.closest('a')) return; const p = onde(e); for (let i = 0; i < 5; i++) nova(p.x + (Math.random() - .5) * 30, p.y - Math.random() * 40); });
    let l0 = innerWidth;
    addEventListener('resize', () => { if (innerWidth === l0) return; l0 = innerWidth; mede(); acorda(); });   // no celular a barra do navegador muda só a altura
    document.addEventListener('visibilitychange', () => { if (!document.hidden) acorda(); });
}
