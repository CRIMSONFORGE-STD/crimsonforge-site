#!/usr/bin/env node
/**
 * Verificação do site publicado (somente leitura: não envia o formulário nem altera nada).
 *
 * Uso:
 *   node scripts/check-site.mjs [url]        (ou defina SITE_URL)
 *   npm run check:site
 *
 * Saída: uma linha por verificação (OK, AVISO ou FALHA). Código de saída 1 se houver FALHA.
 */

const SITE = (process.argv[2] ?? process.env.SITE_URL ?? 'https://crimsonforge-site-fdav.netlify.app').replace(/\/+$/, '');
const INSTAGRAM = 'https://www.instagram.com/crimsonf0rg3';
const PAGES = [
  { path: '/', lang: 'pt', label: 'Início (PT)' },
  { path: '/en/', lang: 'en', label: 'Início (EN)' },
  { path: '/privacidade/', lang: 'pt', label: 'Privacidade (PT)' },
  { path: '/en/privacy/', lang: 'en', label: 'Privacidade (EN)' },
];
const SLOW_MS = 3000;

const results = [];
const add = (level, name, detail = '') => results.push({ level, name, detail });
const ok = (n, d) => add('OK', n, d);
const warn = (n, d) => add('AVISO', n, d);
const fail = (n, d) => add('FALHA', n, d);

async function get(url, init = {}) {
  const t0 = performance.now();
  const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(15000), ...init });
  return { res, ms: Math.round(performance.now() - t0) };
}

async function checkPage(page) {
  const url = SITE + page.path;
  let res, ms, html;
  try {
    ({ res, ms } = await get(url));
    html = await res.text();
  } catch (err) {
    fail(page.label, `sem resposta (${err.message})`);
    return null;
  }

  if (res.status === 401) {
    fail(page.label, '401: o site está protegido por login do Netlify e os visitantes não conseguem abrir');
    return null;
  }
  if (res.status !== 200) {
    fail(page.label, `HTTP ${res.status}`);
    return null;
  }
  if (!(res.headers.get('content-type') ?? '').includes('text/html')) fail(page.label, 'não devolveu HTML');
  else if (!/<title>[^<]+<\/title>/.test(html)) fail(page.label, 'sem <title>');
  else if (!/id="root"/.test(html)) fail(page.label, 'sem #root (a página não monta o React)');
  else if (!new RegExp(`data-lang="${page.lang}"`).test(html)) warn(page.label, `data-lang diferente de "${page.lang}"`);
  else if (ms > SLOW_MS) warn(page.label, `resposta lenta (${ms} ms)`);
  else ok(page.label, `${ms} ms`);

  return { url, html, res };
}

async function checkAssets(page) {
  const refs = [...page.html.matchAll(/(?:src|href)="([^"]+\.(?:js|css|jpg|png|webp|woff2?))"/g)].map((m) => m[1]);
  const urls = [...new Set(refs.map((r) => new URL(r, page.url).href))];
  const bad = [];
  for (const u of urls) {
    try {
      const { res } = await get(u, { method: 'GET' });
      if (!res.ok) bad.push(`${res.status} ${u}`);
      await res.arrayBuffer();
    } catch (err) {
      bad.push(`${err.message} ${u}`);
    }
  }
  if (bad.length) fail(`Arquivos de ${page.url.replace(SITE, '') || '/'}`, bad.join('; '));
  else ok(`Arquivos de ${page.url.replace(SITE, '') || '/'}`, `${urls.length} carregados`);
  return urls.filter((u) => u.endsWith('.js'));
}

async function checkBundle(jsUrls) {
  let code = '';
  for (const u of jsUrls) {
    try {
      code += await (await get(u)).res.text();
    } catch {
      /* já reportado em checkAssets */
    }
  }
  if (!code) return warn('Código do site', 'não consegui ler o JavaScript');

  // O endereço do formulário é embutido no build (VITE_CONTACT_ENDPOINT). Sem ele, o envio falha.
  const m = code.match(/https:\/\/(?:api\.web3forms\.com|formspree\.io|getform\.io|formsubmit\.co)[^"'`\s)]*/);
  if (m) ok('Formulário de contato', `destino configurado (${new URL(m[0]).host})`);
  else fail('Formulário de contato', 'sem destino no build: cadastre VITE_CONTACT_ENDPOINT no Netlify e refaça o deploy');

  if (code.includes(INSTAGRAM)) ok('Link do Instagram no site');
  else fail('Link do Instagram no site', 'endereço não encontrado no código publicado');
}

async function checkHeaders(page) {
  const h = page.res.headers;
  const missing = [];
  if (h.get('x-content-type-options') !== 'nosniff') missing.push('X-Content-Type-Options');
  if (!h.get('x-frame-options')) missing.push('X-Frame-Options');
  if (!h.get('referrer-policy')) missing.push('Referrer-Policy');
  if (!h.get('strict-transport-security') && SITE.startsWith('https')) missing.push('Strict-Transport-Security');
  if (missing.length) warn('Cabeçalhos de segurança', `faltando: ${missing.join(', ')}`);
  else ok('Cabeçalhos de segurança');
}

async function checkInstagram() {
  try {
    const { res } = await get(INSTAGRAM, { headers: { 'User-Agent': 'Mozilla/5.0 (verificacao-site)' } });
    if (res.status === 404) fail('Perfil do Instagram', 'HTTP 404: o perfil não existe mais');
    else if (res.ok) ok('Perfil do Instagram', 'responde');
    else warn('Perfil do Instagram', `HTTP ${res.status} (o Instagram costuma bloquear robôs)`);
  } catch (err) {
    warn('Perfil do Instagram', err.message);
  }
}

console.log(`Verificando ${SITE}\n`);

const pages = [];
for (const p of PAGES) {
  const r = await checkPage(p);
  if (r) pages.push(r);
}
if (pages.length) {
  await checkHeaders(pages[0]);
  const home = pages[0];
  const js = await checkAssets(home);
  for (const p of pages.slice(1)) await checkAssets(p);
  await checkBundle(js);
  await checkInstagram();
}

const icon = { OK: '[ OK  ]', AVISO: '[AVISO]', FALHA: '[FALHA]' };
for (const r of results) console.log(`${icon[r.level]} ${r.name}${r.detail ? ` — ${r.detail}` : ''}`);

const n = (l) => results.filter((r) => r.level === l).length;
console.log(`\n${n('OK')} ok, ${n('AVISO')} aviso(s), ${n('FALHA')} falha(s)`);
// exitCode (e não process.exit) evita um erro do Node no Windows ao encerrar com conexões abertas
process.exitCode = n('FALHA') > 0 ? 1 : 0;
