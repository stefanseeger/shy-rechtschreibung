/**
 * Curated 2nd-grade German spelling curriculum data (LRS-friendly)
 * and metadata for all 17 Shy Safari savanna animals.
 */

export const RARITY_TIERS = {
  common:    { id: 'common',    label: 'Häufig',       icon: '🌿', minStreak: 1 },
  uncommon:  { id: 'uncommon',  label: 'Ungewöhnlich', icon: '🌾', minStreak: 3 },
  rare:      { id: 'rare',      label: 'Selten',       icon: '✨', minStreak: 5 },
  legendary: { id: 'legendary', label: 'Sehr selten',  icon: '👑', minStreak: 8 }
};

export const SAVANNA_ANIMALS = [
  // Häufig (7) — ab 1. richtigem Wort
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

  // Ungewöhnlich (5) — erst ab 3er-Serie!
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

  // Selten (3) — erst ab 5er-Serie!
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

  // Sehr selten (2) — nur ab einer hohen 8er-Serie!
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
  }
];

/**
 * Default 2. Klasse Grundwortschatz (carefully selected for 8-year-olds with LRS)
 */
export const DEFAULT_WORDS = [
  { word: 'Sonne', syllables: 'Son-ne', hint: 'Doppel-n in der Mitte' },
  { word: 'Katze', syllables: 'Kat-ze', hint: 'Nach kurzem a kommt tz' },
  { word: 'Biene', syllables: 'Bie-ne', hint: 'Langes i wird mit ie geschrieben' },
  { word: 'Schule', syllables: 'Schu-le', hint: 'Beginnt mit großem Sch' },
  { word: 'Wasser', syllables: 'Was-ser', hint: 'Doppel-s nach kurzem a' },
  { word: 'Blume', syllables: 'Blu-me', hint: 'Ein Nomen – wird großgeschrieben' },
  { word: 'Apfel', syllables: 'Ap-fel', hint: 'Pf in der Mitte' },
  { word: 'Hund', syllables: 'Hund', hint: 'Verlängern hilft: Hun-de (mit d!)' },
  { word: 'Vogel', syllables: 'Vo-gel', hint: 'Beginnt mit Vogel-V' },
  { word: 'Stern', syllables: 'Stern', hint: 'Man spricht Scht, schreibt aber St' },
  { word: 'Freund', syllables: 'Freund', hint: 'Mit eu und d am Ende (Freun-de)' },
  { word: 'Sommer', syllables: 'Som-mer', hint: 'Doppel-m in der Mitte' },
  { word: 'Winter', syllables: 'Win-ter', hint: 'Nomen – großer Anfangsbuchstabe' },
  { word: 'Spielen', syllables: 'Spie-len', hint: 'Sp am Anfang und langes ie' },
  { word: 'Bäcker', syllables: 'Bä-cker', hint: 'Mit ä (kommt von backen) und ck' },
  { word: 'Mutter', syllables: 'Mut-ter', hint: 'Doppel-t nach kurzem u' },
  { word: 'Brief', syllables: 'Brief', hint: 'Langes i mit ie' },
  { word: 'Tisch', syllables: 'Tisch', hint: 'Endet auf sch' },
  { word: 'Stuhl', syllables: 'Stuhl', hint: 'St am Anfang und stilles h' },
  { word: 'Käfer', syllables: 'Kä-fer', hint: 'Mit Umlaut ä' },
  { word: 'Zebra', syllables: 'Ze-bra', hint: 'Beginnt mit großem Z' },
  { word: 'Giraffe', syllables: 'Gi-raf-fe', hint: 'Doppel-f in der Mitte' },
  { word: 'Elefant', syllables: 'E-le-fant', hint: 'Drei deutliche Silben' },
  { word: 'Löwe', syllables: 'Lö-we', hint: 'Mit Umlaut ö und w' }
];

/**
 * Curated 2. Klasse theme packs parents can add with one click in Settings
 */
