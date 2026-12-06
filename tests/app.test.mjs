import { after, before, it } from 'node:test';
import assert from 'node:assert/strict';
import { request } from 'node:http';
import { launchBrowser, openApp, startServer } from './helpers.mjs';
import { PHASES } from '../public/data.mjs';

const KEY = 'pxg-tools:voidmania-guide:v1';
const TOTAL = PHASES.flatMap((p) => p.steps).length;

/** @type {import('./helpers.mjs').TestServer} */
let server;
/** @type {import('./helpers.mjs').Browser} */
let browser;

before(async () => {
  server = await startServer();
  browser = await launchBrowser();
});
after(async () => {
  await browser.close();
  await server.stop();
});

/**
 * @param {import('./helpers.mjs').Page} page
 * @returns {Promise<{done: string[], reveal: boolean} | null>}
 */
const saved = (page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? 'null'), KEY);

it('renderiza todas as fases, etapas e fontes', async () => {
  const page = await openApp(browser, server.url);
  assert.equal(await page.$$eval('.phase', (e) => e.length), PHASES.length);
  assert.equal(await page.$$eval('.step', (e) => e.length), TOTAL);
  assert.equal(await page.$$eval('#toc a', (e) => e.length), TOTAL);
  assert.ok((await page.$$eval('#sources a', (e) => e.length)) >= 5);
  assert.equal(await page.$eval('#progress-text', (e) => e.textContent), `0 de ${TOTAL} etapas concluídas`);
});

it('spoilers começam fechados e o botão mostra todos', async () => {
  const page = await openApp(browser, server.url);
  assert.equal(await page.$$eval('details.spoiler[open]', (e) => e.length), 0);
  await page.click('#reveal');
  assert.equal(await page.$$eval('details.spoiler[open]', (e) => e.length), TOTAL);
  assert.equal((await saved(page))?.reveal, true);
  await page.click('#reveal');
  assert.equal(await page.$$eval('details.spoiler[open]', (e) => e.length), 0);
});

it('marcar uma etapa atualiza progresso, sumário e persiste ao recarregar', async () => {
  const page = await openApp(browser, server.url);
  await page.click('#requisitos .step-head input');
  assert.equal(await page.$eval('#progress-text', (e) => e.textContent), `1 de ${TOTAL} etapas concluídas`);
  assert.equal(await page.$eval('#toc a[data-step=requisitos]', (e) => /** @type {HTMLElement} */ (e).dataset.done), 'true');
  assert.deepEqual((await saved(page))?.done, ['requisitos']);
  await page.reload();
  await page.waitForSelector('body[data-ready=true]');
  assert.equal(await page.$eval('#requisitos .step-head input', (e) => /** @type {HTMLInputElement} */ (e).checked), true);
});

it('limpar progresso pede confirmação e não mexe nos spoilers', async () => {
  const page = await openApp(browser, server.url, { [KEY]: JSON.stringify({ done: ['styx', 'ores'], reveal: true }) });
  assert.equal(await page.$eval('#progress-text', (e) => e.textContent), `2 de ${TOTAL} etapas concluídas`);
  page.once('dialog', (d) => d.dismiss());
  await page.click('#reset');
  assert.equal((await saved(page))?.done.length, 2);
  page.once('dialog', (d) => d.accept());
  await page.click('#reset');
  assert.deepEqual(await saved(page), { done: [], reveal: true });
  assert.equal(await page.$$eval('details.spoiler[open]', (e) => e.length), TOTAL);
});

it('ignora dados salvos inválidos e ids desconhecidos', async () => {
  const bad = await openApp(browser, server.url, { [KEY]: '{nao e json' });
  assert.equal(await bad.$eval('#progress-text', (e) => e.textContent), `0 de ${TOTAL} etapas concluídas`);
  const unknown = await openApp(browser, server.url, { [KEY]: JSON.stringify({ done: ['styx', 'inexistente'], reveal: false }) });
  assert.equal(await unknown.$eval('#progress-text', (e) => e.textContent), `1 de ${TOTAL} etapas concluídas`);
});

it('conteúdo de spoiler chega ao DOM como texto', async () => {
  const page = await openApp(browser, server.url);
  const text = await page.$eval('#giratina', (e) => e.textContent ?? '');
  assert.match(text, /Shadow Force/);
  assert.match(text, /89%/);
  assert.equal(await page.$$eval('#ores table, #craft-final ul', (e) => e.length > 0), true);
});

/**
 * @param {string} method
 * @param {string} path
 * @param {string} url
 * @returns {Promise<{status: number, headers: import('node:http').IncomingHttpHeaders}>}
 */
const http = (method, path, url) => new Promise((resolve, reject) => {
  const { port } = new URL(url);
  const req = request({ host: '127.0.0.1', port, path, method }, (res) => {
    res.resume();
    res.on('end', () => resolve({ status: res.statusCode ?? 0, headers: res.headers }));
  });
  req.on('error', reject);
  req.end();
});

it('servidor: só GET e HEAD, cabeçalhos e sem travessia de caminho', async () => {
  const ok = await http('GET', '/', server.url);
  assert.equal(ok.status, 200);
  assert.equal(ok.headers['cache-control'], 'no-cache');
  assert.equal((await http('HEAD', '/data.mjs', server.url)).status, 200);
  assert.equal((await http('POST', '/', server.url)).status, 405);
  assert.equal((await http('GET', '/..%2F..%2Fserver.mjs', server.url)).status, 404);
  assert.equal((await http('GET', '/nao-existe', server.url)).status, 404);
});
