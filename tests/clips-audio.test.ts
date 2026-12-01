import { describe, expect, it } from 'vitest';

import { LECONS } from '../src/data/lecons';
import {
  AVERTISSEMENT_FINALE,
  cheminClip,
  clipsDesLecons,
  contientArabe,
  empreinte,
  EXTENSION_CLIP,
  finaleMalPrononcee,
  nomClip,
  normaliserPourClip,
} from '../src/domain/clips-audio';
import { MARQUE_TROU } from '../src/domain/exercices';

describe('empreinte', () => {
  it('est stable d’un appel a l’autre', () => {
    expect(empreinte('الطَّالِبُ كَبِيرٌ')).toBe(empreinte('الطَّالِبُ كَبِيرٌ'));
  });

  it('rend seize chiffres hexadecimaux', () => {
    expect(empreinte('الْبَيْتُ')).toMatch(/^[0-9a-f]{16}$/u);
  });

  it('distingue deux textes proches', () => {
    // Le contraste au coeur de la lecon 1 : un seul article les separe, et
    // les confondre donnerait le mauvais clip sur la mauvaise phrase.
    expect(empreinte('الطَّالِبُ كَبِيرٌ')).not.toBe(empreinte('الطَّالِبُ الْكَبِيرُ'));
  });

  it('distingue deux textes qui ne differaient que par une voyelle', () => {
    expect(empreinte('كَتَبَ')).not.toBe(empreinte('كُتِبَ'));
  });

  it('ne depend pas de l’ordre de frappe des diacritiques', () => {
    // NFC remet shadda et kasra dans l'ordre canonique : les deux saisies
    // doivent donner le meme fichier, sinon on genererait deux fois le meme
    // son sous deux noms.
    const shaddaPuisKasra = 'بِّ';
    const kasraPuisShadda = 'بِّ';
    expect(empreinte(shaddaPuisKasra)).toBe(empreinte(kasraPuisShadda));
  });
});

describe('normaliserPourClip', () => {
  it('uniformise les espaces et taille les bords', () => {
    expect(normaliserPourClip('  الْبَيْتُ   جَمِيلٌ ')).toBe('الْبَيْتُ جَمِيلٌ');
  });

  it('conserve les voyelles', () => {
    // Les retirer ferait deviner la prononciation au synthetiseur, ce qui
    // est precisement ce qu'on veut eviter.
    const vocalise = 'كَتَبَ';
    expect(normaliserPourClip(vocalise)).toBe(vocalise);
  });

  it('donne le meme nom a deux espacements du meme texte', () => {
    expect(nomClip('الْبَيْتُ  جَمِيلٌ')).toBe(nomClip('الْبَيْتُ جَمِيلٌ'));
  });
});

describe('contientArabe', () => {
  it('reconnait l’arabe', () => {
    expect(contientArabe('كَبِيرٌ')).toBe(true);
  });

  it('ecarte le francais et la translitteration', () => {
    expect(contientArabe('aṭ-ṭālibu kabīrun')).toBe(false);
    expect(contientArabe("L'étudiant est grand.")).toBe(false);
  });
});

describe('cheminClip', () => {
  it('range les clips dans le dossier audio', () => {
    expect(cheminClip('كَبِيرٌ')).toBe(`audio/${nomClip('كَبِيرٌ')}.${EXTENSION_CLIP}`);
  });

  it('ne produit que des caracteres sans danger dans une URL', () => {
    for (const clip of clipsDesLecons()) {
      expect(clip.nom).toMatch(/^[0-9a-f]{16}$/u);
    }
  });
});

