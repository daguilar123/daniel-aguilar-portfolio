import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const files = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/styles.css', ['styles.css', 'text/css; charset=utf-8']],
  ['/favicon.svg', ['favicon.svg', 'image/svg+xml']],
  ['/daniel-aguilar.jpg', ['daniel-aguilar.jpg', 'image/jpeg']],
  ['/robots.txt', ['robots.txt', 'text/plain; charset=utf-8']],
  ['/sitemap.xml', ['sitemap.xml', 'application/xml']],
]);

const headers = Object.fromEntries(
  (await readFile(new URL('./site/_headers', import.meta.url), 'utf8'))
    .split(/\r?\n/)
    .filter(line => line.startsWith('  '))
    .map(line => {
      const separator = line.indexOf(':');
      return [line.slice(0, separator).trim(), line.slice(separator + 1).trim()];
    }),
);

const port = Number(process.env.PORTFOLIO_PREVIEW_PORT ?? 4173);

createServer(async (request, response) => {
  const pathname = request.url.split('?')[0];
  const file = files.get(pathname);
  const [name, contentType] = file ?? ['404.html', 'text/html; charset=utf-8'];
  try {
    const content = await readFile(new URL(`./site/${name}`, import.meta.url));
    response.writeHead(file ? 200 : 404, {
      ...headers,
      'Content-Type': contentType,
      'X-Robots-Tag': 'noindex',
    });
    response.end(content);
  } catch {
    response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('The preview could not load this page.');
  }
}).listen(port, '127.0.0.1', () => {
  console.log(`Portfolio preview: http://127.0.0.1:${port}/`);
});
