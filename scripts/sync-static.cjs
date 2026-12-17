// Optional authoring helper; the published site requires no Node dependencies.
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch(process.env.RESUME_BROWSER
    ? { executablePath: process.env.RESUME_BROWSER, headless: true }
    : { channel: 'msedge', headless: true });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error));
    const filename = path.resolve(__dirname, '..', 'index.html');
    await page.goto(pathToFileURL(filename).href);
    await page.evaluate(() => setLang('zh'));
    await page.evaluate(() => {
      document.documentElement.removeAttribute('style');
      document.documentElement.classList.remove('dialog-ready');
      document.getElementById('reading-progress')?.remove();
      document.querySelectorAll('.is-active').forEach(el => el.classList.remove('is-active'));
      document.querySelectorAll('[aria-current]').forEach(el => el.removeAttribute('aria-current'));
    });
    if (errors.length) throw errors[0];
    const html = (await page.content()).replace(/[ \t]+$/gm, '')
      .replace(/(style\.css|(?:data|script|motion)\.js)(?:\?v=[a-f0-9]+)?(?=")/g, (_, file) => {
        const source = fs.readFileSync(path.join(path.dirname(filename), file), 'utf8').replace(/\r\n/g, '\n');
        return file + '?v=' + createHash('sha256').update(source).digest('hex').slice(0, 8);
      });
    fs.writeFileSync(filename, html, 'utf8');
    console.log('Updated Chinese static content in index.html');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
