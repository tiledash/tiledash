// Checks android-apps.json with plain Node: node .github/scripts/check-android-apps.mjs [file]
// The Tiledash server applies the same rules and skips an entry that breaks one.
import { readFileSync } from 'node:fs';

const file = process.argv[2] ?? 'android-apps.json';
const PACKAGE = /^[A-Za-z]\w*(\.[A-Za-z]\w*)+$/;
/** An app's own address, at most with one page name behind it (`cupra:`, `hue://smart-home`). */
const OWN = /^[a-z][a-z\d+.-]*:(\/\/[\w.-]*)?$/;
/** A plain website: a `#` or `;` could add instructions to the link Tiledash makes. */
const WEBSITE = /^https:\/\/[a-z\d-]+(\.[a-z\d-]+)+(\/[\w./~%-]*)?$/;
const REFUSED =
  /^(javascript|data|vbscript|file|blob|about|filesystem|view-source|chrome|content|intent|android-app|market|tel|sms|smsto|mms|mmsto|mailto|http|https):/;

const problems = [];
let apps;
try {
  apps = JSON.parse(readFileSync(file, 'utf8')).apps;
  if (!Array.isArray(apps)) throw new Error('"apps" has to be a list');
} catch (error) {
  problems.push(error.message);
  apps = [];
}
const seen = new Set();
for (const [index, app] of apps.entries()) {
  const at = `apps[${index}] (${app?.name ?? app?.package ?? 'no name'})`;
  const keys = Object.keys(app ?? {})
    .sort()
    .join();
  if (keys !== 'address,name,package')
    problems.push(`${at}: needs name, package and address, and nothing else`);
  if (typeof app?.name !== 'string' || !app.name.trim() || app.name.length > 80)
    problems.push(`${at}: name has to be 1 to 80 characters`);
  if (!PACKAGE.test(app?.package ?? '')) problems.push(`${at}: package isn't a package name`);
  const address = String(app?.address ?? '');
  if (
    address.length > 200 ||
    !(WEBSITE.test(address) || (OWN.test(address) && !REFUSED.test(address)))
  )
    problems.push(
      `${at}: address has to be like "spotify:", "hue://smart-home" or "https://music.youtube.com/"`,
    );
  if (seen.has(app?.package)) problems.push(`${at}: this package is in the list twice`);
  seen.add(app?.package);
}
if (problems.length) {
  console.error(problems.map((problem) => `- ${problem}`).join('\n'));
  process.exit(1);
}
console.log(`${apps.length} apps, all fine.`);
