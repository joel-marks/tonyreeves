/**
 * Makes dist/og.png, the image shared links show: the top of the home page in
 * light mode. Run it after `astro build`. Anything missing stops the build.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { contactForm } from '../src/data/site.ts';
import { browser, root, serve } from './browser.mjs';

const dist = join(root, 'dist');
const site = `https://${readFileSync(join(dist, 'CNAME'), 'utf8').trim()}`;
const { origin, close } = await serve(dist);

/** Opens a built page at its public address, so that links are real. */
async function visit(path, options) {
  const context = await browser.newContext({ colorScheme: 'light', reducedMotion: 'reduce', ...options });
  const page = await context.newPage();
  const problems = [];
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => message.type() === 'error' && !message.location().url.startsWith(contactForm.serviceUrl) && problems.push(message.text()));
  // Only dist/ answers. Nothing reaches the network.
  await page.route('**/*', async (route) => {
    const url = new URL(route.request().url());
    // The contact form's script is not needed for a picture.
    if (url.origin === contactForm.serviceUrl) return route.abort('blockedbyclient');
    if (url.origin !== site) {
      problems.push(`asked for ${url.href}`);
      return route.abort();
    }
    const response = await route.fetch({ url: origin + url.pathname });
    if (!response.ok()) problems.push(`${url.pathname} is missing`);
    return route.fulfill({ response });
  });
  await page.goto(site + path, { waitUntil: 'networkidle' });

  const look = await page.evaluate(() => ({ ...document.documentElement.dataset }));
  if (look.theme !== 'paper' || 'tint' in look) {
    problems.push(`the look is ${JSON.stringify(look)}, not Paper without a tint`);
  }
  return {
    page,
    check() {
      if (problems.length) throw new Error(`${path}\n  ${problems.join('\n  ')}`);
    },
    close: () => context.close(),
  };
}

const fontsReady = (page) =>
  page.evaluate(async () => {
    await document.fonts.ready;
    // Astro's fallback faces name a font on the computer, which may not have it.
    const failed = [...document.fonts]
      .filter(({ family, status }) => status === 'error' && !/fallback/i.test(family))
      .map(({ family }) => family);
    if (failed.length) throw new Error(`Fonts failed: ${failed}`);
  });

async function makeShareImage() {
  const visited = await visit('/', { viewport: { width: 1200, height: 630 } });
  const { page } = visited;
  // No room for a scrollbar, which would cut the header's line short on Linux.
  await page.addStyleTag({ content: 'html { scrollbar-gutter: auto !important; scrollbar-width: none; }' });
  await fontsReady(page);
  await page.screenshot({ path: join(dist, 'og.png'), animations: 'disabled' });

  const tag = await page.locator('meta[property="og:image"]').getAttribute('content');
  const response = await fetch(tag.replace(site, origin));
  if (!response.ok || response.headers.get('content-type') !== 'image/png') throw new Error(`og:image ${tag} does not resolve`);
  visited.check();
  console.log(`og.png: ${tag} resolves`);
  await visited.close();
}

try {
  await makeShareImage();
} catch (error) {
  console.error(`\nRendering failed. ${error.message}`);
  process.exitCode = 1;
} finally {
  await browser.close();
  close();
}
