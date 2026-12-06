// Mete el HTML en inglés dentro de dist/index.html para que haya contenido sin JavaScript y para SEO.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { render } from '../dist-ssr/entry-server.js';

const file = new URL('../dist/index.html', import.meta.url);
const html = readFileSync(file, 'utf8');
if (!html.includes('<!--app-->')) throw new Error('prerender: falta <!--app--> en index.html');
writeFileSync(file, html.replace('<!--app-->', () => render()));
rmSync(new URL('../dist-ssr', import.meta.url), { recursive: true, force: true });
