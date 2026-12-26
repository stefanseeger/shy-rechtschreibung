/**
 * Curated 2nd-grade German spelling curriculum data (LRS-friendly)
 * and metadata for all 30 Shy Safari savanna animals.
 */

export const RARITY_TIERS = {
  common:    { id: 'common',    label: 'Häufig',       icon: '🌿', minStreak: 1 },
  uncommon:  { id: 'uncommon',  label: 'Ungewöhnlich', icon: '🌾', minStreak: 3 },
  rare:      { id: 'rare',      label: 'Selten',       icon: '✨', minStreak: 5 },
  legendary: { id: 'legendary', label: 'Sehr selten',  icon: '👑', minStreak: 8 }
};

export const SAVANNA_ANIMALS = [
  // Häufig (11) — ab 1. richtigem Wort
  {
    id: 'meerkat',
    name: 'Erdmännchen',
    article: 'Ein',
    defArticle: 'Das',
    rarity: 'common',
    rarityLabel: 'Häufig',
    minStreak: 1,
    habitat: 'burrowFront',
    entrance: 'pop',
    canWander: false,
    scale: 0.92,
    fact: 'Erdmännchen stehen auf den Hinterbeinen und halten Wache für ihre Familie.'
  },
  {
    id: 'gazelle',
    name: 'Gazelle',
    article: 'Eine',
    defArticle: 'Die',
    rarity: 'common',
    rarityLabel: 'Häufig',
    minStreak: 1,
    habitat: 'plainsMid',
    entrance: 'walk',
    canWander: true,
    scale: 0.94,
    fact: 'Gazellen können beim Laufen riesige, federnde Sprünge machen.'
  },
  {
    id: 'zebra',
    name: 'Zebra',
    article: 'Ein',
    defArticle: 'Das',
    rarity: 'common',
    rarityLabel: 'Häufig',
    minStreak: 1,
    habitat: 'plainsMid',
    entrance: 'walk',
    canWander: true,
    scale: 1.0,
    fact: 'Jedes Zebra hat ein ganz eigenes Streifenmuster – genau wie ein Fingerabdruck!'
  },
  {
    id: 'warthog',
    name: 'Warzenschwein',
    article: 'Ein',
    defArticle: 'Das',
    rarity: 'common',
    rarityLabel: 'Häufig',
    minStreak: 1,
    habitat: 'plainsFront',
    entrance: 'walk',
    canWander: true,
    scale: 0.9,
    fact: 'Wenn Warzenschweine rennen, stellen sie ihren dünnen Schwanz kerzengerade hoch.'
  },
  {
    id: 'ostrich',
    name: 'Strauß',
    article: 'Ein',
    defArticle: 'Der',
    rarity: 'common',
    rarityLabel: 'Häufig',
    minStreak: 1,
    habitat: 'plainsFar',
    entrance: 'walk',
    canWander: true,
    scale: 1.05,
    fact: 'Der Strauß ist der größte Vogel der Welt und kann schneller rennen als ein Auto in der Stadt.'
  },
  {
    id: 'flamingo',
    name: 'Flamingo',
    article: 'Ein',
    defArticle: 'Der',
    rarity: 'common',
    rarityLabel: 'Häufig',
    minStreak: 1,
    habitat: 'wateringHole',
    entrance: 'pop',
    canWander: false,
    scale: 0.94,
    fact: 'Flamingos balancieren oft ganz entspannt auf nur einem Bein im Wasser.'
  },
  {
    id: 'baboon',
    name: 'Pavian',
    article: 'Ein',
    defArticle: 'Der',
    rarity: 'common',
    rarityLabel: 'Häufig',
    minStreak: 1,
    habitat: 'plainsFront',
    entrance: 'walk',
    canWander: true,
    scale: 0.88,
    fact: 'Paviane leben in großen Gruppen und putzen sich gegenseitig das Fell.'
  },
  {
    id: 'impala',
    name: 'Impala',
    article: 'Eine',
    defArticle: 'Die',
    rarity: 'common',
    rarityLabel: 'Häufig',
    minStreak: 1,
    habitat: 'plainsMid',
    entrance: 'walk',
    canWander: true,
    scale: 0.96,
    fact: 'Impalas können bis zu drei Meter hoch und zehn Meter weit durch die Luft springen!'
  },
  {
    id: 'mongoose',
    name: 'Mungo',
    article: 'Ein',
    defArticle: 'Der',
    rarity: 'common',
    rarityLabel: 'Häufig',
    minStreak: 1,
    habitat: 'burrowFront',
    entrance: 'pop',
    canWander: true,
    scale: 0.84,
    fact: 'Mungos sind blitzschnell, sehr mutig und wohnen gern in alten Termitenhügeln.'
  },
  {
    id: 'guineafowl',
    name: 'Perlhuhn',
    article: 'Ein',
    defArticle: 'Das',
    rarity: 'common',
    rarityLabel: 'Häufig',
    minStreak: 1,
    habitat: 'plainsFront',
    entrance: 'walk',
    canWander: true,
    scale: 0.84,
    fact: 'Das Gefieder des Perlhuhns sieht aus, als wäre es mit hunderten kleinen weißen Perlen bestickt.'
  },
  {
    id: 'tortoise',
    name: 'Landschildkröte',
    article: 'Eine',
    defArticle: 'Die',
    rarity: 'common',
    rarityLabel: 'Häufig',
    minStreak: 1,
    habitat: 'plainsFront',
    entrance: 'walk',
    canWander: true,
    scale: 0.86,
    fact: 'Savannen-Landschildkröten tragen ihr gemustertes Haus immer dabei und werden über 80 Jahre alt!'
  },

  // Ungewöhnlich (9) — erst ab 3er-Serie!
  {
    id: 'wildebeest',
    name: 'Gnu',
    article: 'Ein',
    defArticle: 'Das',
    rarity: 'uncommon',
    rarityLabel: 'Ungewöhnlich',
    minStreak: 3,
    habitat: 'plainsFar',
    entrance: 'walk',
    canWander: true,
    scale: 1.02,
    fact: 'Gnus wandern jedes Jahr in riesigen Herden auf der Suche nach frischem Gras.'
  },
  {
    id: 'porcupine',
    name: 'Stachelschwein',
    article: 'Ein',
    defArticle: 'Das',
    rarity: 'uncommon',
    rarityLabel: 'Ungewöhnlich',
    minStreak: 3,
    habitat: 'burrowFront',
    entrance: 'walk',
    canWander: true,
    scale: 0.86,
    fact: 'Wenn ein Stachelschwein erschrickt, rasselt es laut mit seinen gestreiften Stacheln.'
  },
  {
    id: 'crocodile',
    name: 'Krokodil',
    article: 'Ein',
    defArticle: 'Das',
    rarity: 'uncommon',
    rarityLabel: 'Ungewöhnlich',
    minStreak: 3,
    habitat: 'wateringHole',
    entrance: 'pop',
    canWander: false,
    scale: 0.94,
    fact: 'Krokodile lassen sich gern stundenlang am Ufer von der Sonne aufwärmen.'
  },
  {
    id: 'hippo',
    name: 'Flusspferd',
    article: 'Ein',
    defArticle: 'Das',
    rarity: 'uncommon',
    rarityLabel: 'Ungewöhnlich',
    minStreak: 3,
    habitat: 'wateringHole',
    entrance: 'pop',
    canWander: false,
    scale: 0.96,
    fact: 'Flusspferde verbringen den heißen Tag am liebsten abgekühlt im Wasser.'
  },
  {
    id: 'giraffe',
    name: 'Giraffe',
    article: 'Eine',
    defArticle: 'Die',
    rarity: 'uncommon',
    rarityLabel: 'Ungewöhnlich',
    minStreak: 3,
    habitat: 'acaciaTree',
    entrance: 'walk',
    canWander: true,
    scale: 1.15,
    fact: 'Giraffen haben eine fast 50 Zentimeter lange Zunge, um Blätter von den Akazien zu zupfen.'
  },
  {
    id: 'hyena',
    name: 'Hyäne',
    article: 'Eine',
    defArticle: 'Die',
    rarity: 'uncommon',
    rarityLabel: 'Ungewöhnlich',
    minStreak: 3,
    habitat: 'plainsMid',
    entrance: 'walk',
    canWander: true,
    scale: 0.94,
    fact: 'Tüpfelhyänen rufen sich mit lustigen Lauten, die klingen, als würden sie kichern.'
  },
  {
    id: 'jackal',
    name: 'Schakal',
    article: 'Ein',
    defArticle: 'Der',
    rarity: 'uncommon',
    rarityLabel: 'Ungewöhnlich',
    minStreak: 3,
    habitat: 'plainsFar',
    entrance: 'walk',
    canWander: true,
    scale: 0.9,
    fact: 'Schakale sind schlaue Savannen-Spürnasen und bleiben oft ihr ganzes Leben lang als Paar zusammen.'
  },
  {
    id: 'pelican',
    name: 'Pelikan',
    article: 'Ein',
    defArticle: 'Der',
    rarity: 'uncommon',
    rarityLabel: 'Ungewöhnlich',
    minStreak: 3,
    habitat: 'wateringHole',
    entrance: 'pop',
    canWander: false,
    scale: 0.95,
    fact: 'In den großen gelben Schnabelbeutel eines Pelikans passen mehr als zehn Liter Wasser!'
  },
  {
    id: 'buffalo',
    name: 'Büffel',
    article: 'Ein',
    defArticle: 'Der',
    rarity: 'uncommon',
    rarityLabel: 'Ungewöhnlich',
    minStreak: 3,
    habitat: 'plainsFar',
    entrance: 'walk',
    canWander: true,
    scale: 1.06,
    fact: 'Kaffernbüffel halten in ihrer Herde immer fest zusammen und beschützen ihre Kälber gemeinsam.'
  },

  // Selten (6) — erst ab 5er-Serie!
  {
    id: 'rhino',
    name: 'Nashorn',
    article: 'Ein',
    defArticle: 'Das',
    rarity: 'rare',
    rarityLabel: 'Selten',
    minStreak: 5,
    habitat: 'plainsMid',
    entrance: 'walk',
    canWander: true,
    scale: 1.05,
    fact: 'Nashörner sehen nicht sehr gut, können aber ganz hervorragend riechen und hören.'
  },
  {
    id: 'cheetah',
    name: 'Gepard',
    article: 'Ein',
    defArticle: 'Der',
    rarity: 'rare',
    rarityLabel: 'Selten',
    minStreak: 5,
    habitat: 'plainsMid',
    entrance: 'walk',
    canWander: true,
    scale: 0.98,
    fact: 'Der Gepard ist das schnellste Landtier der Welt – und kann schnurren wie eine Hauskatze!'
  },
  {
    id: 'leopard',
    name: 'Leopard',
    article: 'Ein',
    defArticle: 'Der',
    rarity: 'rare',
    rarityLabel: 'Selten',
    minStreak: 5,
    habitat: 'acaciaTree',
    entrance: 'walk',
    canWander: true,
    scale: 1.0,
    fact: 'Leoparden sind echte Kletterkünstler und ruhen sich gern hoch oben auf Akazienästen aus.'
  },
  {
    id: 'serval',
    name: 'Serval',
    article: 'Ein',
    defArticle: 'Der',
    rarity: 'rare',
    rarityLabel: 'Selten',
    minStreak: 5,
    habitat: 'plainsMid',
    entrance: 'walk',
    canWander: true,
    scale: 0.94,
    fact: 'Der Serval hat riesige Ohren, mit denen er selbst das leiseste Rascheln im hohen Gras hört.'
  },
  {
    id: 'secretarybird',
    name: 'Sekretär',
    article: 'Ein',
    defArticle: 'Der',
    rarity: 'rare',
    rarityLabel: 'Selten',
    minStreak: 5,
    habitat: 'plainsFar',
    entrance: 'walk',
    canWander: true,
    scale: 1.02,
    fact: 'Der Sekretär trägt eine stolze Federkrone auf dem Kopf und marschiert kilometerweit durch die Savanne.'
  },
  {
    id: 'aardvark',
    name: 'Erdferkel',
    article: 'Ein',
    defArticle: 'Das',
    rarity: 'rare',
    rarityLabel: 'Selten',
    minStreak: 5,
    habitat: 'burrowFront',
    entrance: 'pop',
    canWander: false,
    scale: 0.95,
    fact: 'Erdferkel sind wahre Grab-Weltmeister und lieben es, mit ihrer langen Zunge Termiten zu naschen.'
  },

  // Sehr selten (4) — nur ab einer hohen 8er-Serie!
  {
    id: 'lion',
    name: 'Löwe',
    article: 'Ein',
    defArticle: 'Der',
    rarity: 'legendary',
    rarityLabel: 'Sehr selten',
    minStreak: 8,
    habitat: 'plainsFront',
    entrance: 'walk',
    canWander: true,
    scale: 1.08,
    fact: 'Das Brüllen eines Löwen kann man in der ruhigen Savanne bis zu acht Kilometer weit hören!'
  },
  {
    id: 'elephant',
    name: 'Elefant',
    article: 'Ein',
    defArticle: 'Der',
    rarity: 'legendary',
    rarityLabel: 'Sehr selten',
    minStreak: 8,
    habitat: 'plainsMid',
    entrance: 'walk',
    canWander: true,
    scale: 1.24,
    fact: 'Elefanten fächeln sich mit ihren großen Ohren kühle Luft zu und vergessen fast nie einen Freund.'
  },
  {
    id: 'pangolin',
    name: 'Schuppentier',
    article: 'Ein',
    defArticle: 'Das',
    rarity: 'legendary',
    rarityLabel: 'Sehr selten',
    minStreak: 8,
    habitat: 'plainsFront',
    entrance: 'walk',
    canWander: true,
    scale: 0.94,
    fact: 'Das scheue Schuppentier trägt einen goldenen Schuppenpanzer und rollt sich bei Gefahr zu einer Kugel ein!'
  },
  {
    id: 'blackpanther',
    name: 'Schwarzer Panther',
    article: 'Ein',
    defArticle: 'Der',
    rarity: 'legendary',
    rarityLabel: 'Sehr selten',
    minStreak: 8,
    habitat: 'acaciaTree',
    entrance: 'walk',
    canWander: true,
    scale: 1.04,
    fact: 'Der geheimnisvolle Schwarze Panther ist ein besonders seltener Leopard – im Sonnenlicht schimmern seine Flecken!'
  }
];

