import { readFileSync } from 'node:fs';
import path from 'node:path';

// Página inicial do novo site (HTML estático em /site/index.html).
// Os assets referenciados (assets/...) ficam em /public/assets.
export const dynamic = 'force-static';

export function GET() {
  const html = readFileSync(path.join(process.cwd(), 'site', 'index.html'), 'utf8');
  return new Response(html, {
    headers: { 'content-type': 'text/html; charset=utf-8' },
  });
}
