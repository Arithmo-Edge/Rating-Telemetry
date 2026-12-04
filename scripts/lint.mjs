import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();

const HTML_ROUTES = [
  { file: 'index.html', expectedRootPath: './' },
  { file: 'core-arenas/index.html', expectedRootPath: '../' },
  { file: 'all-rounder/index.html', expectedRootPath: '../' },
  { file: 'championship-elo/index.html', expectedRootPath: '../' },
  { file: 'academy-elo/index.html', expectedRootPath: '../' },
  { file: 'merit-elo/index.html', expectedRootPath: '../' },
];

const JS_FILES = [
  'server.js',
  'assets/js/core/data.js',
  'assets/js/core/layout.js',
  'assets/js/pages/home.js',
  'assets/js/pages/core-arenas.js',
  'assets/js/pages/all-rounder.js',
  'assets/js/pages/championship-elo.js',
  'assets/js/pages/academy-elo.js',
  'assets/js/pages/merit-elo.js',
];

const REQUIRED_DOCS = [
  'README.md',
  'favicon.ico',
  'assets/img/favicon.ico',
  'public/favicon.ico',
  'sitemap.xml',
  'robots.txt',
  'public/sitemap.xml',
  'public/robots.txt',
];

for (const jsFile of JS_FILES) {
  const full = path.join(ROOT, jsFile);
  if (!fs.existsSync(full)) {
    console.error(`Missing JS file: ${jsFile}`);
    process.exit(1);
  }
  execFileSync(process.execPath, ['--check', full], { stdio: 'inherit' });
}

for (const docFile of REQUIRED_DOCS) {
  const full = path.join(ROOT, docFile);
  if (!fs.existsSync(full)) {
    console.error(`Missing required SEO/documentation file: ${docFile}`);
    process.exit(1);
  }
}

for (const { file, expectedRootPath } of HTML_ROUTES) {
  const full = path.join(ROOT, file);
  if (!fs.existsSync(full)) {
    console.error(`Missing HTML file: ${file}`);
    process.exit(1);
  }
  const html = fs.readFileSync(full, 'utf8');
  if (!html.includes(`<meta name="root-path" content="${expectedRootPath}"`)) {
    console.error(`Invalid or missing root-path meta in ${file}`);
    process.exit(1);
  }
  if (!html.includes('<link rel="canonical" href="https://rayaantasnim.github.io/Rating-Telemetry/')) {
    console.error(`Missing canonical URL in ${file}`);
    process.exit(1);
  }
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (ldMatches.length === 0) {
    console.error(`Missing Schema.org JSON-LD in ${file}`);
    process.exit(1);
  }
  for (const match of ldMatches) {
    try {
      JSON.parse(match[1]);
    } catch (err) {
      console.error(`Invalid JSON-LD in ${file}: ${err.message}`);
      process.exit(1);
    }
  }
  if (!html.includes('<noscript>')) {
    console.error(`Missing <noscript> fallback in ${file}`);
    process.exit(1);
  }
}

console.log(
  `Validated ${JS_FILES.length} JS modules, ${HTML_ROUTES.length} HTML routes (including JSON-LD), and ${REQUIRED_DOCS.length} SEO/documentation files.`,
);
