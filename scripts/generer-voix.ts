/**
 * Genere le pack de voix : un fichier audio par texte arabe du programme.
 *
 * Pourquoi un pack plutot que la synthese du telephone : voir l'en-tete de
 * src/domain/clips-audio.ts. En resume, un Samsung exposait quatre-vingt-sept
 * voix et pas une en arabe, et aucun reglage n'y a rien change.
 *
 * Les clips atterrissent dans public/audio/, et non dans dist/ : Vite sert
 * public/ en developpement et le recopie a la construction, si bien que le
 * meme dossier marche dans les deux cas, et que generer-sw.ts les precache
 * sans avoir a les connaitre.
 *
 * Le script est **idempotent** : un clip deja present n'est pas regenere.
 * C'est ce qui rend la construction rapide quand on n'ajoute qu'une lecon, et
 * ce qui permet de mettre public/audio/ en cache dans la CI.
 *
 * Usage :
 *   tsx scripts/generer-voix.ts --liste            dit ce qui serait fait
 *   tsx scripts/generer-voix.ts --modele <chemin>  genere les clips manquants
 *
 * Il faut « piper » et « ffmpeg » sur le PATH pour generer. En leur absence,
 * le script le dit et s'arrete : mieux vaut une construction qui echoue
 * qu'une application livree avec des boutons muets.
 */

import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readdir, rm, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { clipsDesLecons, DOSSIER_CLIPS, EXTENSION_CLIP, type Clip } from '../src/domain/clips-audio';

const RACINE = fileURLToPath(new URL('..', import.meta.url));
const SORTIE = join(RACINE, 'public', DOSSIER_CLIPS);

/**
 * Debit de l'encodage AAC.
 *
 * 48 kbit/s en mono : a l'oreille c'est transparent pour de la parole, et ca
 * place les quatre-vingt-dix clips sous le mega-octet, soit le poids des
 * polices deja livrees.
 */
const DEBIT = '48k';

interface Options {
  liste: boolean;
  modele: string | null;
  /** Regenere meme les clips deja presents. */
  force: boolean;
  /** N'affiche qu'une empreinte du pack attendu, pour la cle de cache. */
  empreinte: boolean;
}

function lireOptions(argv: string[]): Options {
  const options: Options = { liste: false, modele: null, force: false, empreinte: false };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--liste') options.liste = true;
    else if (arg === '--empreinte') options.empreinte = true;
    else if (arg === '--force') options.force = true;
    else if (arg === '--modele') {
      const valeur = argv[i + 1];
      if (valeur === undefined) {
        throw new Error('--modele attend un chemin vers le fichier .onnx');
      }
      options.modele = valeur;
      i += 1;
    } else if (arg !== undefined) {
      throw new Error(`Option inconnue : ${arg}`);
    }
  }

  return options;
}

/** Lance une commande et rend sa sortie d'erreur en cas d'echec. */
function executer(commande: string, args: string[], entree?: string): Promise<void> {
  return new Promise((resoudre, rejeter) => {
    const processus = spawn(commande, args, { stdio: ['pipe', 'ignore', 'pipe'] });
    let erreur = '';

    processus.stderr.on('data', (bloc: Buffer) => {
      erreur += bloc.toString('utf8');
    });

    processus.on('error', (cause) => {
      rejeter(new Error(`${commande} introuvable sur le PATH (${cause.message})`));
    });

    processus.on('close', (code) => {
      if (code === 0) resoudre();
      else rejeter(new Error(`${commande} a echoue (code ${code}) :\n${erreur.slice(-2000)}`));
    });

    if (entree !== undefined) {
      // Le texte arabe passe par stdin en UTF-8. En argument, Windows le
      // transcoderait dans la page de code de la console et le synthetiseur
      // recevrait des points d'interrogation.
      processus.stdin.end(Buffer.from(entree, 'utf8'));
    } else {
      processus.stdin.end();
    }
  });
}

/** Vrai si le fichier existe. */
async function existe(chemin: string): Promise<boolean> {
  try {
    await stat(chemin);
    return true;
  } catch {
    return false;
  }
}

