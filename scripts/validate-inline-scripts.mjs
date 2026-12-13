// Every inline <script> in the built pages must parse. Scripts injected through
// template literals lose one level of backslashes ('\n' -> newline, '\/\/' -> '//'),
// which broke the Marketing AI runtime in production without failing the build.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const dist = path.join(process.cwd(), 'dist');
const pages = [];
(function walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith('.html')) pages.push(p); } })(dist);

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'inline-js-'));
const failures = [];
let checked = 0;
for (const page of pages) {
  const html = fs.readFileSync(page, 'utf8');
  for (const m of html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const [, attrs, body] = m;
    if (!body.trim() || /type=["']?(application\/(ld\+)?json|importmap|text\/template)/i.test(attrs)) continue;
    const file = path.join(tmp, `s${checked++}.${/type=["']?module/i.test(attrs) ? 'mjs' : 'js'}`);
    fs.writeFileSync(file, body);
    try { execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' }); }
    catch (error) { failures.push(`${path.relative(dist, page)} <script${attrs}>: ${String(error.stderr).split('\n').find(l => /Error/.test(l)) || 'parse error'}`); }
  }
}
fs.rmSync(tmp, { recursive: true, force: true });
if (failures.length) { console.error(failures.join('\n')); throw new Error(`${failures.length} inline script(s) do not parse`); }
console.log(`✅ ${checked} inline scripts parse across ${pages.length} pages`);