describe('clipsDesLecons', () => {
  const clips = clipsDesLecons();

  it('couvre le programme', () => {
    expect(clips.length).toBeGreaterThan(50);
  });

  it('ne contient aucun doublon', () => {
    expect(new Set(clips.map((c) => c.nom)).size).toBe(clips.length);
  });

  it('n’a aucune collision de nom entre textes differents', () => {
    // C'est le test qui protege vraiment : deux textes differents sous le
    // meme nom donneraient un clip qui prononce autre chose que l'affiche,
    // et rien ne le signalerait.
    const parNom = new Map<string, string>();
    for (const clip of clips) {
      const connu = parNom.get(clip.nom);
      expect(connu ?? clip.texte).toBe(clip.texte);
      parNom.set(clip.nom, clip.texte);
    }
  });

  it('ne retient que des textes arabes', () => {
    for (const clip of clips) expect(contientArabe(clip.texte)).toBe(true);
  });

  it('ecarte les enonces a trou', () => {
    for (const clip of clips) expect(clip.texte).not.toContain(MARQUE_TROU);
  });

  it('ne garde aucun texte vide ou en blancs', () => {
    for (const clip of clips) expect(clip.texte.trim()).not.toBe('');
  });

  it('prend les phrases du bloc de lecture a voix haute', () => {
    const noms = new Set(clips.map((c) => c.nom));
    for (const lecon of LECONS) {
      for (const exemple of lecon.aVoixHaute) {
        expect(noms.has(nomClip(exemple.ar))).toBe(true);
      }
    }
  });

  it('prend la reponse de reference de chaque exercice de saisie', () => {
    const noms = new Set(clips.map((c) => c.nom));
    for (const lecon of LECONS) {
      for (const exercice of lecon.exercices) {
        if (exercice.type !== 'saisie' && exercice.type !== 'trou') continue;
        const reference = exercice.reponses[0];
        if (reference === undefined || !contientArabe(reference)) continue;
        expect(noms.has(nomClip(reference))).toBe(true);
      }
    }
  });

  it('rattache chaque clip a une lecon existante', () => {
    const ids = new Set(LECONS.map((l) => l.id));
    for (const clip of clips) expect(ids.has(clip.lecon)).toBe(true);
  });

  it('rend le meme resultat a chaque appel', () => {
    expect(clipsDesLecons().map((c) => c.nom)).toEqual(clips.map((c) => c.nom));
  });

  it('ne lit que les lecons qu’on lui donne', () => {
    const premiere = LECONS[0];
    expect(premiere).toBeDefined();
    if (!premiere) return;
    const seule = clipsDesLecons([premiere]);
    expect(seule.length).toBeGreaterThan(0);
    expect(seule.length).toBeLessThan(clips.length);
    for (const clip of seule) expect(clip.lecon).toBe(premiere.id);
  });
});

describe('finaleMalPrononcee', () => {
  it('reconnait le nominatif indefini, que la voix rend mal', () => {
    expect(finaleMalPrononcee('كَبِيرٌ')).toBe(true);
    expect(finaleMalPrononcee('الْمَدْرَسَةُ كَبِيرَةٌ')).toBe(true);
  });

  it('laisse tranquilles les finales que la voix rend juste', () => {
    // Mesurees au spectre : le tanwin kasra et la damma simple sortent bien.
    expect(finaleMalPrononcee('مِنْ كِتَابٍ')).toBe(false);
    expect(finaleMalPrononcee('فِي الْبَيْتِ')).toBe(false);
    expect(finaleMalPrononcee('الْبِنْتُ الصَّغِيرَةُ')).toBe(false);
  });

  it('ne se laisse pas tromper par un espace final', () => {
    expect(finaleMalPrononcee('كَبِيرٌ  ')).toBe(true);
  });

  it('ne concerne qu’une part du pack, pas la totalite', () => {
    // Si c'etait tout le pack, avertir phrase par phrase n'aurait pas de sens
    // et il faudrait le dire une fois pour toutes.
    const clips = clipsDesLecons();
    const concernes = clips.filter((c) => finaleMalPrononcee(c.texte)).length;
    expect(concernes).toBeGreaterThan(0);
    expect(concernes).toBeLessThan(clips.length / 2);
  });
});

describe('AVERTISSEMENT_FINALE', () => {
  it('dit a quoi se fier, pas seulement ce qui ne marche pas', () => {
    expect(AVERTISSEMENT_FINALE).toContain('translittération');
  });
});

describe('propositions des exercices a choix', () => {
  it('enregistre toutes les propositions, pas seulement la bonne', () => {
    // Defaut constate : seule la bonne reponse avait un clip. Les autres
    // cases restaient muettes, et surtout la case qui parlait **etait** la
    // reponse — la marelle se resolvait sans lire une lettre d'arabe.
    const noms = new Set(clipsDesLecons().map((c) => c.nom));
    for (const lecon of LECONS) {
      for (const exercice of lecon.exercices) {
        if (exercice.type !== 'qcm') continue;
        for (const option of exercice.options) {
          if (!contientArabe(option)) continue;
          expect(noms.has(nomClip(option))).toBe(true);
        }
      }
    }
  });

  it('ne laisse aucun exercice a choix ou seule la bonne parle', () => {
    const noms = new Set(clipsDesLecons().map((c) => c.nom));
    for (const lecon of LECONS) {
      for (const exercice of lecon.exercices) {
        if (exercice.type !== 'qcm') continue;
        const arabes = exercice.options.filter(contientArabe);
        if (arabes.length < 2) continue;
        const parlantes = arabes.filter((o) => noms.has(nomClip(o))).length;
        expect(parlantes).toBe(arabes.length);
      }
    }
  });
});