async function genererUn(clip: Clip, modele: string): Promise<void> {
  const brut = join(SORTIE, `${clip.nom}.wav`);
  const final = join(SORTIE, `${clip.nom}.${EXTENSION_CLIP}`);

  await executer('piper', ['--model', modele, '--output_file', brut], clip.texte);

  // -y pour reprendre apres une construction interrompue, -ac 1 parce que la
  // synthese est mono et qu'un faux stereo doublerait le poids pour rien.
  await executer('ffmpeg', [
    '-hide_banner',
    '-loglevel', 'error',
    '-y',
    '-i', brut,
    '-ac', '1',
    '-c:a', 'aac',
    '-b:a', DEBIT,
    final,
  ]);

  await rm(brut, { force: true });
}

/** Clips presents dans public/audio/ mais qui ne correspondent plus a rien. */
async function orphelins(attendus: Set<string>): Promise<string[]> {
  if (!(await existe(SORTIE))) return [];
  const entrees = await readdir(SORTIE);
  return entrees.filter((f) => {
    if (!f.endsWith(`.${EXTENSION_CLIP}`)) return false;
    return !attendus.has(f.slice(0, -`.${EXTENSION_CLIP}`.length));
  });
}

async function main(): Promise<number> {
  const options = lireOptions(process.argv.slice(2));
  const clips = clipsDesLecons();
  const attendus = new Set(clips.map((c) => c.nom));

  // Empreinte du pack attendu, pour servir de cle de cache dans la CI.
  //
  // Elle ne porte que sur les textes arabes. Une cle calculee sur les
  // fichiers de lecons, comme au depart, faisait tout regenerer des qu'on
  // retouchait une explication en francais — or reecrire la prose est
  // exactement le genre de modification qu'on fait souvent, et qui ne change
  // pas un seul son.
  if (options.empreinte) {
    console.log(
      createHash('sha256')
        .update(clips.map((c) => `${c.nom}\t${c.texte}`).join('\n'))
        .digest('hex')
        .slice(0, 16),
    );
    return 0;
  }

  await mkdir(SORTIE, { recursive: true });

  const absents: Clip[] = [];
  for (const clip of clips) {
    const chemin = join(SORTIE, `${clip.nom}.${EXTENSION_CLIP}`);
    if (options.force || !(await existe(chemin))) absents.push(clip);
  }

  const aSupprimer = await orphelins(attendus);

  if (options.liste) {
    console.log(`${clips.length} clips au programme, ${absents.length} a generer.`);
    for (const clip of absents.slice(0, 10)) console.log(`  ${clip.nom}  ${clip.texte}`);
    if (absents.length > 10) console.log(`  … et ${absents.length - 10} autres`);
    if (aSupprimer.length > 0) console.log(`${aSupprimer.length} clips devenus inutiles.`);
    return 0;
  }

  // Les clips devenus inutiles partent : sans cela, un texte corrige
  // laisserait son ancienne prononciation dans le precache, et le poids du
  // pack grossirait a chaque retouche.
  for (const fichier of aSupprimer) await rm(join(SORTIE, fichier), { force: true });

  if (absents.length > 0) {
    if (options.modele === null) {
      console.error(
        `${absents.length} clips manquent et --modele n'a pas ete donne. ` +
          'Indique le chemin du fichier .onnx de la voix.',
      );
      return 1;
    }

    if (!(await existe(options.modele))) {
      console.error(`Modele introuvable : ${options.modele}`);
      return 1;
    }

    for (const [index, clip] of absents.entries()) {
      try {
        await genererUn(clip, options.modele);
      } catch (cause) {
        console.error(
          `Echec sur « ${clip.texte} » (leçon ${clip.lecon}) :\n` +
            (cause instanceof Error ? cause.message : String(cause)),
        );
        return 1;
      }
      if ((index + 1) % 10 === 0 || index + 1 === absents.length) {
        console.log(`  ${index + 1}/${absents.length}`);
      }
    }
  }

  // Pas de manifeste ecrit a cote : l'application calcule la liste attendue
  // depuis les lecons, par le meme module que ce script. Un fichier en plus
  // serait une seconde verite a garder d'accord avec la premiere, et il
  // finirait precache sans que rien ne le lise.

  const octets = (
    await Promise.all(
      clips.map(async (c) => (await stat(join(SORTIE, `${c.nom}.${EXTENSION_CLIP}`))).size),
    )
  ).reduce((total, taille) => total + taille, 0);

  console.log(
    `pack de voix : ${clips.length} clips, ${(octets / 1024).toFixed(0)} Ko` +
      (absents.length > 0 ? ` (${absents.length} generes)` : ' (rien a generer)') +
      (aSupprimer.length > 0 ? `, ${aSupprimer.length} supprimes` : ''),
  );

  return 0;
}

process.exit(await main());
