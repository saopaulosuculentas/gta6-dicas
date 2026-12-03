// Capas dos perfis do site nas redes (X 1500x500 e Reddit 1920x384), no mesmo estilo do og.png.
// Uso: node agente/capas-redes.mjs  → grava em redes/
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

mkdirSync('redes', { recursive: true });

const capa = (w, h, linhas) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<defs>
<linearGradient id="s" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#ffb347"/><stop offset=".3" stop-color="#ff6a4d"/><stop offset=".62" stop-color="#ff4fa3"/><stop offset="1" stop-color="#9a4dff"/></linearGradient>
<radialGradient id="a" cx="88%" cy="-5%" r="70%"><stop offset="0" stop-color="#ff4fa3" stop-opacity=".55"/><stop offset="1" stop-color="#ff4fa3" stop-opacity="0"/></radialGradient>
<radialGradient id="b" cx="35%" cy="-20%" r="75%"><stop offset="0" stop-color="#9a4dff" stop-opacity=".5"/><stop offset="1" stop-color="#9a4dff" stop-opacity="0"/></radialGradient>
<radialGradient id="c" cx="-5%" cy="100%" r="60%"><stop offset="0" stop-color="#ffb347" stop-opacity=".35"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
</defs>
<rect width="${w}" height="${h}" fill="#0d0916"/><rect width="${w}" height="${h}" fill="url(#a)"/><rect width="${w}" height="${h}" fill="url(#b)"/><rect width="${w}" height="${h}" fill="url(#c)"/>
<rect width="${w}" height="10" fill="url(#s)"/>
${linhas}
</svg>`;

// X: a foto redonda cobre o canto de baixo à esquerda, então o texto fica à direita
const x = capa(1500, 500, `
<text x="1420" y="150" text-anchor="end" font-family="Arial Narrow, Arial, sans-serif" font-weight="700" font-size="30" letter-spacing="7" fill="#ffb347">GTA 6 EM PORTUGUÊS</text>
<text x="1420" y="265" text-anchor="end" font-family="Impact, Arial Narrow, sans-serif" font-size="104" fill="#f4efe6">SENHAS, EASTER EGGS</text>
<text x="1420" y="370" text-anchor="end" font-family="Impact, Arial Narrow, sans-serif" font-size="104" fill="url(#s)">E SEGREDOS</text>
<text x="1420" y="440" text-anchor="end" font-family="Arial, sans-serif" font-size="34" fill="#d9d2e3">macetesgta6.com.br</text>`);

// Reddit: faixa baixa e larga; o centro é o que sempre aparece
const r = capa(1920, 384, `
<text x="960" y="170" text-anchor="middle" font-family="Impact, Arial Narrow, sans-serif" font-size="96" fill="#f4efe6">MACETES <tspan fill="url(#s)">GTA 6</tspan></text>
<text x="960" y="245" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" fill="#d9d2e3">Senhas, easter eggs e segredos conferidos no vídeo · macetesgta6.com.br</text>`);

// X em inglês (desde 03/12/2026 o perfil é em inglês)
const xEn = capa(1500, 500, `
<text x="1420" y="150" text-anchor="end" font-family="Arial Narrow, Arial, sans-serif" font-weight="700" font-size="30" letter-spacing="7" fill="#ffb347">CHECKED ON GAMEPLAY VIDEO</text>
<text x="1420" y="265" text-anchor="end" font-family="Impact, Arial Narrow, sans-serif" font-size="104" fill="#f4efe6">GTA 6 SAFE CODES,</text>
<text x="1420" y="370" text-anchor="end" font-family="Impact, Arial Narrow, sans-serif" font-size="104" fill="url(#s)">EASTER EGGS &amp; SECRETS</text>
<text x="1420" y="440" text-anchor="end" font-family="Arial, sans-serif" font-size="34" fill="#d9d2e3">macetesgta6.com.br/en</text>`);

await sharp(Buffer.from(x)).png().toFile('redes/capa-x.png');
await sharp(Buffer.from(xEn)).png().toFile('redes/capa-x-en.png');
await sharp(Buffer.from(r)).png().toFile('redes/capa-reddit.png');
console.log('redes/capa-x.png e redes/capa-reddit.png gerados');