/**
 * Default 2. Klasse Grundwortschatz (with verified German articles & spelling,
 * including all 42 words from the uploaded "Silben und Könige" worksheets).
 */
export const DEFAULT_WORDS = [
  // ---- Neue Lernwörter (Silben und Könige) ----
  // Streifen 1
  { word: 'klettern', syllables: 'klet-tern', hint: 'Verb (kleingeschrieben) mit Doppel-t' },
  { word: 'der Koffer', syllables: 'der Kof-fer', hint: 'Doppel-f in der Mitte' },
  { word: 'die Mäuse', syllables: 'die Mäu-se', hint: 'Mit äu (kommt von die Maus)' },
  { word: 'schwimmen', syllables: 'schwim-men', hint: 'Verb (kleingeschrieben) mit Doppel-m' },
  { word: 'der Tiger', syllables: 'der Ti-ger', hint: 'Langes i ohne e (Merkwort!)' },
  { word: 'der Zucker', syllables: 'der Zu-cker', hint: 'Nach kurzem u kommt ck' },
  { word: 'die Blätter', syllables: 'die Blät-ter', hint: 'Mit ä (von das Blatt) und Doppel-t' },
  { word: 'die Blume', syllables: 'die Blu-me', hint: 'Ein Nomen – wird großgeschrieben' },
  { word: 'die Brille', syllables: 'die Bril-le', hint: 'Doppel-l in der Mitte' },

  // Streifen 2
  { word: 'der Riese', syllables: 'der Rie-se', hint: 'Langes i wird mit ie geschrieben' },
  { word: 'das Schiff', syllables: 'das Schiff', hint: 'Mit Sch am Anfang und Doppel-f am Ende' },
  { word: 'die Schnecke', syllables: 'die Schne-cke', hint: 'Sch am Anfang und ck nach kurzem e' },
  { word: 'die Sonne', syllables: 'die Son-ne', hint: 'Doppel-n in der Mitte' },
  { word: 'die Straße', syllables: 'die Stra-ße', hint: 'St am Anfang und ß nach langem a' },
  { word: 'die Tulpe', syllables: 'die Tul-pe', hint: 'Zwei deutliche Silben' },
  { word: 'das Wasser', syllables: 'das Was-ser', hint: 'Doppel-s nach kurzem a' },
  { word: 'die Bäume', syllables: 'die Bäu-me', hint: 'Mit äu (kommt von der Baum)' },
  { word: 'der Drachen', syllables: 'der Dra-chen', hint: 'Mit ch in der Mitte' },

  // Streifen 3
  { word: 'das Feld', syllables: 'das Feld', hint: 'Verlängern hilft: die Fel-der (mit d!)' },
  { word: 'der Herbst', syllables: 'der Herbst', hint: 'Mit b in der Mitte (Merkwort)' },
  { word: 'die Kastanie', syllables: 'die Kas-ta-ni-e', hint: 'Mit ie am Ende' },
  { word: 'das Mädchen', syllables: 'das Mäd-chen', hint: 'Mit ä und -chen (immer „das“!)' },
  { word: 'die Nuss', syllables: 'die Nuss', hint: 'Doppel-s nach kurzem u' },
  { word: 'pfeifen', syllables: 'pfei-fen', hint: 'Verb mit Pf am Anfang und ei' },
  { word: 'pflücken', syllables: 'pflü-cken', hint: 'Verb mit Pf, ü und ck' },
  { word: 'rennen', syllables: 'ren-nen', hint: 'Verb mit Doppel-n in der Mitte' },
  { word: 'spielen', syllables: 'spie-len', hint: 'Verb mit sp am Anfang und langem ie' },

  // Streifen 4
  { word: 'die Ferien', syllables: 'die Fe-ri-en', hint: 'Immer im Plural (die Ferien)' },
  { word: 'die Glocke', syllables: 'die Glo-cke', hint: 'Nach kurzem o kommt ck' },
  { word: 'der Hund', syllables: 'der Hund', hint: 'Verlängern hilft: die Hun-de (mit d!)' },
  { word: 'der Junge', syllables: 'der Jun-ge', hint: 'Mit ng in der Mitte' },
  { word: 'das Kind', syllables: 'das Kind', hint: 'Verlängern hilft: die Kin-der (mit d!)' },
  { word: 'die Leute', syllables: 'die Leu-te', hint: 'Mit eu in der ersten Silbe' },
  { word: 'die Pflanze', syllables: 'die Pflan-ze', hint: 'Beginnt mit großem Pf' },
  { word: 'die Pfütze', syllables: 'die Pfüt-ze', hint: 'Mit Pf, ü und tz' },
  { word: 'die Raupe', syllables: 'die Rau-pe', hint: 'Mit au in der ersten Silbe' },

  // Streifen 5
  { word: 'der Affe', syllables: 'der Af-fe', hint: 'Doppel-f nach kurzem a' },
  { word: 'der Bär', syllables: 'der Bär', hint: 'Mit Umlaut ä' },
  { word: 'brummen', syllables: 'brum-men', hint: 'Verb mit Doppel-m in der Mitte' },
  { word: 'fliegen', syllables: 'flie-gen', hint: 'Verb mit langem ie' },
  { word: 'fressen', syllables: 'fres-sen', hint: 'Verb mit Doppel-s in der Mitte' },
  { word: 'die Katze', syllables: 'die Kat-ze', hint: 'Nach kurzem a kommt tz' }
];

