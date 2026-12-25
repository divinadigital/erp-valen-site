// Chrome sem janela para os testes, pelo protocolo DevTools e sem dependências.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const CHROME = process.env.CHROME || ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(fs.existsSync);
export const espera = ms => new Promise(r => setTimeout(r, ms));

export async function abrir() {
    const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'site-chrome-'));
    const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${perfil}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
    let porta;
    for (let i = 0; i < 150 && !porta; i++) { try { porta = fs.readFileSync(path.join(perfil, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch { await espera(100); } }
    return {
        async aba({ w = 1366, h = 768, celular = false, calmo = false, semJs = false } = {}) {
            const alvo = await (await fetch(`http://127.0.0.1:${porta}/json/new?about:blank`, { method: 'PUT' })).json();
            const ws = new WebSocket(alvo.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r, { once: true }));
            let n = 0; const pend = new Map(), ouv = new Set(), erros = [];
            ws.addEventListener('message', ev => {
                const m = JSON.parse(ev.data);
                if (m.id) { const p = pend.get(m.id); pend.delete(m.id); m.error ? p[1](new Error(m.error.message)) : p[0](m.result); return; }
                if (m.method === 'Runtime.exceptionThrown') { const e = (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text).split('\n')[0]; if (!/Transition was (aborted|skipped)/.test(e)) erros.push(e); }
                // Barrado pela política de conteúdo, arquivo que falta e console.error entram aqui.
                if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') erros.push(m.params.entry.text + ' ' + (m.params.entry.url || ''));
                if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') erros.push('console.error');
                ouv.forEach(f => f(m));
            });
            const cdp = (method, params = {}) => new Promise((a, b) => { pend.set(++n, [a, b]); ws.send(JSON.stringify({ id: n, method, params })); });
            await Promise.all([cdp('Page.enable'), cdp('Runtime.enable'), cdp('Log.enable'), cdp('Network.enable'), cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: celular }), cdp('Emulation.setTouchEmulationEnabled', { enabled: celular }),
                cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: calmo ? 'reduce' : 'no-preference' }] }), cdp('Emulation.setScriptExecutionDisabled', { value: semJs })]);
            const js = async codigo => {
                const r = await cdp('Runtime.evaluate', { expression: `(async () => { ${codigo} })()`, awaitPromise: true, returnByValue: true, userGesture: true });
                if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
                return r.result.value;
            };
            return {
                cdp, js, erros,
                async vai(url) { const p = new Promise(r => { const f = m => { if (m.method === 'Page.loadEventFired') { ouv.delete(f); r(); } }; ouv.add(f); setTimeout(() => { ouv.delete(f); r(); }, 15000); }); await cdp('Page.navigate', { url }); await p; },
                async tecla(key, code = key, windowsVirtualKeyCode = { Tab: 9, Enter: 13, Escape: 27, ' ': 32 }[key]) { await cdp('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode, text: key === 'Enter' ? '\r' : undefined }); await cdp('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode }); },
                async escreve(texto) { await cdp('Input.insertText', { text: texto }); },
                async foto(arq) { const s = await cdp('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(arq, Buffer.from(s.data, 'base64')); },
                async fecha() { await cdp('Page.close').catch(() => {}); ws.close(); }
            };
        },
        async fechar() { chrome.kill(); await espera(300); try { fs.rmSync(perfil, { recursive: true, force: true }); } catch { /* o Windows solta depois */ } }
    };
}
