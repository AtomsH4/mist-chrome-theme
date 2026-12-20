import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = fileURLToPath(new URL('./', import.meta.url));
const profile = await mkdtemp(join(tmpdir(), 'mist-chrome-'));
let context;
try {
  context = await chromium.launchPersistentContext(profile, {
    channel: 'chromium',
    headless: true,
    ignoreDefaultArgs: ['--disable-extensions'],
    args: ['--enable-unsafe-extension-debugging'],
  });
  const session = await context.browser().newBrowserCDPSession();
  const theme = await session.send('Extensions.loadUnpacked', { path: join(root, 'browser') });
  const tab = await session.send('Extensions.loadUnpacked', { path: join(root, 'new-tab') });
  assert.ok(theme.id && tab.id);
  const page = await context.newPage();
  await page.goto(`chrome-extension://${tab.id}/index.html`);
  assert.equal(await page.locator('.signature').count(), 0);
  await page.locator('.shortcut-icon').evaluate(image => image.decode());
  assert.equal(await page.getByRole('searchbox').count(), 1);
  assert.equal(await page.getByRole('navigation', { name: '常用链接' }).getByRole('link').count(), 1);
  assert.equal(await page.locator('form').getAttribute('action'), 'https://www.google.com/search');
  await page.emulateMedia({ colorScheme: 'light' });
  const light = await page.locator('body').evaluate(element => getComputedStyle(element).backgroundColor);
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  const dark = await page.locator('body').evaluate(element => getComputedStyle(element).backgroundColor);
  assert.notEqual(light, dark, 'System color scheme should change the background');
  assert.equal(await page.locator('.theme-toggle').count(), 0);
  await page.emulateMedia({ colorScheme: 'light' });
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'light');
  await page.reload();
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
  const midnight = await session.send('Extensions.loadUnpacked', { path: join(root, 'browser-dark') });
  assert.ok(midnight.id, 'Dark theme should load');
  console.log('Light and dark themes loaded. New tab and color schemes verified.');
} finally {
  await context?.close();
  await rm(profile, { recursive: true, force: true });
}
