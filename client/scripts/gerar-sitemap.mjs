// Gera public/sitemap.xml e public/robots.txt com o domínio real (VITE_SITE_URL)
// e inclui as amostras do banco, se a API estiver acessível durante o build.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function lerEnv() {
  const env = { ...process.env };
  const arquivo = resolve(raiz, '.env');
  if (existsSync(arquivo)) {
    for (const linha of readFileSync(arquivo, 'utf8').split(/\r?\n/)) {
      const m = linha.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m && env[m[1]] === undefined) env[m[1]] = m[2].replace(/^["']|["']$/g, '');
    }
  }
  return env;
}

const env = lerEnv();
const site = (env.VITE_SITE_URL || 'http://localhost:5173').replace(/\/$/, '');
const api = (env.VITE_API_URL || 'http://localhost:3001/api').replace(/\/$/, '');

const paginas = ['/', '/projeto', '/acervo', '/membros', '/resultados-e-eventos'];
let amostras = [];
try {
  const r = await fetch(`${api}/amostras?limite=48&pagina=1`, { signal: AbortSignal.timeout(5000) });
  const primeira = await r.json();
  amostras = primeira.dados || [];
  for (let p = 2; p <= (primeira.totalPaginas || 1); p++) {
    const resp = await fetch(`${api}/amostras?limite=48&pagina=${p}`, { signal: AbortSignal.timeout(5000) });
    amostras.push(...((await resp.json()).dados || []));
  }
} catch {
  console.warn('API indisponível: sitemap gerado apenas com as páginas estáticas.');
}

const urls = [
  ...paginas.map((p) => `  <url><loc>${site}${p === '/' ? '/' : p}</loc></url>`),
  ...amostras.map((a) => `  <url><loc>${site}/acervo/${a.id}</loc></url>`),
];
writeFileSync(
  resolve(raiz, 'public/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);
writeFileSync(
  resolve(raiz, 'public/robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /acervo/nova\nDisallow: /acervo/*/editar\n\nSitemap: ${site}/sitemap.xml\n`,
);
console.log(`Sitemap gerado: ${urls.length} URLs (${amostras.length} amostras).`);
