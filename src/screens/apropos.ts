/**
 * Ecran « À propos » : sauvegarde, stockage, sources et licences.
 *
 * La sauvegarde est placee en premier, et non reléguee en bas : c'est la
 * seule protection contre la perte des donnees, et la question qu'on se pose
 * en arrivant ici.
 */

import type { Ecran } from '../app/ecran';
import { etatHorsLigne, messageHorsLigne } from '../data/hors-ligne';
import { etatStockage, formaterOctets } from '../data/stockage';
import {
  analyser,
  appliquerImport,
  construireSauvegarde,
  dernierExport,
  ErreurSauvegarde,
  exportEnRetard,
  LIBELLES_STORES,
  marquerExport,
  nomFichier,
  preparerImport,
  totalApercu,
  type Apercu,
} from '../data/sauvegarde';
import { dateLongue, depuisISO } from '../domain/dates';
import { AVERTISSEMENT_FINALE, clipsDesLecons, finaleMalPrononcee } from '../domain/clips-audio';
import { clipsManquants } from '../ui/lecture';
import { nomVoix, surVoixChangees, voixDuSysteme } from '../ui/synthese';
import { afficherBandeau } from '../ui/bandeau';
import { el, remplacer } from '../ui/dom';

interface Source {
  nom: string;
  role: string;
  licence: string;
  lien: string;
}

const SOURCES: Source[] = [
  {
    nom: 'Amiri',
    role: 'Police du texte arabe.',
    licence: 'SIL Open Font License 1.1',
    lien: 'https://github.com/aliftype/amiri',
  },
  {
    nom: 'Hanken Grotesk',
    role: "Police de l'interface.",
    licence: 'SIL Open Font License 1.1',
    lien: 'https://github.com/hanken-design/HKGrotesk',
  },
  {
    nom: 'Newsreader',
    role: 'Police des titres.',
    licence: 'SIL Open Font License 1.1',
    lien: 'https://github.com/productiontype/Newsreader',
  },
  // L'attribution n'est pas une politesse : CC BY 4.0 l'exige, et c'est la
  // raison pour laquelle cette voix a ete retenue plutot que l'autre voix
  // arabe de Piper, dont le jeu d'entrainement ne declare aucune licence.
  {
    nom: 'ClArTTS (MBZUAI)',
    role: 'Corpus d’arabe classique dont est tirée la voix qui lit les phrases.',
    licence: 'CC BY 4.0',
    lien: 'https://huggingface.co/datasets/MBZUAI/ClArTTS',
  },
  {
    nom: 'Piper',
    role: 'Synthétiseur qui a produit les enregistrements, à la construction.',
    licence: 'MIT',
    lien: 'https://github.com/rhasspy/piper',
  },
];

export function ecranAPropos(): Ecran {
  return {
    titre: 'À propos',
    sousTitre: () => 'Sauvegarde, stockage et licences',

    async monter(racine: HTMLElement) {
      const horsLigne = el('div', { class: 'carte' });
      const sauvegarde = el('div', { class: 'carte' });
      const stockage = el('div', { class: 'carte' });
      const voix = el('div', { class: 'carte' });

      remplacer(
        racine,
        el(
          'section',
          { class: 'ecran', 'aria-label': 'À propos' },
          horsLigne,
          sauvegarde,
          stockage,
          voix,
          carteConfidentialite(),
          carteSources(),
          carteVersion(),
        ),
      );

      await dessinerHorsLigne(horsLigne);
      await dessinerSauvegarde(sauvegarde);
      await dessinerStockage(stockage);
      dessinerVoix(voix);
    },
  };
}

// ------------------------------------------------------------------
// Sauvegarde
// ------------------------------------------------------------------

