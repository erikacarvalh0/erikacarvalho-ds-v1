const fs = require('node:fs');
const sass = require('sass');

fs.mkdirSync('lib', { recursive: true });
fs.cpSync('src/style', 'lib/scss', { recursive: true });
fs.writeFileSync('lib/tokens.css', sass.compile('src/style/tokens.scss').css);

// styles.css = global rules (reset, fonts, custom properties, keyframes)
// followed by every component stylesheet extracted by the library build.
// Components no longer inject CSS at runtime, so consumers import this file.
const globals = sass.compile('src/style/default.scss').css;
const componentsPath = 'lib/index.css';
const libraryBuilt = fs.existsSync('lib/index.mjs');

if (libraryBuilt && !fs.existsSync(componentsPath)) {
    throw new Error(`${componentsPath} is missing: run the library build before packaging styles.`);
}

const components = fs.existsSync(componentsPath) ? fs.readFileSync(componentsPath, 'utf8') : '';
fs.writeFileSync('lib/styles.css', `${globals}\n\n/* Components */\n${components}`);
fs.rmSync(componentsPath, { force: true });
