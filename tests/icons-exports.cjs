// Every icon component in src/atoms/Icons must be exported by the built
// package, in both the JavaScript entrypoint and its type declarations.
// Run after `npm run prepack`.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const iconsDir = path.join(root, 'src/atoms/Icons');
const icons = fs.readdirSync(iconsDir)
    .filter((file) => /^[A-Z]\w*\.tsx$/.test(file) && !file.includes('.stories.'))
    .map((file) => file.replace(/\.tsx$/, ''))
    .sort();

const barrels = fs.readdirSync(iconsDir).filter((file) => /^index\.tsx?$/.test(file));
assert.deepEqual(barrels, ['index.tsx'], 'Icons needs exactly one barrel, index.tsx (the library entry)');

const js = Object.keys(require(path.join(root, 'lib/Icons.cjs'))).filter((key) => key !== '__esModule').sort();
assert.deepEqual(js, icons, 'lib/Icons.cjs exports every icon');

const declarations = fs.readFileSync(path.join(root, 'lib/types/atoms/Icons/index.d.ts'), 'utf8');
const typed = [...declarations.matchAll(/as (\w+) }/g)].map((match) => match[1]).sort();
assert.deepEqual(typed, icons, 'lib/types/atoms/Icons/index.d.ts declares every icon');

console.log(`Icons exports validated (${icons.length} icons)`);
