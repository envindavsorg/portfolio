/**
 * Retire le JavaScript de Next des pages exportées.
 *
 * Aucun composant du site n'est interactif : les animations sont en CSS et les
 * missions se déplient avec <details>. Next livre pourtant son moteur et React
 * à chaque page, pour hydrater du HTML déjà complet. On les enlève après le
 * build. Le jour où un composant a besoin de "use client", ce script doit
 * partir : `e2e/site.spec.ts` vérifie que rien ne manque.
 */
import {
  globSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";

const OUT = "out";
const EXECUTABLE_SCRIPT =
  /<script(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/gu;
const SCRIPT_PRELOAD = /<link[^>]*as="script"[^>]*>/gu;
/**
 * Cloudflare remplace les liens « mailto: » par une version brouillée, qu'un
 * script à lui décode. La page bloque les scripts : le bouton « m'écrire »
 * serait cassé. Ces commentaires lui disent de ne pas y toucher.
 */
const EMAIL_LINK = /<a[^>]*href="mailto:[^>]*>[\s\S]*?<\/a>/gu;

for (const page of globSync(`${OUT}/**/*.html`)) {
  const html = readFileSync(page, "utf8")
    .replace(EXECUTABLE_SCRIPT, "")
    .replace(SCRIPT_PRELOAD, "")
    .replace(EMAIL_LINK, "<!--email_off-->$&<!--/email_off-->");
  writeFileSync(page, html);
}

// Les scripts eux-mêmes, et les données de navigation (.txt) que plus rien ne lit.
for (const file of [
  ...globSync(`${OUT}/_next/**/*.js`),
  ...globSync(`${OUT}/**/*.txt`, { exclude: [`${OUT}/robots.txt`] }),
]) {
  rmSync(file);
}
