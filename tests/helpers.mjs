import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';

/** @typedef {import('puppeteer-core').Browser} Browser */
/** @typedef {import('puppeteer-core').Page} Page */
/** @typedef {{url: string, stop: () => Promise<void>}} TestServer */

/** @returns {Promise<number>} */
function freePort() {
  return new Promise((resolve, reject) => {
    const s = createServer();
    s.once('error', reject);
    s.listen(0, '127.0.0.1', () => {
      const { port } = /** @type {import('node:net').AddressInfo} */ (s.address());
      s.close(() => resolve(port));
    });
  });
}

/** @returns {Promise<TestServer>} */
export async function startServer() {
  const port = await freePort();
  const child = spawn(process.execPath, ['server.mjs', String(port)], { cwd: ROOT, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((resolve, reject) => {
    child.once('error', reject);
    child.once('exit', (code) => reject(new Error(`server.mjs saiu com código ${code}`)));
    child.stdout.on('data', (d) => String(d).includes('Servindo') && resolve(undefined));
  });
  child.stdout.resume();
  return {
    url: `http://127.0.0.1:${port}`,
    stop: () => new Promise((resolve) => {
      child.removeAllListeners('exit');
      child.once('exit', () => resolve());
      child.kill();
    }),
  };
}

/** @returns {Promise<Browser>} */
export function launchBrowser() {
  return puppeteer.launch({ executablePath: process.env.EDGE_PATH || EDGE, headless: true, args: ['--edge-skip-compat-layer-relaunch'] });
}

/**
 * Abre o guia num contexto isolado, com o localStorage opcionalmente semeado antes da carga.
 * @param {Browser} browser
 * @param {string} url
 * @param {Record<string, string>} [storage]
 * @returns {Promise<Page>}
 */
export async function openApp(browser, url, storage = {}) {
  const page = await (await browser.createBrowserContext()).newPage();
  await page.evaluateOnNewDocument((/** @type {Record<string, string>} */ seed) => {
    if (sessionStorage.getItem('seeded')) return;
    sessionStorage.setItem('seeded', '1');
    for (const [k, v] of Object.entries(seed)) localStorage.setItem(k, v);
  }, storage);
  await page.goto(url);
  await page.waitForSelector('body[data-ready=true]');
  return page;
}