/**
 * Curated 2. Klasse theme packs parents can add with one click in Settings
 */
export const WORD_PRESETS = [
  {
    id: 'doubles',
    label: 'Doppelte Buchstaben',
    words: [
      { word: 'der Ball', syllables: 'der Ball', hint: 'Doppel-l am Ende' },
      { word: 'die Tasse', syllables: 'die Tas-se', hint: 'Doppel-s in der Mitte' },
      { word: 'der Teller', syllables: 'der Tel-ler', hint: 'Doppel-l in der Mitte' },
      { word: 'der Himmel', syllables: 'der Him-mel', hint: 'Doppel-m nach kurzem i' },
      { word: 'die Kanne', syllables: 'die Kan-ne', hint: 'Doppel-n in der Mitte' },
      { word: 'das Wetter', syllables: 'das Wet-ter', hint: 'Doppel-t nach kurzem e' },
      { word: 'schwimmen', syllables: 'schwim-men', hint: 'Verb mit Doppel-m in der Mitte' },
      { word: 'der Affe', syllables: 'der Af-fe', hint: 'Doppel-f nach kurzem a' }
    ]
  },
  {
    id: 'long-ie',
    label: 'Langes i (ie)',
    words: [
      { word: 'die Wiese', syllables: 'die Wie-se', hint: 'Langes i mit ie' },
      { word: 'das Tier', syllables: 'das Tier', hint: 'Langes i mit ie' },
      { word: 'die Liebe', syllables: 'die Lie-be', hint: 'Langes i mit ie' },
      { word: 'fliegen', syllables: 'flie-gen', hint: 'Verb mit langem ie' },
      { word: 'der Spiegel', syllables: 'der Spie-gel', hint: 'Sp am Anfang und ie' },
      { word: 'der Riese', syllables: 'der Rie-se', hint: 'Langes i mit ie' },
      { word: 'das Lied', syllables: 'das Lied', hint: 'Mit ie und d (Lie-der)' }
    ]
  },
  {
    id: 'ck-tz',
    label: 'ck & tz Wörter',
    words: [
      { word: 'die Jacke', syllables: 'die Ja-cke', hint: 'Nach kurzem a kommt ck' },
      { word: 'die Brücke', syllables: 'die Brü-cke', hint: 'Umlaut ü und ck' },
      { word: 'der Zucker', syllables: 'der Zu-cker', hint: 'Nach kurzem u kommt ck' },
      { word: 'die Mütze', syllables: 'die Müt-ze', hint: 'Umlaut ü und tz' },
      { word: 'der Platz', syllables: 'der Platz', hint: 'Nach kurzem a kommt tz' },
      { word: 'der Blitz', syllables: 'der Blitz', hint: 'Nach kurzem i kommt tz' },
      { word: 'die Glocke', syllables: 'die Glo-cke', hint: 'Nach kurzem o kommt ck' }
    ]
  },
  {
    id: 'sp-st',
    label: 'sp & st Wörter',
    words: [
      { word: 'die Spinne', syllables: 'die Spin-ne', hint: 'Sp am Anfang und Doppel-n' },
      { word: 'die Straße', syllables: 'die Stra-ße', hint: 'St am Anfang und ß' },
      { word: 'der Stein', syllables: 'der Stein', hint: 'St am Anfang und ei' },
      { word: 'der Sport', syllables: 'der Sport', hint: 'Sp am Anfang' },
      { word: 'der Storch', syllables: 'der Storch', hint: 'St am Anfang und ch am Ende' },
      { word: 'der Spaß', syllables: 'der Spaß', hint: 'Sp am Anfang und ß am Ende' }
    ]
  },
  {
    id: 'savanna',
    label: 'Savannen-Abenteuer',
    words: [
      { word: 'die Savanne', syllables: 'die Sa-van-ne', hint: 'Mit v und Doppel-n' },
      { word: 'das Nashorn', syllables: 'das Nas-horn', hint: 'Zusammengesetzt: Nase + Horn' },
      { word: 'der Gepard', syllables: 'der Ge-pard', hint: 'Am Ende ein d (Ge-par-den)' },
      { word: 'der Flamingo', syllables: 'der Fla-min-go', hint: 'Drei klare Silben' },
      { word: 'das Krokodil', syllables: 'das Kro-ko-dil', hint: 'Drei klare Silben' },
      { word: 'die Gazelle', syllables: 'die Ga-zel-le', hint: 'Doppel-l in der Mitte' },
      { word: 'der Strauß', syllables: 'der Strauß', hint: 'St am Anfang und ß am Ende' }
    ]
  }
];

