#!/usr/bin/env node
/**
 * Public website check. Starts the production build (`next start`), crawls every internal link from the
 * home page and verifies each page:
 *   - every linked page answers 200, every in-page anchor exists, and an unknown path answers 404;
 *   - all expected pages are reachable from the navigation;
 *   - the PRD restrictions hold: no forms or inputs, no tel:/mailto:/sms:/messaging links, no external
 *     links, no login/booking/checkout/payment wording in links or buttons;
 *   - basic accessibility: lang attribute, one <h1>, a <title>, a main landmark, alt on every image;
 *   - the site never links to an admin area.
 *
 * Usage: pnpm build && pnpm check:site      (PORT env var to change the port; default 3456)
 */
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';

const PORT = Number(process.env.PORT ?? 3456);
const BASE = `http://127.0.0.1:${PORT}`;
const EXPECTED = ['/', '/about', '/classes', '/packages', '/gallery', '/contact'];

const FORBIDDEN = [
  [/<form[\s>]/i, 'a <form>'],
  [/<(input|textarea|select)[\s>]/i, 'a form field'],
  [/href="(tel|mailto|sms|whatsapp|viber):/i, 'a phone, email or messaging link'],
  [/href="https?:\/\/(?!127\.0\.0\.1|localhost)/i, 'an external link'],
  [/href="[^"]*(wa\.me|t\.me|m\.me|line\.me|viber)/i, 'a messaging link'],
  [/<(a|button)[^>]*>[^<]*\b(log ?in|sign ?up|register|book now|checkout|buy|pay now|add to cart)\b/i, 'a transactional action'],
  [/href="\/admin/i, 'a link to the admin dashboard'],
];

const failures = [];
const fail = (page, message) => failures.push(`${page}: ${message}`);

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(BASE);
      if (res.ok) return;
    } catch {
      // not up yet
    }
    await sleep(500);
  }
  throw new Error(`server did not start on ${BASE}`);
}

function checkPage(path, html) {
  for (const [pattern, what] of FORBIDDEN) if (pattern.test(html)) fail(path, `contains ${what}`);
  if (!/<html[^>]*\slang="[a-z-]+"/i.test(html)) fail(path, 'missing <html lang>');
  const h1 = (html.match(/<h1[\s>]/gi) ?? []).length;
  if (h1 !== 1) fail(path, `has ${h1} <h1> elements (expected 1)`);
  if (!/<title>[^<]+<\/title>/i.test(html)) fail(path, 'missing <title>');
  if (!/<main[\s>]/i.test(html)) fail(path, 'missing <main> landmark');
  for (const img of html.match(/<img\b[^>]*>/gi) ?? []) if (!/\salt="/i.test(img)) fail(path, 'an <img> without alt');
}

async function crawl() {
  const seen = new Map(); // path -> html
  const queue = ['/'];
  const anchors = []; // [fromPage, targetPath, id]
  while (queue.length) {
    const path = queue.shift();
    if (seen.has(path)) continue;
    const res = await fetch(BASE + path);
    if (res.status !== 200) {
      fail(path, `answered ${res.status}`);
      seen.set(path, '');
      continue;
    }
    const html = await res.text();
    seen.set(path, html);
    checkPage(path, html);
    for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
      if (!href.startsWith('/') && !href.startsWith('#')) continue;
      if (href.startsWith('/_next') || /\.(css|js|ico|png|jpg|svg|webp|txt|xml)$/.test(href)) continue;
      const [target, id] = href.startsWith('#') ? [path, href.slice(1)] : href.split('#');
      if (id) anchors.push([path, target || path, id]);
      if (!seen.has(target)) queue.push(target);
    }
  }
  for (const [from, target, id] of anchors) {
    const html = seen.get(target) ?? '';
    if (!new RegExp(`\\sid="${id}"`).test(html)) fail(from, `link to ${target}#${id} has no matching id`);
  }
  for (const page of EXPECTED) if (!seen.has(page)) fail(page, 'is not reachable from the navigation');
  return seen;
}

const server = spawn('npx', ['next', 'start', '-p', String(PORT)], { stdio: 'ignore', detached: true });
try {
  await waitForServer();
  const pages = await crawl();
  const missing = await fetch(`${BASE}/this-page-does-not-exist`);
  if (missing.status !== 404) fail('/this-page-does-not-exist', `answered ${missing.status} (expected 404)`);
  const designSystem = await fetch(`${BASE}/design-system`);
  if (designSystem.status !== 404) fail('/design-system', `answered ${designSystem.status} in production (expected 404)`);

  console.log(`Checked ${pages.size} pages: ${[...pages.keys()].join(', ')}`);
  if (failures.length) {
    console.error(`\n${failures.length} problem(s):\n- ${failures.join('\n- ')}`);
    process.exitCode = 1;
  } else {
    console.log('All checks passed.');
  }
} finally {
  try {
    process.kill(-server.pid);
  } catch {
    server.kill();
  }
}
