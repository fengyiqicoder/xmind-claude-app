// Behavioral dead-button check: click each visible button (real mouse) and record whether ANYTHING happens:
// DOM mutation, focus change, storage write, file chooser, Claude/downloads call, navigation. No effect at all = dead.
import { chromium } from '$SCRATCH/pw/node_modules/playwright-core/index.mjs';
import { execSync } from 'child_process';
const S = '$SCRATCH';
const apps = process.argv.slice(2);
for (const a of apps) {
  if (a === 'store') execSync(`cp $STORE_REPO/artifact/store.html ${S}/t2/db-store.html`);
  else execSync(`{ printf '<!doctype html><html><head><meta charset=utf-8></head><body>'; cat $STORE_REPO/apps/${a}/index.html; printf '</body></html>'; } > ${S}/t2/db-${a}.html`, { shell: '/bin/bash' });
}
const SKIP = /delete|remove|clear|erase|discard|reset/i;
const b = await chromium.launch({ channel: 'chrome', headless: true });
for (const a of apps) {
  const ctx = await b.newContext({ locale: 'en-US', viewport: { width: 1280, height: 820 } });
  const p = await ctx.newPage(); let chooser = 0, popups = 0;
  p.on('filechooser', fc => { chooser++; fc.setFiles([]).catch(() => {}); });
  ctx.on('page', () => popups++);
  await p.addInitScript(() => {
    window.__ev = 0;try{localStorage.setItem('mindmap.startup','false')}catch{}
    const bump = () => { window.__ev++; };
    new MutationObserver(bump).observe(document, { subtree: true, childList: true, attributes: true, characterData: true });
    const ls = Storage.prototype.setItem; Storage.prototype.setItem = function (...x) { bump(); return ls.apply(this, x); };

    const so = window.open; window.open = (...x) => { bump(); return null; };
    window.claude = { use: async n => {
      if (n === 'sample') { const f = async () => { bump(); return { text: '' }; }; f.json = async () => { bump(); return {}; }; f.limits = async () => ({ images: true }); return f; }
      if (n === 'downloads') return { save: async () => { bump(); return {}; } };
      return null;
    } };
  });
  await p.goto(`http://127.0.0.1:8799/db-${a}.html`); await p.waitForTimeout(1500);
  const handles = await p.$$('button, [role=button]');
  const dead = []; let tested = 0;
  for (const h of handles) {
    try {
      if (!(await h.isVisible()) || (await h.isDisabled())) continue;
      const name = ((await h.getAttribute('aria-label')) || (await h.getAttribute('title')) || (await h.innerText()) || '').trim().replace(/\s+/g, ' ').slice(0, 32);
      if (SKIP.test(name)) continue;
      const box = await h.boundingBox(); if (!box || box.width < 4) continue;
      const e0 = await p.evaluate(() => window.__ev); const c0 = chooser, u0 = p.url(), w0 = popups;
      await p.mouse.click(box.x + box.width / 2, box.y + box.height / 2); await p.waitForTimeout(250);
      const e1 = await p.evaluate(() => window.__ev).catch(() => e0 + 1);
      tested++;
      if (e1 === e0 && chooser === c0 && p.url() === u0 && popups === w0) dead.push(name || '(unnamed)');
      await p.keyboard.press('Escape'); await p.waitForTimeout(80);
      if (!p.url().includes(`db-${a}`)) { await p.goto(`http://127.0.0.1:8799/db-${a}.html`); await p.waitForTimeout(800); }
    } catch { }
  }
  console.log(`${dead.length ? 'CHECK' : 'PASS '} ${a.padEnd(18)} tested=${tested}${dead.length ? ' no-effect=' + JSON.stringify(dead) : ''}`);
  await ctx.close();
}
await b.close();