/**
 * Default 2. Klasse practice sentences.
 * Words in [brackets] become the target blank in "Lückensätze" mode,
 * while the full clean sentence is used in "Ganze Sätze" mode!
 */
export const DEFAULT_SENTENCES = [
  'Zwei flinke Affen [klettern] auf die hohen Bäume.',
  'In den [Ferien] packen wir den großen Koffer.',
  'Die kleinen [Mäuse] fressen heimlich den süßen Zucker.',
  'In den Ferien [schwimmen] die Kinder im klaren Wasser.',
  'Der starke [Tiger] rennt schnell über das Feld.',
  'Das [Mädchen] pflückt eine rote Tulpe und eine Blume.',
  'Der [Junge] trägt heute eine neue Brille.',
  'Der große [Riese] trägt das schwere Schiff zum Wasser.',
  'Eine kleine [Schnecke] kriecht langsam über die nasse Straße.',
  'Die gelbe [Sonne] scheint warm auf die grüne Pflanze.',
  'Die bunten [Drachen] fliegen hoch in die Luft.',
  'Im [Herbst] fallen viele bunte Blätter von den Bäumen.',
  'Das [Kind] findet eine runde Kastanie und eine Nuss.',
  'Der fröhliche Junge und das Mädchen [pfeifen] ein Lied.',
  'Die Kinder [pflücken] im Garten eine gelbe Blume.',
  'Der Hund und die Katze [rennen] über das Feld.',
  'Die Kinder [spielen] nach dem Regen an der Pfütze.',
  'Die laute [Glocke] ruft alle Leute zusammen.',
  'Eine grüne [Raupe] frisst die zarten Blätter der Pflanze.',
  'Der braune [Bär] sucht eine süße Nuss im Gras.',
  'Zwei große Bären [brummen] laut unter den Bäumen.',
  'Der Affe und die Mäuse [fressen] gern eine Nuss.',
  'Die bunten Drachen [fliegen] im Herbst über das Feld.',
  'Ein frecher [Affe] springt über die große Pfütze.',
  'Das große Schiff schwimmt ruhig auf dem [Wasser].'
];