export const WORD_PRESETS = [
  {
    id: 'doubles',
    label: 'Doppelte Buchstaben',
    words: [
      { word: 'Ball', syllables: 'Ball', hint: 'Doppel-l am Ende' },
      { word: 'Tasse', syllables: 'Tas-se', hint: 'Doppel-s in der Mitte' },
      { word: 'Teller', syllables: 'Tel-ler', hint: 'Doppel-l in der Mitte' },
      { word: 'Himmel', syllables: 'Him-mel', hint: 'Doppel-m nach kurzem i' },
      { word: 'Kanne', syllables: 'Kan-ne', hint: 'Doppel-n in der Mitte' },
      { word: 'Wetter', syllables: 'Wet-ter', hint: 'Doppel-t nach kurzem e' },
      { word: 'Schwimmen', syllables: 'Schwim-men', hint: 'Doppel-m in der Mitte' },
      { word: 'Affe', syllables: 'Af-fe', hint: 'Doppel-f nach kurzem a' }
    ]
  },
  {
    id: 'long-ie',
    label: 'Langes i (ie)',
    words: [
      { word: 'Wiese', syllables: 'Wie-se', hint: 'Langes i mit ie' },
      { word: 'Tier', syllables: 'Tier', hint: 'Langes i mit ie' },
      { word: 'Liebe', syllables: 'Lie-be', hint: 'Langes i mit ie' },
      { word: 'Fliegen', syllables: 'Flie-gen', hint: 'Langes i mit ie' },
      { word: 'Spiegel', syllables: 'Spie-gel', hint: 'Sp am Anfang und ie' },
      { word: 'Riese', syllables: 'Rie-se', hint: 'Langes i mit ie' },
      { word: 'Lied', syllables: 'Lied', hint: 'Mit ie und d (Lie-der)' }
    ]
  },
  {
    id: 'ck-tz',
    label: 'ck & tz Wörter',
    words: [
      { word: 'Jacke', syllables: 'Ja-cke', hint: 'Nach kurzem a kommt ck' },
      { word: 'Brücke', syllables: 'Brü-cke', hint: 'Umlaut ü und ck' },
      { word: 'Zucker', syllables: 'Zu-cker', hint: 'Nach kurzem u kommt ck' },
      { word: 'Mütze', syllables: 'Müt-ze', hint: 'Umlaut ü und tz' },
      { word: 'Platz', syllables: 'Platz', hint: 'Nach kurzem a kommt tz' },
      { word: 'Blitz', syllables: 'Blitz', hint: 'Nach kurzem i kommt tz' },
      { word: 'Glocke', syllables: 'Glo-cke', hint: 'Nach kurzem o kommt ck' }
    ]
  },
  {
    id: 'sp-st',
    label: 'sp & st Wörter',
    words: [
      { word: 'Spinne', syllables: 'Spin-ne', hint: 'Sp am Anfang und Doppel-n' },
      { word: 'Straße', syllables: 'Stra-ße', hint: 'St am Anfang und ß' },
      { word: 'Stein', syllables: 'Stein', hint: 'St am Anfang und ei' },
      { word: 'Sport', syllables: 'Sport', hint: 'Sp am Anfang' },
      { word: 'Storch', syllables: 'Storch', hint: 'St am Anfang und ch am Ende' },
      { word: 'Spaß', syllables: 'Spaß', hint: 'Sp am Anfang und ß am Ende' }
    ]
  },
  {
    id: 'savanna',
    label: 'Savannen-Abenteuer',
    words: [
      { word: 'Savanne', syllables: 'Sa-van-ne', hint: 'Mit v und Doppel-n' },
      { word: 'Nashorn', syllables: 'Nas-horn', hint: 'Zusammengesetzt: Nase + Horn' },
      { word: 'Gepard', syllables: 'Ge-pard', hint: 'Am Ende ein d (Ge-par-den)' },
      { word: 'Flamingo', syllables: 'Fla-min-go', hint: 'Drei klare Silben' },
      { word: 'Krokodil', syllables: 'Kro-ko-dil', hint: 'Drei klare Silben' },
      { word: 'Gazelle', syllables: 'Ga-zel-le', hint: 'Doppel-l in der Mitte' },
      { word: 'Strauß', syllables: 'Strauß', hint: 'St am Anfang und ß am Ende' }
    ]
  }
];

