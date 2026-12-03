// Runs after the build. Writes a full HTML file for each page, plus 404.html, robots.txt and sitemap.xml.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { build } from 'vite'

await build({ logLevel: 'warn', build: { ssr: 'src/entry-server.tsx', outDir: 'dist-ssr', copyPublicDir: false } })
const { render, headTags, pages, siteUrl } = await import('../dist-ssr/entry-server.js')
const template = await readFile('dist/index.html', 'utf8')

async function page(path, file) {
  const body = await render(path)
  const html = template
    .replace(/<title>.*?<\/title>/s, () => headTags(path))
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${path}">${body}</div>`)
  if (!html.includes('data-path')) throw new Error('index.html no longer contains the empty root element')
  await mkdir(dirname(`dist/${file}`), { recursive: true })
  await writeFile(`dist/${file}`, html)
}

for (const path of Object.keys(pages)) await page(path, `${path.slice(1)}index.html`)
await page('/404/', '404.html')

const sitemap = siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ''
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n${sitemap}`)
if (siteUrl) {
  const urls = Object.keys(pages).map((p) => `  <url><loc>${siteUrl}${p}</loc></url>`).join('\n')
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
} else console.warn('VITE_SITE_URL is not set: canonical links and sitemap.xml were skipped. See README.md.')

await rm('dist-ssr', { recursive: true })
console.log(`Wrote ${Object.keys(pages).length} pages and 404.html`)