export const DEFAULT_DICTATION = {
  title: 'Herbst am Feld',
  text: [
    'Im Herbst scheint die Sonne auf das weite Feld.',
    'Viele bunte Blätter fallen von den großen Bäumen.',
    'Ein Mädchen und ein Junge lassen ihren Drachen hoch fliegen.',
    'Auf dem Weg finden sie eine Kastanie und eine Nuss.',
    'Die Kinder spielen lange und pfeifen ein lustiges Lied.'
  ].join('\n')
};

export const DICTATION_PRESETS = [
  {
    id: 'herbst-am-feld',
    label: 'Herbst am Feld',
    title: 'Herbst am Feld',
    text: DEFAULT_DICTATION.text
  },
  {
    id: 'tiere-im-park',
    label: 'Tiere im Park',
    title: 'Tiere im Park',
    text: [
      'Zwei flinke Affen klettern hoch in die Bäume.',
      'Unten brummt ein großer Bär und frisst eine Nuss.',
      'Der starke Tiger rennt leise durch das hohe Gras.',
      'Kleine Mäuse suchen schnell süßen Zucker am Weg.',
      'Die schlaue Katze schaut still zu und spielt mit einem Blatt.'
    ].join('\n')
  },
  {
    id: 'ferien-am-wasser',
    label: 'Ferien am Wasser',
    title: 'Ferien am Wasser',
    text: [
      'Endlich sind Ferien und alle packen ihren Koffer.',
      'Der Junge setzt seine neue Brille auf.',
      'Am klaren Wasser schwimmen viele Kinder ganz weit.',
      'Ein großes Schiff treibt ruhig unter der warmen Sonne.',
      'Die Leute winken dem Kind und alle spielen am Ufer.'
    ].join('\n')
  },
  {
    id: 'nach-dem-regen',
    label: 'Nach dem Regen',
    title: 'Nach dem Regen',
    text: [
      'Nach dem Regen steht eine große Pfütze auf der Straße.',
      'Der Hund und die Katze rennen schnell daran vorbei.',
      'Eine kleine Schnecke kriecht langsam zu einer grünen Pflanze.',
      'Auf dem Blatt sitzt eine Raupe und frisst die zarten Blätter.',
      'Das Mädchen pflückt eine rote Tulpe und eine bunte Blume.'
    ].join('\n')
  },
  {
    id: 'der-nette-riese',
    label: 'Der nette Riese',
    title: 'Der nette Riese',
    text: [
      'Im Dorf läutet die laute Glocke für alle Leute.',
      'Ein netter Riese geht langsam über die breite Straße.',
      'Sein kleiner Hund rennt vor ihm her und bellt laut.',
      'Die Kinder klettern auf die Bäume und lassen Drachen fliegen.',
      'Der Riese brummt lustig, pfeift ein Lied und spielt mit.'
    ].join('\n')
  }
];