async function dessinerSauvegarde(hote: HTMLElement): Promise<void> {
  const dernier = await dernierExport();
  const enRetard = await exportEnRetard();

  const zoneImport = el('div');

  const champFichier = el('input', {
    type: 'file',
    accept: '.json,application/json',
    class: 'sr',
    onChange: (evenement: Event) => {
      const entree = evenement.target as HTMLInputElement;
      const fichier = entree.files?.[0];
      // On vide la sélection : sinon, réimporter le même fichier après une
      // annulation ne déclencherait aucun évènement.
      entree.value = '';
      if (fichier) void chargerFichier(fichier, zoneImport, hote);
    },
  });

  remplacer(
    hote,
    el('h2', { class: 'bloc__titre', text: 'Sauvegarde' }),
    el('p', {
      class: 'note',
      text:
        'Tout est enregistré dans ce navigateur, et nulle part ailleurs. Exporte ' +
        'régulièrement : un fichier suffit à tout retrouver sur un autre appareil.',
    }),

    enRetard
      ? el('p', {
          class: 'note--demo',
          role: 'status',
          text:
            dernier === null
              ? 'Tu n’as encore jamais exporté.'
              : `Dernier export le ${dateLongue(depuisISO(dernier)).toLowerCase()} : il est temps d’en refaire un.`,
        })
      : el('p', {
          class: 'note',
          text: `Dernier export le ${dateLongue(depuisISO(dernier!)).toLowerCase()}.`,
        }),

    el(
      'div',
      { class: 'sauvegarde__actions' },
      el('button', {
        type: 'button',
        class: 'bouton bouton--large',
        text: 'Exporter tout',
        onClick: () => void exporter(true, hote),
      }),
      el('button', {
        type: 'button',
        class: 'bouton bouton--secondaire',
        text: 'Exporter sans les enregistrements',
        onClick: () => void exporter(false, hote),
      }),
      el('button', {
        type: 'button',
        class: 'bouton bouton--fantome',
        text: 'Importer une sauvegarde…',
        onClick: () => champFichier.click(),
      }),
    ),
    champFichier,
    zoneImport,
  );
}

async function exporter(avecAudio: boolean, hote: HTMLElement): Promise<void> {
  try {
    const sauvegarde = await construireSauvegarde({ avecAudio });
    const nom = nomFichier(avecAudio);
    telecharger(JSON.stringify(sauvegarde, null, 2), nom);
    await marquerExport();
    afficherBandeau(`Sauvegarde enregistrée : ${nom}`);
    await dessinerSauvegarde(hote);
  } catch (erreur) {
    afficherBandeau(
      erreur instanceof Error ? erreur.message : "L'export a échoué.",
    );
  }
}

/**
 * Declenche le telechargement d'un fichier.
 *
 * L'URL objet est liberee apres coup : sans cela, le contenu de chaque export
 * resterait en memoire jusqu'au rechargement de la page.
 */
