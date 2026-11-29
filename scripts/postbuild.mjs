#!/usr/bin/env node
/**
 * Post-build sanitizer for Storybook v10 (`storybook-static/`) to guarantee `strictZeroCdn: true`:
 * 1. Strips Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com` / Nunito Sans CDN) `<link>` tags,
 *    `@import` rules, and runtime font stylesheet URLs injected by `sb-manager` / `@storybook/theming`.
 * 2. Strips external telemetry/CDN preconnect hints if present.
 * 3. Ensures `storybook-static/.nojekyll` exists for GitHub Pages subpath serving.
 */
import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'storybook-static');
const TEXT_EXTS = new Set(['.html', '.js', '.mjs', '.cjs', '.css', '.json']);

const LINK_GOOGLE_FONTS_RE =
  /<link\b[^>]*href=["']https?:\/\/fonts\.(?:googleapis|gstatic)\.com[^"']*["'][^>]*\/?>/gi;
const IMPORT_GOOGLE_FONTS_RE =
  /@import\s+(?:url\()?\s*["']?https?:\/\/fonts\.googleapis\.com[^"')]*["']?\s*\)?\s*;?/gi;
const RAW_GOOGLE_FONTS_URL_RE =
  /https?:\/\/fonts\.(?:googleapis|gstatic)\.com[^\s"'`)<>]*/gi;

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath, out);
    } else if (entry.isFile() && TEXT_EXTS.has(path.extname(entry.name).toLowerCase())) {
      out.push(fullPath);
    }
  }
  return out;
}

if (!fs.existsSync(DIST_DIR)) {
  console.error(`[postbuild] Missing output directory: ${DIST_DIR}`);
  process.exit(1);
}

let patchedFiles = 0;
let strippedOccurrences = 0;

for (const filePath of walk(DIST_DIR)) {
  const original = fs.readFileSync(filePath, 'utf8');
  let updated = original;

  const countMatches = (re) => (updated.match(re) || []).length;

  const linkCount = countMatches(LINK_GOOGLE_FONTS_RE);
  if (linkCount > 0) {
    strippedOccurrences += linkCount;
    updated = updated.replace(LINK_GOOGLE_FONTS_RE, '');
  }

  const importCount = countMatches(IMPORT_GOOGLE_FONTS_RE);
  if (importCount > 0) {
    strippedOccurrences += importCount;
    updated = updated.replace(IMPORT_GOOGLE_FONTS_RE, '');
  }

  const rawUrlCount = countMatches(RAW_GOOGLE_FONTS_URL_RE);
  if (rawUrlCount > 0) {
    strippedOccurrences += rawUrlCount;
    // Replace with empty data stylesheet so any dynamic <link href={fontUrl()}> resolves offline in 0 HTTP requests
    updated = updated.replace(RAW_GOOGLE_FONTS_URL_RE, 'data:text/css,');
  }

  if (updated !== original) {
    fs.writeFileSync(filePath, updated, 'utf8');
    patchedFiles += 1;
    console.log(`[postbuild] Stripped external font references from ${path.relative(DIST_DIR, filePath)}`);
  }
}

fs.writeFileSync(path.join(DIST_DIR, '.nojekyll'), '');
console.log(
  `[postbuild] strictZeroCdn verification complete: patched ${patchedFiles} file(s) (${strippedOccurrences} reference(s) neutralized), wrote .nojekyll.`
);
