import { execSync } from 'node:child_process';
import { defineConfig } from 'vitest/config';

/**
 * Identifiant de la version construite, affiche dans « À propos ».
 *
 * Sans lui, impossible de savoir quelle version tourne reellement sur un
 * telephone : une application installee sert ses fichiers depuis son cache
 * et ne se met a jour que lorsqu'on accepte. « Ça ne marche pas » devient
 * alors indemelable — vieille version, ou defaut reel ?
 */
function versionConstruite(): string {
  const date = new Date().toISOString().slice(0, 16).replace('T', ' ');

  // GitHub Actions fournit le commit sans passer par git, ce qui evite de
  // dependre du PATH du processus de construction.
  const depuisCI = process.env.GITHUB_SHA?.slice(0, 7);
  if (depuisCI) return `${depuisCI} · ${date}`;

  try {
    return `${execSync('git rev-parse --short HEAD', { encoding: 'utf8' }).trim()} · ${date}`;
  } catch {
    // Hors depot git, ou git absent du PATH : la date suffit a comparer deux
    // versions, ce qui est tout ce qu'on demande a ce reperage.
    return date;
  }
}

export default defineConfig({
  define: {
    __VERSION_CONSTRUITE__: JSON.stringify(versionConstruite()),
  },
  // Chemins relatifs : l'application doit pouvoir etre servie depuis n'importe
  // quel sous-dossier, et fonctionner hors connexion une fois installee.
  base: './',
  build: {
    target: 'es2022',
    assetsInlineLimit: 0, // les polices restent des fichiers, pour le precache du service worker
  },
  test: {
    globals: true,
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
