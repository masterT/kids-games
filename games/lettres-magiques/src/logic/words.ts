import { isBlocked } from '@kids/lexicon-fr';

/** Placeholder French word list. To be replaced by a generated list in data/ (see GAME.md). */
export const WORDS: readonly string[] = [
  'ABAQUE', 'ABEILLE', 'ADN', 'AIGLE', 'AILE', 'AIMANT', 'ALAMBIC', 'AMBULANCE', 'AMI', 'ANANAS', 'ANCRE',
  'ÂNE', 'ANGE', 'ARACHIDES', 'ARAIGNÉE', 'ARBRE', 'ARTISTE', 'ASCENSEUR', 'ASTRONAUTE', 'AUTO', 'AVION',
  'AVOCAT', 'BACON', 'BAGAGE', 'BAGEL', 'BAGUETTE', 'BAGUETTES', 'BAIGNOIRE', 'BAL', 'BALAI', 'BALEINE',
  'BALLE', 'BALLON', 'BANANE', 'BANQUE', 'BARBIE', 'BAS', 'BATEAU', 'BÉBÉ', 'BEIGNE', 'BIBERON', 'BILLET',
  'BISCUIT', 'BISOU', 'BLANC', 'BLEU', 'BLEUET', 'BLEUETS', 'BLOC', 'BOCAL', 'BOIS', 'BOL', 'BONHOMME',
  'BOUCHE', 'BOUCLIER', 'BOUGIE', 'BOUQUET', 'BOURGEON', 'BOUSSOLE', 'BREBIS', 'BRETZEL', 'BRIQUE', 'BRUME',
  'BRUN', 'BULLES', 'BURRITO', 'BUS', 'CACA', 'CACTUS', 'CADEAU', 'CALAMAR', 'CALENDRIER', 'CAMÉRA',
  'CAMÉSCOPE', 'CAMION', 'CAMPING', 'CANARD', 'CANOË', 'CAROTTE', 'CARREAU', 'CASTOR', 'CERISE', 'CERISES',
  'CERVEAU', 'CHAÎNONS', 'CHAISE', 'CHAMPIGNON', 'CHANTEUR', 'CHAPITEAU', 'CHAT', 'CHÂTAIGNE', 'CHÂTEAU',
  'CHEF', 'CHEVAL', 'CHIEN', 'CHOUETTE', 'CISEAUX', 'CITRON', 'CITROUILLE', 'CLAP', 'CLASSEUR', 'CLAVIER',
  'CLÉ', 'CLOCHE', 'COCHON', 'COEUR', 'COLIS', 'COLOMBE', 'COMÈTE', 'CONCOMBRE', 'COQ', 'COQUERELLE', 'CORAIL',
  'CORBEILLE', 'COURONNE', 'COURRIEL', 'CRABE', 'CRAVATE', 'CRAYON', 'CRÊPES', 'CRIQUET', 'CROCHET',
  'CROCODILE', 'CROISSANT', 'CROSSE', 'CUILLÈRE', 'CUISINE', 'CUISINIER', 'CUISINIÈRE', 'DANGO', 'DANSEUR',
  'DANSEUSE', 'DÉ', 'DÉBOUCHOIR', 'DÉMÊLOIR', 'DENT', 'DÉSERT', 'DÉTECTIVE', 'DINDE', 'DINOSAURE', 'DISQUETTE',
  'DODO', 'DOSSIER', 'DOUCHE', 'DRAGON', 'DUMPLING', 'ÉBOULEMENT', 'ÉCOLE', 'ELFE', 'ENGRENAGE', 'ENSEIGNANT',
  'ÉPICERIE', 'ÉPINGLE', 'ÉPONGE', 'ÉQUERRE', 'ÉRABLE', 'ESCARGOT', 'ÉTÉ', 'ÉTIQUETTE', 'ÉTOILE', 'ÉTUDIANT',
  'ÉTUDIANTE', 'ÉVENTAIL', 'EXTINCTEUR', 'FALAFELS', 'FAMILLE', 'FÉE', 'FENÊTRE', 'FERMIER', 'FERMIÈRE',
  'FEUILLE', 'FÈVES', 'FICHE', 'FIL', 'FILET', 'FILLE', 'FLEUR', 'FLÛTE', 'FONTAINE', 'FOULARD', 'FRAISE',
  'FROMAGE', 'FUSÉE', 'GANTS', 'GARÇON', 'GARDE', 'GÂTEAU', 'GAUFRE', 'GÉNIE', 'GIRAFE', 'GLACE', 'GLAÇON',
  'GLISSADE', 'GOLFEUR', 'GOLFEUSE', 'GOUGOUNE', 'GRENOUILLE', 'GRIS', 'GUITARE', 'GYROPHARE', 'HARPE',
  'HÉRISSON', 'HIBISCUS', 'HIBOU', 'HOCKEY', 'HOMARD', 'HÔTEL', 'HUÎTRE', 'IMPRIMANTE', 'JACINTHE', 'JAMBE',
  'JAUNE', 'JEAN', 'JOKER', 'JONGLEUR', 'JONGLEUSE', 'JOUET', 'JOURNAL', 'JUS', 'KIMONO', 'KIWI', 'KOALA',
  'KOINOBORI', 'LAIT', 'LAMA', 'LANGUE', 'LAPIN', 'LEGO', 'LÉZARD', 'LICORNE', 'LIME', 'LION', 'LIT', 'LIVRE',
  'LIVRES', 'LOTUS', 'LOUP', 'LUGE', 'LUNE', 'LUTIN', 'MAIN', 'MAISON', 'MAISONS', 'MAMAN', 'MANGUE',
  'MANTEAU', 'MARACAS', 'MARTEAU', 'MATÉ', 'MAUVE', 'MÉCANICIEN', 'MÉDUSE', 'MELON', 'MÉMO', 'MER', 'MÉTRO',
  'MICRO', 'MICROBE', 'MINIBUS', 'MINUTERIE', 'MITAINE', 'MONORAIL', 'MONTAGNE', 'MONTRE', 'MOTO', 'MOUSTIQUE',
  'MOUTON', 'MUSIQUE', 'NAGEUR', 'NAGEUSE', 'NEIGE', 'NEZ', 'NID', 'NINJA', 'NOËL', 'NOEUD', 'NOIR', 'NUAGE',
  'ODEN', 'OEIL', 'OEUF', 'OIE', 'ONGLETS', 'ORANGE', 'OREILLE', 'ORIGNAL', 'OS', 'OURS', 'PAGE', 'PAIN',
  'PALMIER', 'PANDA', 'PANIER', 'PAON', 'PAPA', 'PAPILLON', 'PAQUEBOT', 'PARCHEMIN', 'PARTITION', 'PATATE',
  'PATIN', 'PEINTURE', 'PELLE', 'PELLICULE', 'PERROQUET', 'PHÉNIX', 'PHOQUE', 'PIANO', 'PIC', 'PIE', 'PIED',
  'PILOTE', 'PINCEAU', 'PINGOUIN', 'PION', 'PIQUE', 'PIRATE', 'PIZZA', 'PLANCHISTE', 'PLUIE', 'POCHETTE',
  'POIRE', 'POISSON', 'POLICIER', 'POLICIÈRE', 'POMME', 'POMPIER', 'POPCORN', 'PORTE', 'POULE', 'POUPÉE',
  'PRINCE', 'PROF', 'RADIO', 'RAISIN', 'RAT', 'REÇU', 'RÈGLE', 'RENARD', 'RENNE', 'REQUIN', 'RÉVEIL', 'RIZ',
  'ROBE', 'ROBOT', 'ROCHE', 'ROI', 'ROSE', 'ROSETTE', 'ROUE', 'ROUGE', 'RUBAN', 'SABLIER', 'SAC', 'SANDWICH',
  'SAPIN', 'SATELLITE', 'SAUROPODE', 'SAXOPHONE', 'SCARABÉE', 'SEL', 'SHORT', 'SIÈGE', 'SINGE', 'SIRÈNE',
  'SKIS', 'SOL', 'SOLEIL', 'SOUPE', 'SOURIRE', 'SOURIS', 'SPAGHETTI', 'STADE', 'STYLO', 'SUÇON', 'SUPERHÉROS',
  'SURFEUR', 'SURFEUSE', 'SUSHI', 'TACO', 'TAMAL', 'TAMBOUR', 'TANGERINE', 'TARTE', 'TAXI', 'TÉLÉCABINE',
  'TÉLÉPHONE', 'TÉLESCOPE', 'TENTE', 'THÉIÈRE', 'TIGRE', 'TOI', 'TOMATE', 'TORTUE', 'TOURNESOL', 'TOURNEVIS',
  'TOUTOU', 'TRACTEUR', 'TRAIN', 'TRAÎNEAU', 'TRAVAUX', 'TRAVERSIER', 'TRÈFLE', 'TROLL', 'TROMBONE',
  'TROMPETTE', 'TROPHÉE', 'TROU', 'TULIPE', 'USINE', 'VACHE', 'VÉLO', 'VER', 'VERT', 'VIOLET', 'VIOLON',
  'YEUX', 'YOYO', 'ZÈBRE', 'ZOO',
  // Body and toilet words: allowed, treated like any other word (docs/child-safety.md).
  'FESSES', 'NOMBRIL', 'PÉNIS', 'PET', 'PIPI', 'PROUT', 'SEINS', 'VULVE',
];

export function isWord(letters: readonly string[], words: readonly string[] = WORDS): boolean {
  const word = letters.join('');
  return letters.length > 1 && !isBlocked(word) && words.includes(word);
}

/** Letters that extend a real word starting with these letters. */
export function continuations(letters: readonly string[], words: readonly string[] = WORDS): string[] {
  const prefix = letters.join('');
  const next = words
    .filter((w) => w.length > prefix.length && w.startsWith(prefix) && !isBlocked(w))
    .map((w) => w.charAt(prefix.length));
  return [...new Set(next)];
}
