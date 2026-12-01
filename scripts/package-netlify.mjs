import { cp, mkdir, rm, writeFile } from 'node:fs/promises'
import { portalUrl } from '../config.mjs'
import { publicPages, unlistedPages } from '../.ssr/entry-server.js'

const source = new URL('../.vercel/output/static/', import.meta.url)
const output = new URL('../dist/', import.meta.url)
await rm(output, { recursive: true, force: true })
await mkdir(output, { recursive: true })
await cp(source, output, { recursive: true })

// Netlify's own "Pretty URLs" redirects /support to /support/ whenever support/
// is a real directory, and it does that BEFORE _redirects is read, so a rewrite
// rule here cannot win. Publishing support.html instead leaves no directory to
// redirect, and Netlify serves /support directly — the form the canonical tag,
// the sitemap and every internal link already use.
for (const page of [...publicPages, ...unlistedPages]) {
  if (page.path === '/') continue
  const dir = new URL('.' + page.path + '/', output)
  await cp(new URL('index.html', dir), new URL('.' + page.path + '.html', output))
  await rm(dir, { recursive: true, force: true })
}

// Netlify uses 302 for temporary redirects (307 is unsupported).
// Do not use an SPA catch-all: missing public URLs must remain real 404s.
// And do NOT add `/thing/ /thing 301` rules here: Netlify matches redirects
// with the trailing slash stripped, so that rule also matches /thing and every
// page becomes an infinite loop. With thing.html published, Netlify's own
// Pretty URLs already redirects /thing/ to /thing, which is the way we want.
const redirects = [
  ...['login', 'signup'].map(path => `/${path} ${portalUrl}/${path} 302!`),
  '/index.html / 301!',
  '/404 /404.html 404!',
  '/404.html /404.html 404!',
  '/* /404.html 404',
]
await writeFile(new URL('_redirects', output), redirects.join('\n') + '\n')

const preview = ['deploy-preview', 'branch-deploy'].includes(process.env.CONTEXT)
const headers = [
  '/assets/*\n  Cache-Control: public, max-age=31536000, immutable',
  ...unlistedPages.map(page => page.path + '\n  X-Robots-Tag: noindex'),
  '/404\n  X-Robots-Tag: noindex',
  '/404.html\n  X-Robots-Tag: noindex',
  ...(preview ? ['/*\n  X-Robots-Tag: noindex'] : []),
]
await writeFile(new URL('_headers', output), headers.join('\n\n') + '\n')
console.log('Netlify static deployment prepared in dist/.')
