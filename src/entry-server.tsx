import { StrictMode } from "react";
import { prerender } from "react-dom/static";
import App from "./App";

/**
 * Pré-rendu au build (scripts/prerender.mjs) : le HTML de la page, injecté dans dist/index.html pour que les moteurs
 * de recherche lisent le contenu sans exécuter le JavaScript. Le client (main.tsx) le remplace au démarrage.
 */
export async function render(): Promise<string> {
    // prerender attend que tout le contenu soit prêt (composants différés compris) avant de rendre le flux
    const { prelude } = await prerender(
        <StrictMode>
            <App />
        </StrictMode>,
    );
    return new Response(prelude).text();
}
