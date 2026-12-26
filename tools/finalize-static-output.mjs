import { copyFileSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const output = 'dist/client';
// Cloudflare Pages repeats modulepreload links in a Link header, where <base href="/"> does not
// apply, so a relative address is looked up inside the page's own folder and returns 404.
for (const file of readdirSync(output, { recursive: true })) {
  if (!file.endsWith('.html')) continue;
  const path = join(output, file);
  const html = readFileSync(path, 'utf8');
  const fixed = html.replace(
    /(<link rel="modulepreload" href=")(?!\/|https?:)/g,
    (_, start) => start + '/',
  );
  if (fixed !== html) writeFileSync(path, fixed);
}
// Cloudflare Pages uses a top-level 404.html instead of its SPA fallback.
copyFileSync(join(output, '404/index.html'), join(output, '404.html'));
