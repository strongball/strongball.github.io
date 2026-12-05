import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(scriptDir, '..');
const distDir = path.join(rootDir, 'dist');

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer(async (req, res) => {
      const reqPath = (req.url ?? '/').split('?')[0];
      const safePath = reqPath === '/' ? '/index.html' : reqPath;
      let filePath = path.join(distDir, safePath);

      try {
        const stat = await fs.stat(filePath);
        if (stat.isDirectory()) {
          filePath = path.join(filePath, 'index.html');
        }
      } catch {
        filePath = path.join(distDir, 'index.html');
      }

      try {
        const data = await fs.readFile(filePath);
        const ext = path.extname(filePath);
        res.writeHead(200, { 'Content-Type': mimeTypes[ext] ?? 'application/octet-stream' });
        res.end(data);
      } catch {
        res.writeHead(404);
        res.end('Not found');
      }
    });

    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      if (!address || typeof address === 'string') {
        throw new Error('Failed to bind static server');
      }
      resolve({ server, port: address.port });
    });
  });
}

async function main() {
  const { server, port } = await startStaticServer();
  const browser = await chromium.launch();

  try {
    const page = await browser.newPage();
    await page.goto(`http://127.0.0.1:${port}/#pdf`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);

    await page.pdf({
      path: path.join(distDir, 'resume.pdf'),
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
    });

    await page.getByLabel('精簡排版').check();
    await page.pdf({
      path: path.join(distDir, 'resume-compact.pdf'),
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
    });

    console.log('Generated dist/resume.pdf and dist/resume-compact.pdf');
  } finally {
    await browser.close();
    server.close();
  }
}

main();
