import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(process.cwd(), 'dist');
const origin = 'https://proactivephysio.in';
const robotsPath = join(root, 'robots.txt');
const sitemapPath = join(root, 'sitemap.xml');

function fail(message) {
  console.error('SEO validation failed: ' + message);
  process.exitCode = 1;
}

if (!existsSync(robotsPath)) fail('dist/robots.txt is missing.');
if (!existsSync(sitemapPath)) fail('dist/sitemap.xml is missing.');
if (process.exitCode) process.exit();

const robots = readFileSync(robotsPath, 'utf8');
if (!robots.includes('User-agent: *') || !/^Allow:\s*\/$/m.test(robots)) {
  fail('robots.txt must allow public crawling.');
}
if (!robots.includes('Sitemap: ' + origin + '/sitemap.xml')) {
  fail('robots.txt must declare the canonical sitemap URL.');
}

const sitemap = readFileSync(sitemapPath, 'utf8');
const urls = [...sitemap.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)].map((match) => match[1]);
if (!sitemap.includes('<urlset') || urls.length === 0) fail('sitemap.xml is empty or malformed.');
if (new Set(urls).size !== urls.length) fail('sitemap.xml contains duplicate URLs.');

for (const url of urls) {
  let parsed;
  try { parsed = new URL(url); } catch { fail('Invalid sitemap URL: ' + url); continue; }
  if (parsed.origin !== origin || parsed.search || parsed.hash) {
    fail('Non-canonical URL in sitemap: ' + url);
    continue;
  }
  const route = parsed.pathname === '/' ? '' : parsed.pathname.replace(/^\/+|\/+$/g, '');
  const htmlPath = join(root, route, 'index.html');
  if (!existsSync(htmlPath)) {
    fail('Sitemap URL has no generated HTML entry: ' + url);
    continue;
  }
  const html = readFileSync(htmlPath, 'utf8');
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1]?.trim();
  const description = html.match(/<meta name="description" content="([^"]*)"\s*\/>/)?.[1]?.trim();
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"\s*\/>/)?.[1];
  if (!title) fail('Missing title: ' + url);
  if (!description || description.length < 50) fail('Missing or very short meta description: ' + url);
  if (canonical !== url) fail('Canonical does not match sitemap URL: ' + url);
  if (!/<html lang="en-IN">/.test(html)) fail('Missing en-IN document language: ' + url);
  if (!html.includes('data-route-structured-data="true"')) fail('Missing static WebPage structured data: ' + url);
}

if (!process.exitCode) console.log('SEO validation passed for ' + urls.length + ' sitemap URLs.');
