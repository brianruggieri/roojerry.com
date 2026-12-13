#!/usr/bin/env node
import puppeteer from 'puppeteer';
import { BASE_URL } from '../helpers/server.js';

let failures = 0;
async function runTest(name, fn) {
	try { await fn(); console.log(`  ✓ ${name}`); }
	catch (e) { failures++; console.error(`  ✗ ${name}\n    ${e.message}`); }
}

const browser = await puppeteer.launch({ headless: 'new' });
const page = await browser.newPage();

await runTest('play tile opens fullscreen overlay and loads its src', async () => {
	await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
	// No iframe should be loaded before interaction
	const before = await page.$eval('#ie-overlay .ie-overlay__frame', f => f.getAttribute('src'));
	if (before !== 'about:blank') throw new Error(`frame preloaded: ${before}`);

	await page.click('.exp-tile--play');
	await page.waitForSelector('#ie-overlay[open]', { timeout: 3000 });
	const src = await page.$eval('#ie-overlay .ie-overlay__frame', f => f.getAttribute('src'));
	if (!src || src === 'about:blank') throw new Error('frame src not set after open');
});

await runTest('Escape closes the overlay and unloads the iframe', async () => {
	await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
	await page.click('.exp-tile--play');
	await page.waitForSelector('#ie-overlay[open]', { timeout: 3000 });
	await page.keyboard.press('Escape');
	await page.waitForFunction(
		() => !document.getElementById('ie-overlay').open,
		{ timeout: 3000 });
	const src = await page.$eval('#ie-overlay .ie-overlay__frame', f => f.getAttribute('src'));
	if (src !== 'about:blank') throw new Error(`frame not unloaded: ${src}`);
});

await runTest('open, close and reopen add no history, so Back never strands a blank overlay', async () => {
	// Reusing one iframe made every later load a joint-session-history entry: Back then
	// stepped only the iframe to about:blank inside the still-open overlay.
	await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
	const start = await page.evaluate(() => history.length);
	for (let i = 0; i < 3; i++) {
		await page.click('.exp-tile--play');
		await page.waitForSelector('#ie-overlay[open]', { timeout: 3000 });
		await page.click('.ie-overlay__close');
		await page.waitForFunction(() => !document.getElementById('ie-overlay').open, { timeout: 3000 });
	}
	await page.click('.exp-tile--play');
	await page.waitForSelector('#ie-overlay[open]', { timeout: 3000 });
	const after = await page.evaluate(() => history.length);
	if (after !== start) throw new Error(`history grew from ${start} to ${after}`);
	// Close, then reopen before the 1s teardown fallback: the stale timer must not close it.
	await page.click('.ie-overlay__close');
	await page.waitForFunction(() => !document.getElementById('ie-overlay').open, { timeout: 3000 });
	await page.click('.exp-tile--play');
	await page.waitForSelector('#ie-overlay[open]', { timeout: 3000 });
	await new Promise(r => setTimeout(r, 1200));
	if (!await page.$eval('#ie-overlay', o => o.open)) throw new Error('reopened overlay closed by a stale timer');
	await page.click('.ie-overlay__close');
	await page.waitForFunction(() => !document.getElementById('ie-overlay').open, { timeout: 3000 });
});

await runTest('phone: close button sits in its bar, never over the experiment', async () => {
	// Experiments put their own controls in the corners, so the site's close button
	// must stay outside the frame at every size.
	await page.setViewport({ width: 390, height: 664, isMobile: true, hasTouch: true });
	try {
		await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
		await page.$eval('.exp-tile--play', el => el.scrollIntoView());
		await page.tap('.exp-tile--play');
		await page.waitForSelector('#ie-overlay.is-expanded', { timeout: 3000 });
		await new Promise(r => setTimeout(r, 900)); // let the grow animation finish
		const g = await page.evaluate(() => {
			const box = s => document.querySelector(s).getBoundingClientRect().toJSON();
			return { close: box('.ie-overlay__close'), frame: box('.ie-overlay__frame'), vw: innerWidth, vh: innerHeight };
		});
		const { close: c, frame: f } = g;
		if (c.right > f.left && c.left < f.right && c.bottom > f.top && c.top < f.bottom)
			throw new Error(`close ${JSON.stringify(c)} overlaps frame ${JSON.stringify(f)}`);
		if (c.width < 44 || c.height < 44) throw new Error(`close button under 44px: ${c.width}x${c.height}`);
		if (Math.round(f.width) !== g.vw || Math.round(f.bottom) !== g.vh)
			throw new Error(`frame does not fill below the bar: ${JSON.stringify(f)} in ${g.vw}x${g.vh}`);
		await page.click('.ie-overlay__close');
		await page.waitForFunction(() => !document.getElementById('ie-overlay').open, { timeout: 3000 });
	} finally {
		await page.setViewport({ width: 800, height: 600 });
	}
});

await runTest('live tile has no iframe until interaction', async () => {
	await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
	const count = await page.$$eval('.exp-tile--live iframe', els => els.length);
	if (count !== 0) throw new Error(`live iframe present at load: ${count}`);
});

await runTest('hovering a live tile boots its toy inline', async () => {
	const tile = await page.$('.exp-tile--live');
	await tile.hover();
	await page.waitForSelector('.exp-tile--live.is-live .exp-tile__slot iframe', { timeout: 3000 });
	const src = await page.$eval('.exp-tile--live.is-live .exp-tile__slot iframe', f => f.getAttribute('src'));
	if (!src || !src.includes('/experiments/')) throw new Error(`inline src wrong: ${src}`);
});

await runTest('featured project tile links to its detail page', async () => {
	await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
	const href = await page.$eval('.exp-tile--project', a => a.getAttribute('href'));
	if (!href || !href.includes('/projects/')) throw new Error(`bad project href: ${href}`);
});

await runTest('reduced-motion: live tile does not auto-boot on hover', async () => {
	await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
	await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
	const tile = await page.$('.exp-tile--live');
	await tile.hover();
	await new Promise(r => setTimeout(r, 500));
	const count = await page.$$eval('.exp-tile--live iframe', els => els.length);
	if (count !== 0) throw new Error(`auto-booted under reduced motion: ${count}`);
	await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
});

await browser.close();
if (failures) process.exit(1);
console.log('experiments-wall: all passed');
