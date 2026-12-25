// Refaz a imagem que aparece quando alguém compartilha o link:  node testes/capa.mjs
import { writeFileSync, mkdtempSync, readFileSync, cpSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { servir } from '../construir.mjs';
import { din } from '../moldura.mjs';
import { cupomFeira, luz, recibo, caderno } from '../arte.mjs';
import { abrir, espera } from './navegador.mjs';

const AQUI = join(import.meta.dirname, '..'), pasta = mkdtempSync(join(tmpdir(), 'capa-')), planos = JSON.parse(readFileSync(join(AQUI, 'dados/planos.json'), 'utf8'));
cpSync(join(AQUI, 'estatico'), join(pasta, 'estatico'), { recursive: true }); writeFileSync(join(pasta, '404.html'), '');
const papel = (arte, estilo) => `<div style="position:absolute;${estilo}">${arte}</div>`;
writeFileSync(join(pasta, 'index.html'), `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300..700&family=Reenie+Beanie&display=swap" rel="stylesheet"><link rel="stylesheet" href="estatico/site.css">
<style>html,body{width:1200px;height:630px;overflow:hidden}*{animation:none!important}h1{position:absolute;left:62px;top:52px;font-size:146px;line-height:.84;letter-spacing:-.06em}.pe-capa{position:absolute;left:68px;bottom:56px;font-size:27px;line-height:1.35;color:#d3d8cb}.pe-capa .marca{display:flex;font-size:34px;color:#EEF1EA;margin-bottom:10px}.pe-capa .centavo{width:26px;height:26px}.ponto{width:.21em;height:.21em}.mesa-capa{position:absolute;inset:0;--pt:16.5px}</style>
<body><div class="mesa-capa">${papel(luz(), 'left:915px;top:-8px;rotate:7deg')}${papel(cupomFeira(), 'left:690px;top:26px;rotate:-6deg')}${papel(caderno([['Seu Nilo', '44,00', 'pago'], ['Dona Lúcia', '58,00'], ['Tereza', '12,50']]), 'left:930px;top:330px;rotate:5deg')}${papel(recibo('<span class="carimbo">Recebido</span>'), 'left:630px;top:404px;rotate:-4deg')}</div>
<h1>Cada<br>centavo<br>conta<span class="ponto"></span></h1><div class="pe-capa"><span class="marca"><i class="centavo"></i>ERP Valen</span>Sistema financeiro por módulos.<br>A partir de ${din(planos.base.preco)} por mês.</div></body></html>`);
const s = servir(0, pasta); await new Promise(r => s.listening ? r() : s.once('listening', r));
const nav = await abrir(), aba = await nav.aba({ w: 1200, h: 630 });
await aba.vai(`http://127.0.0.1:${s.address().port}/`); await aba.js('await document.fonts.ready'); await espera(500);
await aba.foto(join(AQUI, 'estatico/fotos/og.png')); await nav.fechar(); s.close(); console.log('estatico/fotos/og.png'); process.exit(0);
