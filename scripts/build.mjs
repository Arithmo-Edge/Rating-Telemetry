import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');

const REQUIRED_ROUTES = [
  'index.html',
  'core-arenas/index.html',
  'all-rounder/index.html',
  'championship-elo/index.html',
  'academy-elo/index.html',
  'merit-elo/index.html',
];

const COPY_ITEMS = [
  'index.html',
  'core-arenas',
  'all-rounder',
  'championship-elo',
  'academy-elo',
  'merit-elo',
  'assets',
  'favicon.ico',
  'robots.txt',
  'sitemap.xml',
];

for (const route of REQUIRED_ROUTES) {
  const full = path.join(ROOT, route);
  if (!fs.existsSync(full)) {
    console.error(`Missing required route: ${route}`);
    process.exit(1);
  }
}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

for (const item of COPY_ITEMS) {
  const src = path.join(ROOT, item);
  const dest = path.join(DIST, item);
  if (fs.existsSync(src)) {
    fs.cpSync(src, dest, { recursive: true });
  }
}

console.log(`Built ${REQUIRED_ROUTES.length} routes and static assets into dist/`);