export const DEFAULT_OPTIONS = {
  theme: 'savanna',       // 'savanna' | 'arctic' | 'rainforest' | 'forest' | 'desert' | 'ocean' | 'underwater' | 'aquarium'
  scareMode: 'threshold', // 'threshold' | 'pause' (legacy 'classic'/'gentle' auto-mapped)
  mistakesBeforeFlee: 3,  // Number of mistakes before an animal disappears (1 - 10)
  caseMode: 'strict',     // 'strict' | 'lenient'
  enterToSubmit: false,   // Whether pressing Enter in the text field submits/checks the answer
  syllableColors: true,
  autoSpeak: true,
  speechRate: 0.86,
  dictationRate: 0.74,    // Adjustable speed specifically for Diktat (0.50 - 1.10)
  dictationPauseSec: 6,   // Pause between sentences in auto-read Diktat (seconds)
  voiceName: '',          // '' = automatic best German voice, or exact SpeechSynthesisVoice.voiceURI/name
  soundEnabled: true,
  // Individual Gamification toggles
  answersPerAnimal: 4,    // How many correct answers until a new animal arrives (1 - 20)
  enableMiniGames: true,  // Play a short animal mini-game (fishing, photo, feeding) on arrival
  enableWordStreak: true,
  enableRarityGating: true,
  enablePoints: true,
  enableRanks: true,
  enableDailyStreak: true,
  dailyGoalWords: 10,     // Minimum correct words per day for daily streak
  dailyGoalSentences: 5,  // OR minimum correct sentences per day for daily streak
  enableScoreboard: true,
  enableTierbuch: true
};