function telecharger(contenu: string, nom: string): void {
  const blob = new Blob([contenu], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const lien = el('a', { href: url, download: nom, class: 'sr' });
  document.body.appendChild(lien);
  lien.click();
  lien.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

async function chargerFichier(
  fichier: File,
  zone: HTMLElement,
  hote: HTMLElement,
): Promise<void> {
  try {
    const sauvegarde = analyser(await fichier.text());
    const plan = await preparerImport(sauvegarde);
    const total = totalApercu(plan.apercu);

    if (total.nouveaux === 0 && total.remplaces === 0) {
      remplacer(
        zone,
        el(
          'div',
          { class: 'apercu', role: 'status' },
          el('p', {
            class: 'apercu__titre',
            text: 'Cette sauvegarde n’apporte rien de nouveau.',
          }),
          el('p', {
            class: 'note',
            text:
              'Tout ce qu’elle contient est déjà présent, ou plus ancien que ce que tu ' +
              'as ici. Rien n’a été modifié.',
          }),
        ),
      );
      return;
    }

    remplacer(
      zone,
      el(
        'div',
        { class: 'apercu', role: 'status' },
        el('p', { class: 'apercu__titre', text: 'Avant d’importer' }),
        el('p', {
          class: 'note',
          text: `Fichier du ${dateLongue(new Date(sauvegarde.exporteLe)).toLowerCase()}${
            sauvegarde.avecAudio ? '' : ', sans les enregistrements'
          }.`,
        }),
        tableauApercu(plan.apercu),
        el('p', {
          class: 'note',
          text:
            'Rien n’est écrasé sans raison : en cas de conflit, c’est la version la plus ' +
            'avancée qui est conservée.',
        }),
        el(
          'div',
          { class: 'sauvegarde__actions' },
          el('button', {
            type: 'button',
            class: 'bouton bouton--large',
            text: `Importer (${total.nouveaux + total.remplaces} éléments)`,
            onClick: async () => {
              await appliquerImport(plan);
              afficherBandeau('Sauvegarde importée.');
              remplacer(zone);
              await dessinerSauvegarde(hote);
            },
          }),
          el('button', {
            type: 'button',
            class: 'bouton bouton--secondaire',
            text: 'Annuler',
            onClick: () => remplacer(zone),
          }),
        ),
      ),
    );
  } catch (erreur) {
    remplacer(
      zone,
      el(
        'div',
        { class: 'apercu apercu--erreur', role: 'alert' },
        el('p', { class: 'apercu__titre', text: 'Import impossible' }),
        el('p', {
          class: 'note',
          text:
            erreur instanceof ErreurSauvegarde
              ? erreur.message
              : 'Ce fichier n’a pas pu être lu.',
        }),
      ),
    );
  }
}

function tableauApercu(apercu: Apercu): HTMLElement {
  const lignes = Object.entries(apercu).filter(
    ([, bilan]) => bilan.nouveaux > 0 || bilan.remplaces > 0,
  );

  return el(
    'div',
    { class: 'tableau-enveloppe' },
    el(
      'table',
      { class: 'tableau' },
      el(
        'thead',
        {},
        el(
          'tr',
          {},
          el('th', { scope: 'col', text: 'Données' }),
          el('th', { scope: 'col', text: 'Nouveaux' }),
          el('th', { scope: 'col', text: 'Mis à jour' }),
        ),
      ),
      el(
        'tbody',
        {},
        ...lignes.map(([store, bilan]) =>
          el(
            'tr',
            {},
            el('td', { text: LIBELLES_STORES[store as keyof typeof LIBELLES_STORES] ?? store }),
            el('td', { text: String(bilan.nouveaux) }),
            el('td', { text: String(bilan.remplaces) }),
          ),
        ),
      ),
    ),
  );
}

// ------------------------------------------------------------------
// Stockage, confidentialite, sources
// ------------------------------------------------------------------

async function dessinerStockage(hote: HTMLElement): Promise<void> {
  const etat = await etatStockage();

  remplacer(
    hote,
    el('h2', { class: 'bloc__titre', text: 'Stockage' }),
    el('p', {
      class: 'note',
      text: etat.persistant
        ? 'Stockage persistant accordé : le navigateur ne supprimera pas tes données pour libérer de la place.'
        : etat.supporte
          ? "Stockage non persistant : le navigateur pourrait supprimer les données s'il manque d'espace. Raison de plus pour exporter."
          : "Ce navigateur n'expose pas l'état du stockage.",
    }),
    etat.utilises !== null &&
      el('p', {
        class: 'note',
        text: `Espace utilisé : ${formaterOctets(etat.utilises)}${
          etat.quota !== null ? ` sur ${formaterOctets(etat.quota)} disponibles` : ''
        }.`,
      }),
  );
}

/**
 * Etat du mode hors connexion, en premiere carte.
 *
 * Tant qu'il n'etait affiche nulle part, « ça ne marche pas sans réseau »
 * restait indiagnosticable : on ne savait pas distinguer un service worker
 * absent d'un cache encore en train de se remplir.
 */
async function dessinerHorsLigne(hote: HTMLElement): Promise<void> {
  const dessiner = async () => {
    const etat = await etatHorsLigne();
    const pret = etat.genre === 'pret';

    remplacer(
      hote,
      el(
        'div',
        { class: 'recap__ligne' },
        el('h2', { class: 'bloc__titre', text: 'Hors connexion' }),
        el('span', {
          class: `pastille ${pret ? 'pastille--fait' : 'pastille--en-cours'}`,
          text: pret ? 'Prête' : etat.genre === 'installation' ? 'En cours' : 'Non installée',
        }),
      ),
      el('p', { class: 'note', text: messageHorsLigne(etat) }),
      pret
        ? el('p', {
            class: 'note',
            text:
              'Pour en avoir le cœur net : coupe le wifi et les données, puis relance ' +
              'l’application. Elle doit s’ouvrir normalement.',
          })
        : el('button', {
            type: 'button',
            class: 'bouton bouton--secondaire bouton--compact',
            text: 'Vérifier à nouveau',
            onClick: () => void dessiner(),
          }),
    );
  };

  await dessiner();
}

/**
 * Comment l'arabe est prononce.
 *
 * La carte a change de sujet. Elle rendait compte des voix du systeme, parce
 * que l'application s'en servait ; elle rend maintenant compte du **pack de
 * clips** livre avec elle. Le diagnostic des voix reste, replie, mais il ne
 * concerne plus que ce que le pack ne couvre pas.
 */
function dessinerVoix(hote: HTMLElement): void {
  const dessiner = () => {
    const clips = clipsDesLecons();
    const attendus = clips.length;
    const concernes = clips.filter((clip) => finaleMalPrononcee(clip.texte)).length;
    const manquants = clipsManquants();
    const nom = nomVoix();
    const toutes = voixDuSysteme();
    const arabes = toutes.filter((v) => v.langue.toLowerCase().startsWith('ar'));

    remplacer(
      hote,
      el(
        'div',
        { class: 'recap__ligne' },
        el('h2', { class: 'bloc__titre', text: 'Voix de lecture' }),
        el('span', {
          class: `pastille ${manquants === 0 ? 'pastille--fait' : 'pastille--en-cours'}`,
          text: manquants === 0 ? 'Enregistrements' : 'Incomplet',
        }),
      ),
      el('p', {
        class: 'note',
        text:
          `Les ${attendus} phrases du programme sont lues par des enregistrements ` +
          'livrés avec l’application. Rien à installer, et ça marche hors connexion.',
      }),

      manquants > 0
        ? el('p', {
            class: 'note',
            text:
              `${manquants} enregistrement(s) n’ont pas pu être chargés. ` +
              'Vérifie le mode hors connexion ci-dessus, puis accepte la mise à jour.',
          })
        : null,

      // Un defaut connu se dit. Le taire reviendrait a laisser quelqu'un
      // s'entrainer sur une finale fausse en croyant la voix fiable.
      el(
        'p',
        { class: 'note apropos__reserve' },
        el('strong', { text: 'Réserve : ' }),
        el('span', {
          text:
            `${concernes} des ${attendus} phrases se terminent par un nominatif ` +
            `indéfini. ${AVERTISSEMENT_FINALE}`,
        }),
      ),

      // Les voix du systeme ne servent plus que de secours, pour la darija et
      // les textes importes. Le detail reste accessible : c'est lui qui a
      // permis de comprendre qu'un telephone pouvait exposer quatre-vingt-sept
      // voix sans une seule en arabe.
      el(
        'details',
        { class: 'diagnostic' },
        el('summary', { text: 'Voix du système (secours)' }),
        el('p', {
          class: 'note',
          text:
            'Utilisées seulement pour un texte absent du programme — une phrase ' +
            'du carnet de darija, par exemple. Elles ne savent de toute façon pas ' +
            'dire la darija : la phrase serait lue avec l’accent de l’arabe standard.',
        }),
        el('p', {
          class: 'note',
          text: nom
            ? `Voix de secours : « ${nom} ».`
            : `Aucune voix arabe de secours. ${toutes.length} voix vues en tout.`,
        }),
        toutes.length > 0
          ? el(
              'div',
              { class: 'diagnostic__bloc' },
              el('p', { class: 'note', text: 'Langues disponibles :' }),
              el('p', {
                class: 'diagnostic__langues',
                text: [...new Set(toutes.map((v) => v.langue))].sort().join('  ·  '),
              }),
            )
          : null,
        arabes.length === 0 && toutes.length > 0
          ? el('p', { class: 'note', text: pisteSansArabe(toutes.length) })
          : null,
      ),
    );
  };

  surVoixChangees(dessiner, hote);
  dessiner();
}

/**
 * Piste a suivre quand le systeme expose des voix mais aucune en arabe.
 *
 * Ne concerne plus que la voix de secours, depuis que les lecons sont lues
 * par des enregistrements. Le conseil reste utile pour la darija, et surtout
 * il documente un diagnostic qui a demande deux jours : les deux causes ne se
 * soignent pas de la meme facon, et le nombre de voix les departage. Le
 * moteur maison de Samsung n'en expose qu'une poignee ; au-dela, celui de
 * Google est deja en place et c'est la donnee vocale arabe qui manque — or
 * Chrome releve la liste du moteur au demarrage de son processus, si bien
 * qu'une voix tout juste installee reste invisible jusqu'a un arret force.
 *
 * Constate pour de vrai : quatre-vingt-sept voix, aucune en arabe, et le
 * conseil de basculer sur Google ne pouvait que faire perdre du temps.
 */
const VOIX_MOTEUR_RICHE = 20;

function pisteSansArabe(nombreDeVoix: number): string {
  if (nombreDeVoix < VOIX_MOTEUR_RICHE) {
    return (
      'Aucune voix arabe, et peu de voix en tout : le moteur de synthèse ' +
      'choisi dans les réglages du téléphone n’en fournit pas. Sur Samsung, ' +
      'bascule le moteur sur « Services vocaux de Google ».'
    );
  }

  return (
    'Aucune voix arabe, alors que le moteur en expose beaucoup : la donnée ' +
    'vocale arabe n’est pas installée pour lui. Dans Paramètres → ' +
    'Synthèse vocale → engrenage → « Installer les données vocales », ' +
    'télécharge l’arabe. Si tu l’as déjà fait, ferme complètement Chrome ' +
    '(Paramètres → Applications → Chrome → Forcer l’arrêt) : Chrome relève ' +
    'la liste des voix au démarrage et ne voit pas celles ajoutées depuis.'
  );
}

/**
 * Version construite.
 *
 * Une application installee sert ses fichiers depuis son cache et ne se met a
 * jour que lorsqu'on l'accepte : sans ce reperage, impossible de distinguer
 * un defaut reel d'une version simplement ancienne.
 */
function carteVersion(): HTMLElement {
  return el(
    'div',
    { class: 'carte' },
    el('h2', { class: 'bloc__titre', text: 'Version' }),
    el('p', { class: 'note diagnostic__version', text: __VERSION_CONSTRUITE__ }),
    el('p', {
      class: 'note',
      text:
        'À communiquer en cas de problème : elle dit quelle version tourne vraiment ' +
        'sur cet appareil, qui n’est pas forcément la dernière publiée.',
    }),
  );
}

function carteConfidentialite(): HTMLElement {
  return el(
    'div',
    { class: 'carte' },
    el('h2', { class: 'bloc__titre', text: 'Tes données restent sur cet appareil' }),
    el('p', {
      class: 'note',
      text:
        "Aucun compte, aucun serveur, aucune mesure d'audience. Rien de ce que tu écris " +
        'ne quitte ce navigateur. L’application fonctionne sans connexion.',
    }),
  );
}

function carteSources(): HTMLElement {
  return el(
    'div',
    { class: 'carte' },
    el('h2', { class: 'bloc__titre', text: 'Sources et licences' }),
    el('p', {
      class: 'note',
      text:
        'Les leçons de grammaire sont écrites pour cette application. Les polices sont ' +
        'libres et embarquées : aucune requête réseau à l’exécution.',
    }),
    ...SOURCES.map((source) =>
      el(
        'div',
        { class: 'bloc__meta' },
        el('div', { class: 'bloc__titre', text: source.nom }),
        el('div', { class: 'bloc__description', text: source.role }),
        el('div', { class: 'note', text: source.licence }),
        el('a', {
          href: source.lien,
          target: '_blank',
          rel: 'noreferrer noopener',
          text: source.lien,
          class: 'lien',
        }),
      ),
    ),
  );
}
