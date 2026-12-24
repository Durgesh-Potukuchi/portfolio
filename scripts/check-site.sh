#!/usr/bin/env bash
# Checks the site files: valid JavaScript, no missing files, nothing the security policy would block.
set -euo pipefail
cd "$(dirname "$0")/../public"
node --check main.js
node - <<'JS'
const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8').replace(/<!--[\s\S]*?-->/g, '');
const css = fs.readFileSync('styles.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const js = fs.readFileSync('main.js', 'utf8');
const problems = [];

// every file the page or the styles point to must exist
const value = `(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`;
const refs = [
  ...html.matchAll(new RegExp(`\\s(?:src|href)\\s*=\\s*${value}`, 'gi')),
  ...css.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^\s"')]+))\s*\)/gi),
].map(m => m[1] ?? m[2] ?? m[3]);
for (const ref of new Set(refs)) {
  if (/^(#|\/\/|[a-z][a-z0-9+.-]*:)/i.test(ref)) continue; // links to other places
  const file = ref.replace(/[?#].*$/, '').replace(/^\//, '');
  if (!fs.existsSync(file || 'index.html')) problems.push(`Missing file: ${ref}`);
}

// the security policy blocks inline code and styles
const tags = html.match(/<[a-z](?:"[^"]*"|'[^']*'|[^'">])*>/gi) || [];
for (const tag of tags) {
  const names = tag.replace(/"[^"]*"|'[^']*'/g, '""');
  if (/^<style\b/i.test(tag)) problems.push('Inline <style> found');
  const data = /^<script type="application\/ld\+json">$/i.test(tag); // facts for search engines, not code
  if (!data && /^<script\b/i.test(tag) && !/\ssrc\s*=/i.test(names)) problems.push(`Inline script found: ${tag}`);
  if (/\sstyle\s*=/i.test(names)) problems.push(`Inline style found: ${tag}`);
  if (/\son[a-z]+\s*=/i.test(names)) problems.push(`Inline event handler found: ${tag}`);
}
for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
  try { JSON.parse(m[1]); } catch { problems.push('The search engine data in index.html is not valid JSON'); }
}
if (/<[a-z][^>]*\sstyle\s*=\s*["']/i.test(js)) problems.push('Inline style found in main.js');
if (/\beval\(|document\.write|http:\/\//.test(html + js)) problems.push('Risky code found: eval, document.write or http://');

problems.forEach(p => console.log(p));
if (problems.length) process.exit(1);
console.log('Site files look good.');
JS
