// Banners do topo das páginas (visual aprovado pelo dono em 20/12/2026): uma cena real do assunto à
// esquerda e o símbolo da Cube cortado à direita. Gera images/banners/*.png em 1264×380 (2× de 632×190) e,
// para os atalhos da Introdução, tile-*.png em 800×450 (2× de 400×225), com a cena maior.
//   WEB=~/Documents/GitHub/cube-hosting-web PW=<playwright-core> node scripts/banners/gerar.mjs
import fs from 'node:fs';
import path from 'node:path';
const WEB = process.env.WEB ?? `${process.env.HOME}/Documents/GitHub/cube-hosting-web/`;
const OUT = path.resolve('images/banners');
const { STACK_LOGOS: L } = await import(`${WEB}/packages/ui/src/lib/stack-logos.ts`);
const { ENGINE_LOGOS: E } = await import(`${WEB}/apps/app/lib/database-logos.ts`);
const stack = fs.readFileSync(`${WEB}/apps/site/src/components/logos-stack.ts`, 'utf8');
const DISCORD = /LOGO_DISCORD =\s*'([^']+)'/.exec(stack)[1];
const mark = fs.readFileSync(`${WEB}/apps/site/public/marca/logo.svg`, 'utf8').replace('width="100" height="100"', 'width="100%" height="100%"');
const ic = (d, c, s) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="${c}"><path d="${d}"/></svg>`;
const lang = (k, s = 26) => ic(L[k].path, L[k].color, s);
const DB = { postgres: '#699eca', mysql: '#4c9fc4', redis: '#FF4438', mongodb: '#47A248' };
const db = (k, s) => ic(E[k], DB[k], s);
const dot = (c) => `<u style="background:${c}"></u>`;
const card = (a, b, extra = '') => `<div class="card ${extra}"><div class="r"><b>${a}</b>${b}</div></div>`;
const SCENES = {
  comecando: `<div class="row">${card('projeto.zip', '<i>12 MB</i>')}<span class="arrow">→</span>${card('Bot', `<i>${dot('#34d399')}No ar</i>`)}</div>`,
  discord: `<div class="row"><span class="chip big">${ic(DISCORD, '#5865F2', 34)}</span>${card('Bot da loja', `<i>${dot('#34d399')}Online, 24 horas</i>`)}</div>`,
  hospedagem: `<div class="chips">${['node', 'python', 'java', 'go', 'php', 'ruby', 'dotnet', 'elixir', 'rust'].map((k) => `<span class="chip">${lang(k)}</span>`).join('')}</div>`,
  bancos: `<div class="chips four">${['postgres', 'mysql', 'redis', 'mongodb'].map((k) => `<span class="chip big">${db(k, 34)}</span>`).join('')}</div>`,
  blob: `${card('logo.png', '<i>público</i>')}<div class="url">cdn.cubehost.dev/q7Rf2kLm9xA1/logo.png</div>`,
  email: `${card('Minha Loja', `<i>${dot('#34d399')}Entregue</i>`)}<p class="sub">Seu código é 482913</p>`,
  acompanhar: `<pre><s>14:02:11</s> Bot conectado como Loja#1234\n<s>14:02:12</s> 3 comandos carregados\n<s>14:05:40</s> <em>GET /pedidos 200 · 41 ms</em></pre>`,
  dominios: `<div class="url big">🔒 loja.com.br</div><p class="sub">HTTPS pronto, sem configurar certificado.</p>`,
  conta: `<div class="row">${['Block', 'Stack', 'Tower', 'Fortress'].map((p, i) => `<span class="plan${i === 1 ? ' on' : ''}">${p}</span>`).join('')}</div><p class="sub">Pix ou cartão, por mês ou por ano.</p>`,
  ai: `<div class="q">Por que meu bot caiu?</div><div class="a"><span class="m">${mark}</span><span>Faltou memória às 14:02. Suba para 512 MB.</span></div>`,
  ferramentas: `<pre><b>$</b> cube deploy\n<em>✓</em> Enviado: meu-projeto (v14)\n<em>✓</em> No ar em 8 s</pre>`,
  seguranca: `${card('DISCORD_TOKEN', '<i>cifrada</i>')}${card('DATABASE_URL', '<i>cifrada</i>', 'dim')}`,
  problemas: `<pre><b>Error:</b> Cannot find module 'discord.js'\n<em>→</em> Falta no package.json:\n  npm install discord.js</pre>`,
};
const css = `@import url('https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap');
*{box-sizing:border-box;margin:0}body{background:#07090F;font:400 15px/1.5 Geist,sans-serif;color:#f4f4f4;-webkit-font-smoothing:antialiased}
.bn{position:relative;overflow:hidden;width:632px;height:190px;border-radius:16px;background:#0B0D15}.glow{position:absolute;inset:0;background:radial-gradient(420px 260px at 88% 60%,#7a2ff255,transparent 70%)}
.mk{position:absolute;right:-4%;top:-22%;height:144%;aspect-ratio:1}.bb{position:absolute;left:7%;top:0;bottom:0;width:56%;display:flex;flex-direction:column;justify-content:center;gap:10px}
.chips{display:grid;grid-template-columns:repeat(5,46px);gap:9px}.chips.four{grid-template-columns:repeat(4,64px);gap:12px}.chip{height:46px;border-radius:12px;background:#ffffff0a;border:1px solid #ffffff14;display:grid;place-items:center}.chip.big{height:64px;width:64px;border-radius:16px}
.row{display:flex;align-items:center;gap:10px}.arrow{color:#796CFC;font-size:22px}
.card{white-space:nowrap;border-radius:12px;background:#141722;border:1px solid #ffffff1a;padding:10px 14px;font-size:13.5px;min-width:150px}.card.dim{opacity:.55;margin-left:18px}.card .r{display:flex;justify-content:space-between;gap:14px;align-items:center}.card b{font-weight:600}.card i,.sub{font-style:normal;color:#9da5b5;font-size:12.5px;display:flex;align-items:center;gap:6px}
u{display:inline-block;width:6px;height:6px;border-radius:9px}
.url{font:500 13px 'Geist Mono';color:#c9cfdb;background:#ffffff08;border:1px solid #ffffff14;border-radius:9px;padding:8px 12px;align-self:flex-start}.url.big{font-size:16px;padding:11px 16px}
.plan{border:1px solid #ffffff1a;border-radius:999px;padding:7px 13px;font-size:13px;color:#c9cfdb}.plan.on{background:#796CFC;border-color:#796CFC;color:#fff}
.q{align-self:flex-start;background:#796CFC;border-radius:14px 14px 14px 4px;padding:8px 14px;font-size:13.5px}.a{display:flex;gap:9px;align-items:center;background:#141722;border:1px solid #ffffff1a;border-radius:14px;padding:10px 14px;font-size:13.5px;align-self:flex-start}.a .m{width:18px;height:18px;flex:none}
pre{font:400 13px/1.9 'Geist Mono';color:#d7dbe4;white-space:pre}pre em{color:#34d399;font-style:normal}pre s{color:#6e7583;text-decoration:none}pre b{color:#6FB4FF;font-weight:500}`;
const TILES = ['hospedagem', 'bancos', 'discord', 'ai', 'ferramentas', 'blob'];
// Nos atalhos a cena tem menos espaço: o texto fica mais curto.
const TILE_SCENES = {
  ...SCENES,
  discord: `<span class="chip big">${ic(DISCORD, '#5865F2', 34)}</span>${card('Bot da loja', `<i>${dot('#34d399')}Online</i>`)}`,
  ferramentas: `<pre><b>$</b> cube deploy\n<em>✓</em> Enviado (v14)\n<em>✓</em> No ar em 8 s</pre>`,
  blob: `${card('logo.png', '<i>público</i>')}<div class="url">cdn.cubehost.dev/…/logo.png</div>`,
};
const tileCss = `.tile{width:400px;height:225px}.tile .mk{height:92%;top:4%;right:-11%}.tile .bb{left:8%;width:56%}
.tile .chips{grid-template-columns:repeat(4,44px);gap:8px}.tile .chips.four{grid-template-columns:repeat(2,64px)}`;
const box = (id, cls, v) => `<div class="bn ${cls}" id="${id}"><div class="glow"></div><div class="mk">${mark}</div><div class="bb">${v}</div></div>`;
const html = `<!doctype html><meta charset=utf-8><style>${css}${tileCss}</style>${Object.entries(SCENES).map(([k, v]) => box(k, '', v)).join('')}${TILES.map((k) => box(`tile-${k}`, 'tile', TILE_SCENES[k])).join('')}`;
const { chromium } = (await import(process.env.PW ?? `${process.env.HOME}/Documents/post-cube/node_modules/playwright-core/index.js`)).default;
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 700, height: 300 } });
await page.setContent(html);
await page.waitForTimeout(1500);
fs.mkdirSync(OUT, { recursive: true });
for (const k of [...Object.keys(SCENES), ...TILES.map((t) => `tile-${t}`)]) await page.locator(`#${k}`).screenshot({ path: `${OUT}/${k}.png`, omitBackground: true });
await browser.close();
console.log(Object.keys(SCENES).length, 'banners em', OUT);
