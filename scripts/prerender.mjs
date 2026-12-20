// Injecte le HTML pré-rendu de l'application (dist-ssr/entry-server.js) dans dist/index.html.
// Lancé par `npm run build`, après le build client et le build SSR.
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const indexPath = `${root}dist/index.html`;
const placeholder = '<div id="root"></div>';

const { render } = await import(pathToFileURL(`${root}dist-ssr/entry-server.js`).href);
const appHtml = await render();
const template = await readFile(indexPath, "utf8");
if (!template.includes(placeholder)) throw new Error(`${placeholder} introuvable dans dist/index.html`);
if (!appHtml.includes("<h1")) throw new Error("Pré-rendu sans <h1> : contenu manquant");

await writeFile(indexPath, template.replace(placeholder, `<div id="root">${appHtml}</div>`));
await rm(`${root}dist-ssr`, { recursive: true, force: true });
console.log(`Pré-rendu injecté dans dist/index.html (${Math.round(appHtml.length / 1024)} ko de HTML)`);
