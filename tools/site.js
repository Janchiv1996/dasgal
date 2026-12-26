// node tools/site.js <folder>      makes the folder that goes online (.github/workflows/site.yml runs it)
// Browsers keep every file for 10 minutes. If a new version used the same addresses, a student could get half of the old and half of the new files
// and a page would not open. So each version has a folder of its own, r/<commit>/, and only index.html says which one is current.
// The versions before it stay online too, for pages that are still open while a new one arrives.
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const KEEP = 8, root = join(dirname(fileURLToPath(import.meta.url)), '..'), out = process.argv[2];
if (!out) throw new Error('node tools/site.js <folder>');
const git = (...a) => execFileSync('git', a, { cwd: root, maxBuffer: 1 << 28 });
const unpack = (commit, to) => { mkdirSync(to, { recursive: true }); execFileSync('tar', ['-x', '-C', to], { input: git('archive', commit, 'js', 'content', 'css') }); };

rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
cpSync(join(root, 'assets'), join(out, 'assets'), { recursive: true });
const commits = git('log', '-n', String(KEEP), '--format=%h', '--', 'js', 'content', 'css').toString().trim().split('\n'), now = commits[0];
for (const c of commits) unpack(c, join(out, 'r', c));
// pages opened before 27 Dec 2026 have no version folder in their addresses: they go on with the version they started with
try { unpack('684339c', out); } catch { /* not in this copy of the history */ }
const page = readFileSync(join(root, 'index.html'), 'utf8'), made = page.replace(/(href|src)="(css|js)\//g, `$1="r/${now}/$2/`);
if ((made.match(new RegExp(`="r/${now}/`, 'g')) || []).length < 10) throw new Error('index.html: its css and js were not found');
writeFileSync(join(out, 'index.html'), made);
console.log(`version ${now}, ${commits.length} versions kept`);