/**
 * Default 2. Klasse practice sentences.
 * Words in [brackets] become the target blank in "Lückensätze" mode,
 * while the full clean sentence is used in "Ganze Sätze" mode!
 */
export const DEFAULT_SENTENCES = [
  'Die gelbe [Sonne] scheint warm.',
  'Die kleine [Katze] spielt im Gras.',
  'Eine große [Giraffe] frisst grüne Blätter.',
  'Am [Wasser] trinkt ein scheues Zebra.',
  'Mein [Freund] geht heute in die Schule.',
  'Die fleißige [Biene] fliegt zur Blume.',
  'Im [Sommer] essen wir süße Äpfel.',
  'Der kleine [Hund] rennt über die Wiese.',
  'Ein bunter [Vogel] singt im Baum.',
  'Am Abend leuchtet ein heller [Stern].',
  'Der starke [Elefant] hat große Ohren.',
  'In der [Schule] lernen wir neue Wörter.',
  'Der mutige [Löwe] schläft im Schatten.',
  'Im [Winter] tragen wir eine warme Mütze.'
];

export const DEFAULT_DICTATION = {
  title: 'Morgen in der Savanne',
  text: [
    'Die gelbe Sonne scheint warm über die weite Savanne.',
    'Am klaren Wasser trinkt ein kleines Zebra.',
    'Eine große Giraffe frisst frische grüne Blätter.',
    'Im hohen Gras spielt ein mutiges Erdmännchen.',
    'Alle Tiere sind ganz ruhig und zufrieden.'
  ].join('\n')
};

export const DICTATION_PRESETS = [
  {
    id: 'savanna-morning',
    label: 'Morgen in der Savanne',
    title: 'Morgen in der Savanne',
    text: DEFAULT_DICTATION.text
  },
  {
    id: 'school-day',
    label: 'Ein Tag in der Schule',
    title: 'Ein Tag in der Schule',
    text: [
      'Heute scheint die Sonne am blauen Himmel.',
      'Mein Freund und ich gehen zusammen in die Schule.',
      'In der Klasse schreiben wir neue Wörter auf.',
      'In der Pause essen wir einen süßen Apfel.',
      'Danach spielen wir fröhlich auf dem Hof.'
    ].join('\n')
  },
  {
    id: 'garden-cat',
    label: 'Die Katze im Garten',
    title: 'Die Katze im Garten',
    text: [
      'Im Garten blüht eine bunte Blume auf der Wiese.',
      'Eine kleine Katze schleicht leise durch das Gras.',
      'Plötzlich fliegt eine fleißige Biene vorbei.',
      'Ein bunter Vogel singt hoch oben im Baum.',
      'Am Abend schläft die Katze müde auf dem Stuhl.'
    ].join('\n')
  }
];

export const DEFAULT_OPTIONS = {
  scareMode: 'classic',   // 'classic' | 'gentle' | 'pause'
  caseMode: 'strict',     // 'strict' | 'lenient'
  syllableColors: true,
  autoSpeak: true,
  speechRate: 0.86,
  dictationRate: 0.74,    // Adjustable speed specifically for Diktat (0.50 - 1.10)
  dictationPauseSec: 6,   // Pause between sentences in auto-read Diktat (seconds)
  voiceName: '',          // '' = automatic best German voice, or exact SpeechSynthesisVoice.voiceURI/name
  soundEnabled: true,
  // Individual Gamification toggles
  enableWordStreak: true,
  enableRarityGating: true,
  enablePoints: true,
  enableRanks: true,
  enableDailyStreak: true,
  enableScoreboard: true,
  enableTierbuch: true
};
