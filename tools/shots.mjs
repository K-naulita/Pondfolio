import { createRequire } from 'module'; const { chromium } = createRequire('/home/claude/.npm-global/lib/node_modules/')('playwright')
const out = process.argv[2]
const b = await chromium.launch()
const errs = []
async function run(name, w, h, theme, fn) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, colorScheme: theme })
  const p = await ctx.newPage()
  p.on('console', m => m.type() === 'error' && errs.push(name + ': ' + m.text()))
  p.on('pageerror', e => errs.push(name + ' PAGEERR: ' + e.message))
  await p.goto('http://localhost:4173/')
  await fn(p)
  await ctx.close()
}
await run('hero-light', 1440, 900, 'light', async p => { await p.waitForTimeout(8500); await p.screenshot({ path: out + '/hero-light.png' }) })
await run('hero-dark', 1440, 900, 'dark', async p => { await p.waitForTimeout(8500); await p.screenshot({ path: out + '/hero-dark.png' }) })
await run('hub', 1440, 900, 'light', async p => { await p.evaluate(() => document.querySelector('#hub').scrollIntoView()); await p.waitForTimeout(800); await p.screenshot({ path: out + '/hub.png' }) })
await run('hub-dark-full', 1440, 900, 'dark', async p => { await p.screenshot({ path: out + '/full.png', fullPage: true }) })
await run('mobile', 390, 844, 'light', async p => { await p.waitForTimeout(8500); await p.screenshot({ path: out + '/m-hero.png' }); await p.evaluate(() => document.querySelector('#hub').scrollIntoView()); await p.waitForTimeout(500); await p.screenshot({ path: out + '/m-hub.png' }); await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(500); await p.screenshot({ path: out + '/m-foot.png' });
  console.log('scrollW', await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth])) })
for (const r of ['about','code','leadership','design','milestones','contact','toolkit']) await run(r, 1280, 800, 'light', async p => { await p.goto('http://localhost:4173/#/' + r); await p.waitForTimeout(700); await p.screenshot({ path: out + '/pg-' + r + '.png' }) })
console.log('errors', errs)
await b.close()
