import fs from 'node:fs'
import path from 'node:path'
import { solutions } from '../src/data/siteData.js'

const root = process.cwd()

/**
 * Vite reads .env.production itself, but this script runs in plain Node before
 * the Vite build, so process.env has nothing in it. Read the env files the same
 * way Vite would (real environment variables still win, which is what Netlify
 * build settings rely on).
 */
function readEnvFile(file) {
  const full = path.join(root, file)
  if (!fs.existsSync(full)) return {}
  return Object.fromEntries(
    fs
      .readFileSync(full, 'utf8')
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#'))
      .map((line) => {
        const eq = line.indexOf('=')
        if (eq === -1) return null
        const key = line.slice(0, eq).trim()
        const value = line.slice(eq + 1).trim().replace(/^["']|["']$/g, '')
        return [key, value]
      })
      .filter(Boolean),
  )
}

const fileEnv = { ...readEnvFile('.env'), ...readEnvFile('.env.production') }
const rawSiteUrl = process.env.VITE_SITE_URL || fileEnv.VITE_SITE_URL || ''
const siteUrl = rawSiteUrl.replace(/\/+$/, '')

if (!siteUrl) {
  console.warn('VITE_SITE_URL is not set; sitemap.xml was not generated. Set it in .env.production or in the host build settings.')
  process.exit(0)
}

// Derived from the catalogue so new solutions can never fall out of the sitemap.
const routes = ['/', '/about', '/products', ...solutions.map((s) => `/products/${s.slug}`)]

const lastmod = new Date().toISOString().slice(0, 10)

const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  routes
    .map((route) => `  <url><loc>${siteUrl}${route}</loc><lastmod>${lastmod}</lastmod></url>`)
    .join('\n') +
  '\n</urlset>\n'

fs.writeFileSync(path.join(root, 'public', 'sitemap.xml'), xml)
console.log(`Generated sitemap.xml with ${routes.length} URLs for ${siteUrl}`)
