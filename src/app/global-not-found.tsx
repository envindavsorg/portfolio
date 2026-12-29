import "./globals.css";

import type { Metadata } from "next";

import { CONTENT, NAME, PATHS } from "@/content";
import { fontVariables } from "@/fonts";

export const metadata: Metadata = {
  robots: { index: false },
  title: `404 — ${NAME}`,
};

/** Une seule page d'erreur pour les deux langues : l'adresse ne dit pas laquelle afficher. */
const NotFound = () => (
  <html className={fontVariables} lang="fr">
    <body>
      <main className="dots flex min-h-svh flex-col items-center justify-center gap-8 p-3 text-center lowercase">
        <h1 className="text-5xl">404</h1>
        {(["fr", "en"] as const).map((locale) => (
          <div className="space-y-3" key={locale} lang={locale}>
            <p>{CONTENT[locale].notFound}</p>
            <a className="button" href={PATHS[locale]}>
              {CONTENT[locale].back}
            </a>
          </div>
        ))}
      </main>
    </body>
  </html>
);

export default NotFound;
