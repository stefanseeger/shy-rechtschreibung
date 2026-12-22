/**
 * 6 Climate Zone Themes for Savannen-Wörter (Shy Safari Spelling Practice):
 *   1. savanna    — Savanne (30 animals from data.js)
 *   2. arctic     — Arktis & Polarwelt (30 animals)
 *   3. rainforest — Tropischer Regenwald (30 animals)
 *   4. forest     — Heimischer Wald (30 animals)
 *   5. desert     — Wüste & Oase (30 animals)
 *   6. ocean      — Korallenriff & Ozean (30 animals)
 * Total: 180 unique unlockable animals across 4 rarity tiers (11/9/6/4 per theme).
 */

import { SAVANNA_ANIMALS, RARITY_TIERS } from './data.js?v=11';

function makeAnimal(id, name, article, defArticle, rarity, habitat, entrance, canWander, scale, fact) {
  const tier = RARITY_TIERS[rarity] || RARITY_TIERS.common;
  return {
    id,
    name,
    article,
    defArticle,
    rarity: tier.id,
    rarityLabel: tier.label,
    minStreak: tier.minStreak,
    habitat,
    entrance,
    canWander,
    scale,
    fact
  };
}

// ============================================================================
// 2. ARKTIS & POLARWELT (30 Tiere: 11 Häufig, 9 Ungewöhnlich, 6 Selten, 4 Sehr selten)
// ============================================================================
const ARCTIC_ANIMALS = [
  // Häufig (11)
  makeAnimal('arctic_lemming', 'Lemming', 'Ein', 'Der', 'common', 'burrowFront', 'pop', true, 0.82, 'Lemminge graben im Winter kuschelige Gänge unter dem Schnee.'),
  makeAnimal('arctic_hare', 'Schneehase', 'Ein', 'Der', 'common', 'plainsFront', 'walk', true, 0.88, 'Im Winter trägt der Schneehase ein schneeweißes Fell zur Tarnung!'),
  makeAnimal('arctic_puffin', 'Papageitaucher', 'Ein', 'Der', 'common', 'wateringHole', 'pop', false, 0.86, 'Papageitaucher können mit ihrem bunten Schnabel über zehn Fische gleichzeitig tragen.'),
  makeAnimal('arctic_seal', 'Ringelrobbe', 'Eine', 'Die', 'common', 'wateringHole', 'pop', false, 0.94, 'Ringelrobben bauen kleine Schneehöhlen auf dem Eis für ihre flauschigen Babys.'),
  makeAnimal('arctic_ptarmigan', 'Schneehuhn', 'Ein', 'Das', 'common', 'plainsFront', 'walk', true, 0.84, 'Das Schneehuhn hat sogar befiederte Füße – wie warme Schneeschuhe!'),
  makeAnimal('arctic_tern', 'Küstenseeschwalbe', 'Eine', 'Die', 'common', 'acaciaTree', 'pop', false, 0.86, 'Die Küstenseeschwalbe fliegt jedes Jahr einmal vom Nordpol bis zum Südpol und zurück.'),
  makeAnimal('arctic_caribou', 'Rentier', 'Ein', 'Das', 'common', 'plainsMid', 'walk', true, 1.04, 'Bei Rentieren tragen sowohl die Männchen als auch die Weibchen ein stolzes Geweih.'),
  makeAnimal('arctic_fox', 'Polarfuchs', 'Ein', 'Der', 'common', 'plainsFront', 'walk', true, 0.92, 'Der Polarfuchs wickelt seinen buschigen Schwanz beim Schlafen wie eine Decke um seine Nase.'),
  makeAnimal('arctic_penguin', 'Kaiserpinguin', 'Ein', 'Der', 'common', 'wateringHole', 'walk', true, 0.96, 'Kaiserpinguine rutschen auf dem Bauch wie auf einem Schlitten über das Eis!'),
  makeAnimal('arctic_gull', 'Eismöwe', 'Eine', 'Die', 'common', 'acaciaTree', 'pop', false, 0.88, 'Eismöwen gleiten elegant im kalten Polarwind über die Eisschollen.'),
  makeAnimal('arctic_cod', 'Polardorsch', 'Ein', 'Der', 'common', 'wateringHole', 'pop', false, 0.82, 'Der Polardorsch hat ein besonderes Frostschutz-Mittel im Blut, damit er im Eiswasser nicht friert.'),

  // Ungewöhnlich (9)
  makeAnimal('arctic_walrus', 'Walross', 'Ein', 'Das', 'uncommon', 'wateringHole', 'pop', false, 1.06, 'Walrosse nutzen ihre langen Stoßzähne wie Eispickel, um sich auf Eisschollen zu ziehen.'),
  makeAnimal('arctic_muskox', 'Moschusochse', 'Ein', 'Der', 'uncommon', 'plainsFar', 'walk', true, 1.06, 'Das zottelige Fell des Moschusochsen ist achtmal wärmer als Schafwolle!'),
  makeAnimal('arctic_snowyowl', 'Schnee-Eule', 'Eine', 'Die', 'uncommon', 'acaciaTree', 'pop', false, 0.95, 'Schnee-Eulen fliegen fast völlig lautlos über die weiße Tundra.'),
  makeAnimal('arctic_beluga', 'Belugawal', 'Ein', 'Der', 'uncommon', 'wateringHole', 'pop', false, 1.04, 'Belugas werden „Kanarienvögel der Meere“ genannt, weil sie fröhlich pfeifen und singen.'),
  makeAnimal('arctic_harpseal', 'Sattelrobbe', 'Eine', 'Die', 'uncommon', 'wateringHole', 'pop', false, 0.95, 'Sattelrobben-Babys sind am Anfang schneeweiß und heißen Heuler.'),
  makeAnimal('arctic_wolverine', 'Vielfraß', 'Ein', 'Der', 'uncommon', 'plainsMid', 'walk', true, 0.94, 'Der Vielfraß hat riesige Pfoten, mit denen er mühelos über tiefen Schnee läuft.'),
  makeAnimal('arctic_ermine', 'Hermelin', 'Ein', 'Das', 'uncommon', 'burrowFront', 'pop', true, 0.82, 'Im Winter ist das Hermelin ganz weiß – nur seine Schwanzspitze bleibt tiefschwarz.'),
  makeAnimal('arctic_goose', 'Schneegans', 'Eine', 'Die', 'uncommon', 'plainsFar', 'walk', true, 0.92, 'Schneegänse fliegen in großen, schnatternden Schwärmen in V-Form am Himmel.'),
  makeAnimal('arctic_adelie', 'Adeliepinguin', 'Ein', 'Der', 'uncommon', 'wateringHole', 'walk', true, 0.88, 'Adeliepinguine sammeln glatte kleine Steine und bauen daraus ihr Nest.'),

  // Selten (6)
  makeAnimal('arctic_wolf', 'Polarwolf', 'Ein', 'Der', 'rare', 'plainsMid', 'walk', true, 1.02, 'Polarwölfe leben im Rudel zusammen und heulen sich über viele Kilometer Grüße zu.'),
  makeAnimal('arctic_narwhal', 'Narwal', 'Ein', 'Der', 'rare', 'wateringHole', 'pop', false, 1.08, 'Das „Einhorn der Meere“: Der lange gedrehte Stoßzahn des Narwals ist eigentlich ein Zahn!'),
  makeAnimal('arctic_orca', 'Orca', 'Ein', 'Der', 'rare', 'wateringHole', 'pop', false, 1.12, 'Orcas leben in engen Familien zusammen und jede Familie hat ihre eigene Sprache.'),
  makeAnimal('arctic_lynx', 'Polarluchs', 'Ein', 'Der', 'rare', 'plainsMid', 'walk', true, 0.98, 'Mit seinen Pinselohren hört der Polarluchs selbst leise Schritte im Schnee.'),
  makeAnimal('arctic_albatross', 'Albatros', 'Ein', 'Der', 'rare', 'acaciaTree', 'pop', false, 1.02, 'Der Albatros hat die größte Flügelspannweite aller Vögel – über drei Meter!'),
  makeAnimal('arctic_leopardseal', 'Seeleopard', 'Ein', 'Der', 'rare', 'wateringHole', 'pop', false, 1.0, 'Seeleoparden sind elegante Schwimmer mit einem silbergrauen, gefleckten Fell.'),

  // Sehr selten (4)
  makeAnimal('arctic_polarbear', 'Eisbär', 'Ein', 'Der', 'legendary', 'plainsFront', 'walk', true, 1.16, 'Unter dem weißen Fell hat der Eisbär tatsächlich schwarze Haut, die die Sonne speichert!'),
  makeAnimal('arctic_bluewhale', 'Blauwal', 'Ein', 'Der', 'legendary', 'wateringHole', 'pop', false, 1.24, 'Der Blauwal ist das größte Tier, das jemals auf der Erde gelebt hat.'),
  makeAnimal('arctic_gyrfalcon', 'Gerfalke', 'Ein', 'Der', 'legendary', 'acaciaTree', 'pop', false, 1.0, 'Der weiße Gerfalke ist der größte Falke der Welt und fliegt blitzschnell durch die Arktis.'),
  makeAnimal('arctic_spiritwolf', 'Nordlicht-Wolf', 'Ein', 'Der', 'legendary', 'plainsMid', 'walk', true, 1.08, 'Ein sagenhafter weißer Polarwolf, in dessen Fell das grüne Nordlicht schimmert!')
];

// ============================================================================
// 3. TROPISCHER REGENWALD (30 Tiere: 11 Häufig, 9 Ungewöhnlich, 6 Selten, 4 Sehr selten)
// ============================================================================
const RAINFOREST_ANIMALS = [
  // Häufig (11)
  makeAnimal('rf_treefrog', 'Rotaugen-Laubfrosch', 'Ein', 'Der', 'common', 'acaciaTree', 'pop', false, 0.82, 'Der Rotaugen-Laubfrosch hat winzige Saugnäpfe an den Zehen und klebt an Blättern!'),
  makeAnimal('rf_morpho', 'Blauer Morphofalter', 'Ein', 'Der', 'common', 'acaciaTree', 'pop', false, 0.82, 'Seine Flügel schimmern leuchtend blau, obwohl sie gar keine blaue Farbe enthalten.'),
  makeAnimal('rf_toucan', 'Tukan', 'Ein', 'Der', 'common', 'acaciaTree', 'pop', false, 0.92, 'Der bunte Schnabel des Tukans sieht schwer aus, ist aber innen leicht wie ein Schwamm!'),
  makeAnimal('rf_capuchin', 'Kapuzineraffe', 'Ein', 'Der', 'common', 'acaciaTree', 'walk', true, 0.9, 'Kapuzineraffen sind super schlau und knacken Nüsse sogar mit Steinen.'),
  makeAnimal('rf_coati', 'Nasenbär', 'Ein', 'Der', 'common', 'plainsFront', 'walk', true, 0.9, 'Nasenbären laufen mit erhobenem Ringelschwanz fröhlich durch den Dschungel.'),
  makeAnimal('rf_iguana', 'Grüner Leguan', 'Ein', 'Der', 'common', 'plainsFront', 'walk', true, 0.94, 'Grüne Leguane klettern hoch in die Baumkronen und sonnen sich dort gern.'),
  makeAnimal('rf_capybara', 'Wasserschwein', 'Ein', 'Das', 'common', 'wateringHole', 'walk', true, 0.96, 'Das Wasserschwein ist das größte Nagetier der Welt und total freundlich zu anderen Tieren!'),
  makeAnimal('rf_hummingbird', 'Kolibri', 'Ein', 'Der', 'common', 'acaciaTree', 'pop', false, 0.8, 'Kolibris können sogar rückwärts fliegen und schlagen bis zu 50-mal pro Sekunde mit den Flügeln.'),
  makeAnimal('rf_agouti', 'Aguti', 'Ein', 'Das', 'common', 'burrowFront', 'pop', true, 0.84, 'Agutis vergraben Paranüsse im Waldboden – und vergessen manche, sodass neue Bäume wachsen!'),
  makeAnimal('rf_macaw', 'Scharlach-Ara', 'Ein', 'Der', 'common', 'acaciaTree', 'pop', false, 0.96, 'Scharlach-Aras fliegen oft paarweise über das grüne Blätterdach des Regenwaldes.'),
  makeAnimal('rf_leafcutter', 'Blattschneider-Käfer', 'Ein', 'Der', 'common', 'burrowFront', 'walk', true, 0.8, 'Viele Dschungelkäfer glänzen wie kleine Edelsteine im Sonnenlicht.'),

  // Ungewöhnlich (9)
  makeAnimal('rf_sloth', 'Faultier', 'Ein', 'Das', 'uncommon', 'acaciaTree', 'pop', false, 0.94, 'Faultiere hängen so gemütlich am Ast, dass sie sogar im Schlaf nicht herunterfallen!'),
  makeAnimal('rf_tapir', 'Tapir', 'Ein', 'Der', 'uncommon', 'wateringHole', 'walk', true, 1.02, 'Der Tapir hat einen kleinen beweglichen Rüssel, mit dem er nach leckeren Blättern greift.'),
  makeAnimal('rf_anteater', 'Ameisenbär', 'Ein', 'Der', 'uncommon', 'plainsMid', 'walk', true, 1.02, 'Der Große Ameisenbär hat eine bis zu 60 Zentimeter lange Zunge und keinen einzigen Zahn!'),
  makeAnimal('rf_poisonfrog', 'Pfeilgiftfrosch', 'Ein', 'Der', 'uncommon', 'burrowFront', 'pop', false, 0.8, 'Pfeilgiftfrösche tragen ihre Kaulquappen huckepack hoch in kleine Wasserpfützen auf Pflanzen.'),
  makeAnimal('rf_chameleon', 'Chamäleon', 'Ein', 'Das', 'uncommon', 'acaciaTree', 'pop', false, 0.88, 'Chamäleons können beide Augen unabhängig voneinander in verschiedene Richtungen bewegen!'),
  makeAnimal('rf_howler', 'Brüllaffe', 'Ein', 'Der', 'uncommon', 'acaciaTree', 'pop', false, 0.96, 'Das Rufen der Brüllaffen hört man morgens über fünf Kilometer weit durch den Regenwald.'),
  makeAnimal('rf_anaconda', 'Anakonda', 'Eine', 'Die', 'uncommon', 'wateringHole', 'pop', false, 0.96, 'Die grüne Anakonda liebt flache Dschungelflüsse und kann hervorragend schwimmen.'),
  makeAnimal('rf_giantotter', 'Riesenotter', 'Ein', 'Der', 'uncommon', 'wateringHole', 'pop', false, 0.96, 'Riesenotter leben in fröhlichen Familien und jagen gemeinsam Fische im Fluss.'),
  makeAnimal('rf_kinkajou', 'Wickelbär', 'Ein', 'Der', 'uncommon', 'acaciaTree', 'pop', false, 0.88, 'Der Wickelbär liebt süßen Honig und nutzt seinen langen Schwanz wie eine fünfte Hand.'),

  // Selten (6)
  makeAnimal('rf_ocelot', 'Ozelot', 'Ein', 'Der', 'rare', 'plainsMid', 'walk', true, 0.98, 'Der Ozelot ist eine scheue Wildkatze mit wunderschönem Flecken- und Streifenmuster.'),
  makeAnimal('rf_orangutan', 'Orang-Utan', 'Ein', 'Der', 'rare', 'acaciaTree', 'walk', true, 1.06, 'Orang-Utans bauen sich jeden Abend hoch in den Bäumen ein frisches Nest aus Blättern!'),
  makeAnimal('rf_okapi', 'Okapi', 'Ein', 'Das', 'rare', 'plainsMid', 'walk', true, 1.04, 'Das Okapi hat Zebrastreifen an den Beinen, ist aber der nächste Verwandte der Giraffe!'),
  makeAnimal('rf_harpy', 'Harpyie', 'Eine', 'Die', 'rare', 'acaciaTree', 'pop', false, 1.02, 'Die Harpyie trägt eine doppelte Federkrone und ist einer der stärksten Adler der Welt.'),
  makeAnimal('rf_quetzal', 'Quetzal', 'Ein', 'Der', 'rare', 'acaciaTree', 'pop', false, 0.96, 'Der smaragdgrüne Quetzal hat funkelnde, fast einen Meter lange Schwanzfedern!'),
  makeAnimal('rf_pinkdolphin', 'Rosa Flussdelfin', 'Ein', 'Der', 'rare', 'wateringHole', 'pop', false, 1.04, 'Im Amazonas leben echte rosa Delfine, die zwischen überfluteten Bäumen schwimmen.'),

  // Sehr selten (4)
  makeAnimal('rf_jaguar', 'Jaguar', 'Ein', 'Der', 'legendary', 'plainsFront', 'walk', true, 1.08, 'Anders als die meisten Katzen liebt der Jaguar das Wasser und schwimmt super gern!'),
  makeAnimal('rf_gorilla', 'Berggorilla', 'Ein', 'Der', 'legendary', 'plainsMid', 'walk', true, 1.14, 'Berggorillas sind sanfte Riesen, die sich vor allem von Blättern, Sprossen und Früchten ernähren.'),
  makeAnimal('rf_tiger', 'Sumatra-Tiger', 'Ein', 'Der', 'legendary', 'plainsFront', 'walk', true, 1.12, 'Jeder Tiger hat ein einzigartiges Streifenmuster – sogar auf seiner Haut unter dem Fell!'),
  makeAnimal('rf_goldentamarin', 'Goldenes Löwenäffchen', 'Ein', 'Das', 'legendary', 'acaciaTree', 'pop', false, 0.94, 'Mit seiner leuchtend goldenen Mähne sieht das winzige Äffchen aus wie ein Mini-Löwe!')
];

// ============================================================================
// 4. HEIMISCHER WALD (30 Tiere: 11 Häufig, 9 Ungewöhnlich, 6 Selten, 4 Sehr selten)
// ============================================================================
const FOREST_ANIMALS = [
  // Häufig (11)
  makeAnimal('for_squirrel', 'Eichhörnchen', 'Ein', 'Das', 'common', 'acaciaTree', 'pop', true, 0.86, 'Eichhörnchen vergraben im Herbst Nüsse und nutzen ihren buschigen Schwanz als Steuerruder beim Springen!'),
  makeAnimal('for_hedgehog', 'Igel', 'Ein', 'Der', 'common', 'burrowFront', 'walk', true, 0.84, 'Ein ausgewachsener Igel trägt bis zu 8.000 Stacheln und hält im Winter einen tiefen Winterschlaf.'),
  makeAnimal('for_rabbit', 'Feldhase', 'Ein', 'Der', 'common', 'plainsFront', 'walk', true, 0.88, 'Feldhasen können bis zu 70 km/h schnell rennen und dabei blitzschnell Haken schlagen!'),
  makeAnimal('for_robin', 'Rotkehlchen', 'Ein', 'Das', 'common', 'acaciaTree', 'pop', false, 0.8, 'Das freundliche Rotkehlchen erkennt man sofort an seiner leuchtend orange-roten Brust.'),
  makeAnimal('for_roe', 'Reh', 'Ein', 'Das', 'common', 'plainsMid', 'walk', true, 0.98, 'Rehkitze haben nach der Geburt weiße Flecken im Fell, damit sie im Sonnenlicht unsichtbar sind.'),
  makeAnimal('for_fox', 'Rotfuchs', 'Ein', 'Der', 'common', 'plainsFront', 'walk', true, 0.96, 'Füchse haben super gute Ohren und hören eine Maus sogar unter einer Schneedecke rascheln.'),
  makeAnimal('for_woodpecker', 'Buntspecht', 'Ein', 'Der', 'common', 'acaciaTree', 'pop', false, 0.86, 'Der Buntspecht trommelt bis zu 20-mal pro Sekunde an Baumstämme – ganz ohne Kopfschmerzen!'),
  makeAnimal('for_duck', 'Stockente', 'Eine', 'Die', 'common', 'wateringHole', 'pop', false, 0.86, 'Stockenten fetten ihre Federn ein, damit das Wasser einfach von ihnen abperlt.'),
  makeAnimal('for_frog', 'Grasfrosch', 'Ein', 'Der', 'common', 'wateringHole', 'pop', false, 0.8, 'Grasfrösche können zehnmal so weit springen, wie ihr eigener Körper lang ist!'),
  makeAnimal('for_mouse', 'Waldmaus', 'Eine', 'Die', 'common', 'burrowFront', 'pop', true, 0.78, 'Die flinke Waldmaus kann hervorragend klettern und liebt Bucheckern und Haselnüsse.'),
  makeAnimal('for_jay', 'Eichelhäher', 'Ein', 'Der', 'common', 'acaciaTree', 'pop', false, 0.88, 'Der Eichelhäher wird „Gärtner des Waldes“ genannt, weil aus seinen versteckten Eicheln neue Eichen wachsen!'),

  // Ungewöhnlich (9)
  makeAnimal('for_badger', 'Dachs', 'Ein', 'Der', 'uncommon', 'burrowFront', 'walk', true, 0.94, 'Dachse sind super ordentlich und halten ihre große unterirdische Dachsburg blitzsauber!'),
  makeAnimal('for_boar', 'Wildschwein', 'Ein', 'Das', 'uncommon', 'plainsMid', 'walk', true, 0.98, 'Wildschwein-Kinder heißen Frischlinge und haben süße hellbraune Längsstreifen.'),
  makeAnimal('for_owl', 'Waldkauz', 'Ein', 'Der', 'uncommon', 'acaciaTree', 'pop', false, 0.92, 'Eulen können ihren Kopf fast ganz herum drehen – um unglaubliche 270 Grad!'),
  makeAnimal('for_beaver', 'Biber', 'Ein', 'Der', 'uncommon', 'wateringHole', 'pop', false, 0.94, 'Biber sind echte Baumeister und bauen mit ihren kräftigen Zähnen Dämme aus Ästen.'),
  makeAnimal('for_marten', 'Baummarder', 'Ein', 'Der', 'uncommon', 'acaciaTree', 'walk', true, 0.88, 'Der flinke Baummarder springt bis zu vier Meter weit von Baumkrone zu Baumkrone.'),
  makeAnimal('for_salamander', 'Feuersalamander', 'Ein', 'Der', 'uncommon', 'burrowFront', 'walk', true, 0.84, 'Jeder Feuersalamander hat ein einzigartiges schwarz-gelbes Muster – kein Tier gleicht dem anderen!'),
  makeAnimal('for_raccoon', 'Waschbär', 'Ein', 'Der', 'uncommon', 'wateringHole', 'walk', true, 0.92, 'Waschbären haben super geschickte Vorderpfoten und tasten ihr Futter gern im Wasser ab.'),
  makeAnimal('for_kingfisher', 'Eisvogel', 'Ein', 'Der', 'uncommon', 'wateringHole', 'pop', false, 0.84, 'Der blau-orange Eisvogel blitzt wie ein fliegender Edelstein über klare Waldbäche.'),
  makeAnimal('for_dormouse', 'Siebenschläfer', 'Ein', 'Der', 'uncommon', 'acaciaTree', 'pop', false, 0.82, 'Der Siebenschläfer verschläft bis zu sieben Monate im Jahr in gemütlichen Baumhöhlen!'),

  // Selten (6)
  makeAnimal('for_stag', 'Rothirsch', 'Ein', 'Der', 'rare', 'plainsFar', 'walk', true, 1.12, 'Der Rothirsch ist der stolze König des Waldes – jedes Jahr wächst sein Geweih ganz neu!'),
  makeAnimal('for_lynx', 'Luchs', 'Ein', 'Der', 'rare', 'plainsMid', 'walk', true, 1.0, 'Der scheue Luchs hat niedliche schwarze Haarpinsel an den Ohren und samtweiche Pfoten.'),
  makeAnimal('for_eagleowl', 'Uhu', 'Ein', 'Der', 'rare', 'acaciaTree', 'pop', false, 0.98, 'Der Uhu ist die größte Eule der Welt und hat leuchtend orangefarbene Augen.'),
  makeAnimal('for_otter', 'Fischotter', 'Ein', 'Der', 'rare', 'wateringHole', 'pop', false, 0.94, 'Fischotter lieben es zu spielen und rutschen sogar matschige Uferböschungen hinunter!'),
  makeAnimal('for_wildcat', 'Wildkatze', 'Eine', 'Die', 'rare', 'plainsMid', 'walk', true, 0.92, 'Die europäische Wildkatze hat einen buschigen Schwanz mit dunklen Ringen und einer stumpfen Spitze.'),
  makeAnimal('for_blackstork', 'Schwarzstorch', 'Ein', 'Der', 'rare', 'wateringHole', 'walk', true, 1.0, 'Im Gegensatz zum Weißstorch lebt der scheue Schwarzstorch tief verborgen in ruhigen alten Wäldern.'),

  // Sehr selten (4)
  makeAnimal('for_wolf', 'Wolf', 'Ein', 'Der', 'legendary', 'plainsMid', 'walk', true, 1.06, 'Wölfe leben in liebevollen Familienrudeln und ziehen ihre Welpen gemeinsam groß.'),
  makeAnimal('for_brownbear', 'Braunbär', 'Ein', 'Der', 'legendary', 'plainsFront', 'walk', true, 1.16, 'Braunbären lieben Waldbeeren, Honig und frischen Fisch – und können erstaunlich schnell laufen!'),
  makeAnimal('for_wisent', 'Wisent', 'Ein', 'Der', 'legendary', 'plainsFar', 'walk', true, 1.16, 'Der Wisent ist das größte Landsäugetier Europas – ein friedlicher, kraftvoller Waldriese!'),
  makeAnimal('for_whitehart', 'Weißer Hirsch', 'Ein', 'Der', 'legendary', 'plainsMid', 'walk', true, 1.14, 'Ein sagenhafter schneeweißer Hirsch, der nur in den ruhigsten, tiefsten Wäldern erscheint!')
];

// ============================================================================
// 5. WÜSTE & OASE (30 Tiere: 11 Häufig, 9 Ungewöhnlich, 6 Selten, 4 Sehr selten)
// ============================================================================
const DESERT_ANIMALS = [
  // Häufig (11)
  makeAnimal('des_jerboa', 'Wüstenspringmaus', 'Eine', 'Die', 'common', 'burrowFront', 'pop', true, 0.82, 'Die Wüstenspringmaus hüpft auf langen Beinen wie ein Mini-Känguru über den warmen Sand!'),
  makeAnimal('des_gecko', 'Wüstengecko', 'Ein', 'Der', 'common', 'plainsFront', 'walk', true, 0.84, 'Manche Wüstengeckos lecken morgens kleine Tautropfen von ihren eigenen Augen ab.'),
  makeAnimal('des_scarab', 'Skarabäus', 'Ein', 'Der', 'common', 'plainsFront', 'walk', true, 0.8, 'Der fleißige Skarabäus orientiert sich nachts sogar am Licht der Milchstraße!'),
  makeAnimal('des_roadrunner', 'Wegekuckuck', 'Ein', 'Der', 'common', 'plainsMid', 'walk', true, 0.9, 'Der Wegekuckuck rennt lieber blitzschnell über den Wüstenboden, statt zu fliegen!'),
  makeAnimal('des_lizard', 'Dornschwanz-Agame', 'Eine', 'Die', 'common', 'burrowFront', 'walk', true, 0.88, 'Diese freundliche Wüstenechse frisst am liebsten Blüten und grüne Blätter.'),
  makeAnimal('des_deserttortoise', 'Wüstenschildkröte', 'Eine', 'Die', 'common', 'plainsFront', 'walk', true, 0.86, 'Wüstenschildkröten graben kühle Höhlen im Sand und können monatelang ohne Wasser auskommen.'),
  makeAnimal('des_quail', 'Wüstenwachtel', 'Eine', 'Die', 'common', 'plainsFront', 'walk', true, 0.82, 'Die Wüstenwachtel trägt eine lustige, nach vorn gebogene Federhaube auf dem Kopf!'),
  makeAnimal('des_groundsq', 'Erdhörnchen', 'Ein', 'Das', 'common', 'burrowFront', 'pop', true, 0.84, 'Das Wüsten-Erdhörnchen hält seinen buschigen Schwanz wie einen Sonnenschirm über seinen Kopf!'),
  makeAnimal('des_camel', 'Dromedar', 'Ein', 'Das', 'common', 'plainsMid', 'walk', true, 1.1, 'Im Höcker des Dromedars ist kein Wasser, sondern ein praktischer Fettvorrat für lange Reisen!'),
  makeAnimal('des_scorpion', 'Wüstenskorpion', 'Ein', 'Der', 'common', 'burrowFront', 'walk', true, 0.82, 'Skorpione leuchten im UV-Licht geheimnisvoll blaugrün – niemand weiß genau warum!'),
  makeAnimal('des_sandgrouse', 'Flughuhn', 'Ein', 'Das', 'common', 'wateringHole', 'pop', false, 0.86, 'Flughuhn-Papas saugen an der Oase Wasser in ihre Bauchfedern und bringen es ihren Küken!'),

  // Ungewöhnlich (9)
  makeAnimal('des_fennec', 'Fennek', 'Ein', 'Der', 'uncommon', 'plainsFront', 'walk', true, 0.9, 'Der Fennek ist der kleinste Fuchs der Welt – seine riesigen Ohren kühlen ihn in der Wüstenhitze!'),
  makeAnimal('des_oryx', 'Oryx-Antilope', 'Eine', 'Die', 'uncommon', 'plainsFar', 'walk', true, 1.06, 'Die stolze Oryx hat schnurgerade, lange Hörner und ein helles Fell, das die Sonne zurückwirft.'),
  makeAnimal('des_coyote', 'Kojote', 'Ein', 'Der', 'uncommon', 'plainsMid', 'walk', true, 0.96, 'Kojoten sind clevere Wüstenläufer und singen abends unter dem Sternenhimmel.'),
  makeAnimal('des_cobra', 'Wüstenkobra', 'Eine', 'Die', 'uncommon', 'burrowFront', 'pop', false, 0.88, 'Wüstenschlangen schlängeln sich seitwärts über den heißen Sand, damit sie nicht einsinken.'),
  makeAnimal('des_armadillo', 'Gürteltier', 'Ein', 'Das', 'uncommon', 'plainsFront', 'walk', true, 0.88, 'Das Gürteltier trägt einen beweglichen Panzer aus kleinen Hornschilden.'),
  makeAnimal('des_bactrian', 'Trampeltier', 'Ein', 'Das', 'uncommon', 'plainsFar', 'walk', true, 1.12, 'Das Trampeltier hat zwei Höcker und super lange Wimpern als Schutz vor Sandstürmen!'),
  makeAnimal('des_vulture', 'Wüstengeier', 'Ein', 'Der', 'uncommon', 'acaciaTree', 'pop', false, 0.96, 'Geier können stundenlang ohne einen einzigen Flügelschlag in der warmen Wüstenluft kreisen.'),
  makeAnimal('des_hornedlizard', 'Krötenechse', 'Eine', 'Die', 'uncommon', 'burrowFront', 'walk', true, 0.84, 'Die runde Krötenechse ist perfekt wie ein kleiner Wüstenstein getarnt.'),
  makeAnimal('des_ibex', 'Wüstensteinbock', 'Ein', 'Der', 'uncommon', 'plainsFar', 'walk', true, 1.0, 'Steinböcke klettern mit unglaublicher Balance selbst steilste Felsen hinauf!'),

  // Selten (6)
  makeAnimal('des_caracal', 'Karakal', 'Ein', 'Der', 'rare', 'plainsMid', 'walk', true, 0.98, 'Der Karakal hat elegante lange schwarze Ohrpinsel und kann aus dem Stand drei Meter hoch springen!'),
  makeAnimal('des_sandcat', 'Sandkatze', 'Eine', 'Die', 'rare', 'plainsFront', 'walk', true, 0.9, 'Die seltene Sandkatze hat Fell unter den Pfoten, damit sie der heiße Sand nicht verbrennt!'),
  makeAnimal('des_addax', 'Mendesantilope', 'Eine', 'Die', 'rare', 'plainsFar', 'walk', true, 1.06, 'Die weiße Mendesantilope trägt wunderschön gedrehte Schraubenhörner.'),
  makeAnimal('des_gilamonster', 'Krustenechse', 'Eine', 'Die', 'rare', 'burrowFront', 'walk', true, 0.9, 'Die schwarz-orange gemusterte Krustenechse verbringt fast den ganzen Tag in kühlen Verstecken.'),
  makeAnimal('des_falcon', 'Wüstenfalke', 'Ein', 'Der', 'rare', 'acaciaTree', 'pop', false, 0.94, 'Der Wüstenfalke ist ein pfeilschneller Flieger mit scharfen Augen.'),
  makeAnimal('des_wildass', 'Wüsten-Wildesel', 'Ein', 'Der', 'rare', 'plainsMid', 'walk', true, 1.02, 'Der scheue Wildesel ist unglaublich ausdauernd und findet selbst versteckte Oasen.'),

  // Sehr selten (4)
  makeAnimal('des_puma', 'Puma', 'Ein', 'Der', 'legendary', 'plainsMid', 'walk', true, 1.08, 'Der geschmeidige Puma schleicht lautlos über die roten Wüstenfelsen.'),
  makeAnimal('des_arabianleopard', 'Wüstenleopard', 'Ein', 'Der', 'legendary', 'acaciaTree', 'walk', true, 1.04, 'Der helle Wüstenleopard gehört zu den seltensten und geheimnisvollsten Raubkatzen der Welt!'),
  makeAnimal('des_goldeneagle', 'Wüsten-Steinadler', 'Ein', 'Der', 'legendary', 'acaciaTree', 'pop', false, 1.06, 'Majestätisch zieht der goldbraune Steinadler seine Kreise über den Dünen.'),
  makeAnimal('des_phoenix', 'Sonnen-Phönix', 'Ein', 'Der', 'legendary', 'acaciaTree', 'pop', false, 1.08, 'Ein sagenhafter goldener Feuervogel, der nur bei einer meisterhaften 8er-Serie über der Oase erscheint!')
];

// ============================================================================
// 6. KORALLENRIFF & OZEAN (30 Tiere: 11 Häufig, 9 Ungewöhnlich, 6 Selten, 4 Sehr selten)
// ============================================================================
const OCEAN_ANIMALS = [
  // Häufig (11)
  makeAnimal('oc_clownfish', 'Clownfisch', 'Ein', 'Der', 'common', 'plainsFront', 'walk', true, 0.84, 'Clownfische wohnen sicher zwischen den Tentakeln bunter Seeanemonen!'),
  makeAnimal('oc_bluetang', 'Paletten-Doktorfisch', 'Ein', 'Der', 'common', 'plainsMid', 'walk', true, 0.88, 'Der leuchtend blaue Doktorfisch mit dem gelben Schwanz liebt Algen am Korallenriff.'),
  makeAnimal('oc_starfish', 'Seestern', 'Ein', 'Der', 'common', 'burrowFront', 'pop', false, 0.82, 'Seesterne haben fünf Arme – und an jeder Armspitze einen winzigen Licht-Punkt zum Sehen!'),
  makeAnimal('oc_crab', 'Riffkrabbe', 'Eine', 'Die', 'common', 'burrowFront', 'walk', true, 0.84, 'Krabben laufen fast immer lustig seitwärts über den sandigen Meeresboden.'),
  makeAnimal('oc_seahorse', 'Seepferdchen', 'Ein', 'Das', 'common', 'acaciaTree', 'pop', false, 0.84, 'Bei den Seepferdchen trägt tatsächlich der Papa die Eier im Bauchbeutel aus!'),
  makeAnimal('oc_butterflyfish', 'Falterfisch', 'Ein', 'Der', 'common', 'plainsMid', 'walk', true, 0.86, 'Falterfische schwimmen oft zu zweit durch die bunten Korallengärten.'),
  makeAnimal('oc_pufferfish', 'Kugelfisch', 'Ein', 'Der', 'common', 'plainsFront', 'walk', true, 0.88, 'Wenn der Kugelfisch erschrickt, pumpt er sich blitzschnell zu einer stacheligen Kugel auf!'),
  makeAnimal('oc_jellyfish', 'Leuchtqualle', 'Eine', 'Die', 'common', 'acaciaTree', 'pop', false, 0.9, 'Quallen schweben sanft wie durchsichtige kleine Regenschirme durch den Ozean.'),
  makeAnimal('oc_angel', 'Kaiserfisch', 'Ein', 'Der', 'common', 'plainsFar', 'walk', true, 0.9, 'Der blau-gelb gestreifte Kaiserfisch funkelt im Sonnenlicht unter Wasser.'),
  makeAnimal('oc_shrimp', 'Putzergarnele', 'Eine', 'Die', 'common', 'burrowFront', 'pop', false, 0.8, 'Putzergarnelen betreiben kleine „Waschanlagen“ im Riff und putzen große Fische blitzblank!'),
  makeAnimal('oc_hermit', 'Einsiedlerkrebs', 'Ein', 'Der', 'common', 'burrowFront', 'walk', true, 0.84, 'Wenn der Einsiedlerkrebs wächst, sucht er sich ein größeres Schneckenhaus zum Umziehen.'),

  // Ungewöhnlich (9)
  makeAnimal('oc_seaturtle', 'Meeresschildkröte', 'Eine', 'Die', 'uncommon', 'plainsMid', 'walk', true, 1.02, 'Meeresschildkröten gleiten wie Vögel durch das Wasser und schwimmen tausende Kilometer weit!'),
  makeAnimal('oc_octopus', 'Krake', 'Ein', 'Der', 'uncommon', 'wateringHole', 'pop', false, 0.98, 'Kraken sind super schlau, haben acht Arme, drei Herzen und können ihre Farbe blitzschnell ändern!'),
  makeAnimal('oc_dolphin', 'Delfin', 'Ein', 'Der', 'uncommon', 'plainsFar', 'walk', true, 1.06, 'Delfine rufen sich mit eigenen Pfeif-Namen und springen fröhlich aus den Wellen!'),
  makeAnimal('oc_stingray', 'Stachelrochen', 'Ein', 'Der', 'uncommon', 'plainsFront', 'walk', true, 0.98, 'Rochen schweben mit wellenden Flossen sanft über den hellen Meeresboden.'),
  makeAnimal('oc_lionfish', 'Rotfeuerfisch', 'Ein', 'Der', 'uncommon', 'plainsMid', 'walk', true, 0.92, 'Der Rotfeuerfisch breitet seine gestreiften Flossen wie einen prächtigen Fächer aus.'),
  makeAnimal('oc_moray', 'Muräne', 'Eine', 'Die', 'uncommon', 'burrowFront', 'pop', false, 0.92, 'Muränen schauen neugierig aus gemütlichen Korallenhöhlen heraus.'),
  makeAnimal('oc_lobster', 'Hummer', 'Ein', 'Der', 'uncommon', 'burrowFront', 'walk', true, 0.92, 'Hummer tasten mit ihren super langen Fühlern vorsichtig den Meeresboden ab.'),
  makeAnimal('oc_swordfish', 'Schwertfisch', 'Ein', 'Der', 'uncommon', 'plainsFar', 'walk', true, 1.04, 'Der Schwertfisch ist einer der schnellsten Schwimmer im ganzen Ozean!'),
  makeAnimal('oc_sealion', 'Seelöwe', 'Ein', 'Der', 'uncommon', 'wateringHole', 'pop', false, 0.98, 'Seelöwen drehen unter Wasser verspielte Saltos und jagen Luftblasen.'),

  // Selten (6)
  makeAnimal('oc_manta', 'Mantarochen', 'Ein', 'Der', 'rare', 'plainsFar', 'walk', true, 1.12, 'Der friedliche Mantarochen hat eine Flügelspannweite bis zu sieben Metern – ein sanfter Riese!'),
  makeAnimal('oc_hammerhead', 'Hammerhai', 'Ein', 'Der', 'rare', 'plainsMid', 'walk', true, 1.08, 'Durch seinen breiten Kopf kann der Hammerhai fast rundherum alles sehen!'),
  makeAnimal('oc_manatee', 'Seekuh', 'Eine', 'Die', 'rare', 'wateringHole', 'walk', true, 1.04, 'Seekühe sind super gemütliche Pflanzenfresser und knabbern am liebsten Seegras.'),
  makeAnimal('oc_nautilus', 'Nautilus', 'Ein', 'Der', 'rare', 'acaciaTree', 'pop', false, 0.9, 'Der Nautilus schwebt seit über 400 Millionen Jahren mit seinem spiralförmigen Haus durch die Meere!'),
  makeAnimal('oc_seadragon', 'Fetzenfisch', 'Ein', 'Der', 'rare', 'acaciaTree', 'pop', false, 0.94, 'Der goldene Fetzenfisch sieht aus wie treibender Seetang – eine meisterhafte Tarnung!'),
  makeAnimal('oc_reefshark', 'Riffhai', 'Ein', 'Der', 'rare', 'plainsFar', 'walk', true, 1.06, 'Riffhaie patrouillieren elegant durch das blaue Wasser und halten das Korallenriff gesund.'),

  // Sehr selten (4)
  makeAnimal('oc_whaleshark', 'Walhai', 'Ein', 'Der', 'legendary', 'plainsFar', 'walk', true, 1.24, 'Der Walhai ist der größte Fisch der Welt – er ist völlig friedlich und trägt weiße Sterne auf dem Rücken!'),
  makeAnimal('oc_humpback', 'Buckelwal', 'Ein', 'Der', 'legendary', 'plainsFar', 'walk', true, 1.24, 'Buckelwale komponieren geheimnisvolle Wal-Lieder, die man hunderte Kilometer weit unter Wasser hört!'),
  makeAnimal('oc_giantsquid', 'Riesenkalmar', 'Ein', 'Der', 'legendary', 'wateringHole', 'pop', false, 1.1, 'Der sagenhafte Riesenkalmar hat Augen so groß wie Fußbälle und lebt tief im blauen Ozean.'),
  makeAnimal('oc_goldenturtle', 'Goldene Riff-Schildkröte', 'Eine', 'Die', 'legendary', 'plainsMid', 'walk', true, 1.1, 'Eine sagenhafte goldene Meeresschildkröte, die nur bei einer 8er-Serie am Riff vorbeischwimmt!')
];

// ============================================================================
// 7. UNTERWASSERWELT — 30 FISCHE (11 Häufig, 9 Ungewöhnlich, 6 Selten, 4 Sehr selten)
// ============================================================================
const UNDERWATER_FISH = [
  // Häufig (11)
  makeAnimal('uw_clownfish', 'Clownfisch', 'Ein', 'Der', 'common', 'plainsFront', 'walk', true, 0.86, 'Clownfische kuscheln sich sicher zwischen die bunten Arme von Seeanemonen!'),
  makeAnimal('uw_goldfish', 'Goldfisch', 'Ein', 'Der', 'common', 'plainsMid', 'walk', true, 0.88, 'Goldfische haben ein erstaunlich gutes Gedächtnis und merken sich sogar kleine Tricks!'),
  makeAnimal('uw_guppy', 'Guppy', 'Ein', 'Der', 'common', 'plainsFront', 'walk', true, 0.82, 'Guppys tragen prächtige bunte Schwanzflossen in allen Regenbogenfarben.'),
  makeAnimal('uw_neon', 'Neonsalmler', 'Ein', 'Der', 'common', 'acaciaTree', 'walk', true, 0.8, 'Der kleine Neonsalmler leuchtet blau und rot wie ein winziger Unterwasser-Stern!'),
  makeAnimal('uw_bluetang', 'Doktorfisch', 'Ein', 'Der', 'common', 'plainsMid', 'walk', true, 0.9, 'Der blaue Doktorfisch knabbert Algen von den Korallen und hält das Riff blitzsauber.'),
  makeAnimal('uw_trout', 'Regenbogenforelle', 'Eine', 'Die', 'common', 'plainsFar', 'walk', true, 0.94, 'Regenbogenforellen lieben kühles, glasklares Wasser und schimmern rosa an den Seiten.'),
  makeAnimal('uw_carp', 'Karpfen', 'Ein', 'Der', 'common', 'burrowFront', 'walk', true, 0.94, 'Karpfen sind friedliche, schlaue Fische und können über 40 Jahre alt werden!'),
  makeAnimal('uw_butterflyfish', 'Falterfisch', 'Ein', 'Der', 'common', 'plainsMid', 'walk', true, 0.88, 'Der gelbe Falterfisch trägt eine dunkle Augenbinde und schwimmt oft zu zweit.'),
  makeAnimal('uw_puffer', 'Kugelfisch', 'Ein', 'Der', 'common', 'plainsFront', 'walk', true, 0.88, 'Bei Gefahr schluckt der Kugelfisch Wasser und wird blitzschnell kugelrund!'),
  makeAnimal('uw_seahorse', 'Seepferdchen', 'Ein', 'Das', 'common', 'acaciaTree', 'pop', false, 0.86, 'Seepferdchen sind echte Fische – sie halten sich mit ihrem Ringelschwanz an Seegras fest.'),
  makeAnimal('uw_herring', 'Hering', 'Ein', 'Der', 'common', 'plainsFar', 'walk', true, 0.86, 'Heringe schwimmen in riesigen, silbern glitzernden Schwärmen eng zusammen.'),

  // Ungewöhnlich (9)
  makeAnimal('uw_angelfish', 'Skalar', 'Ein', 'Der', 'uncommon', 'acaciaTree', 'walk', true, 0.94, 'Der elegante Skalar hat hohe dreieckige Flossen wie kleine Segel!'),
  makeAnimal('uw_betta', 'Kampffisch', 'Ein', 'Der', 'uncommon', 'plainsFront', 'walk', true, 0.92, 'Der bunte Kampffisch baut ein kleines Schaumnest aus winzigen Luftblasen für seine Eier.'),
  makeAnimal('uw_lionfish', 'Rotfeuerfisch', 'Ein', 'Der', 'uncommon', 'plainsMid', 'walk', true, 0.94, 'Mit seinen gestreiften Fächerflossen schwebt der Rotfeuerfisch majestätisch durchs Wasser.'),
  makeAnimal('uw_parrotfish', 'Papageifisch', 'Ein', 'Der', 'uncommon', 'plainsMid', 'walk', true, 0.94, 'Nachts hüllt sich der bunte Papageifisch in eine durchsichtige Schlafblase!'),
  makeAnimal('uw_triggerfish', 'Drückerfisch', 'Ein', 'Der', 'uncommon', 'plainsFront', 'walk', true, 0.92, 'Der bunte Drückerfisch pustet Wasserstrahlen in den Sand, um verstecktes Futter zu finden.'),
  makeAnimal('uw_salmon', 'Lachs', 'Ein', 'Der', 'uncommon', 'plainsFar', 'walk', true, 0.98, 'Lachse schwimmen tausende Kilometer zurück in genau den Fluss, in dem sie geboren wurden!'),
  makeAnimal('uw_pike', 'Hecht', 'Ein', 'Der', 'uncommon', 'plainsFar', 'walk', true, 1.0, 'Der lange Hecht steht regungslos zwischen Wasserpflanzen und schießt blitzschnell los.'),
  makeAnimal('uw_catfish', 'Wels', 'Ein', 'Der', 'uncommon', 'burrowFront', 'walk', true, 0.98, 'Mit seinen langen Barteln schmeckt und tastet der gemütliche Wels am dunklen Grund.'),
  makeAnimal('uw_moray', 'Muräne', 'Eine', 'Die', 'uncommon', 'burrowFront', 'pop', false, 0.92, 'Die grüne Muräne ist ein langer Knochenfisch und lugt neugierig aus ihrer Felshöhle.'),

  // Selten (6)
  makeAnimal('uw_swordfish', 'Schwertfisch', 'Ein', 'Der', 'rare', 'plainsFar', 'walk', true, 1.06, 'Der Schwertfisch kann fast 100 km/h schnell schwimmen – schneller als die meisten Fische!'),
  makeAnimal('uw_flyingfish', 'Fliegender Fisch', 'Ein', 'Der', 'rare', 'plainsFar', 'walk', true, 0.96, 'Mit seinen großen Flügelflossen kann der Fliegende Fisch über 100 Meter über die Wellen gleiten!'),
  makeAnimal('uw_discus', 'Diskusfisch', 'Ein', 'Der', 'rare', 'plainsMid', 'walk', true, 0.94, 'Der scheibenrunde Diskusfisch leuchtet in Türkis und Orange wie ein gemaltes Kunstwerk.'),
  makeAnimal('uw_sunfish', 'Mondfisch', 'Ein', 'Der', 'rare', 'plainsFar', 'walk', true, 1.08, 'Der riesige, runde Mondfisch lässt sich an der Meeresoberfläche gern von der Sonne wärmen!'),
  makeAnimal('uw_anglerfish', 'Anglerfisch', 'Ein', 'Der', 'rare', 'wateringHole', 'pop', false, 0.96, 'In der dunklen Tiefsee trägt der Anglerfisch seine eigene kleine leuchtende Laterne am Kopf!'),
  makeAnimal('uw_barracuda', 'Barrakuda', 'Ein', 'Der', 'rare', 'plainsFar', 'walk', true, 1.04, 'Der silberne Barrakuda ist schlank wie ein Pfeil und blitzt blitzschnell durchs blaue Meer.'),

  // Sehr selten (4)
  makeAnimal('uw_whaleshark', 'Walhai', 'Ein', 'Der', 'legendary', 'plainsFar', 'walk', true, 1.24, 'Der Walhai ist der größte Fisch der ganzen Erde – völlig friedlich und mit weißen Sternenpunkten!'),
  makeAnimal('uw_manta', 'Mantarochen', 'Ein', 'Der', 'legendary', 'plainsFar', 'walk', true, 1.16, 'Der riesige Mantarochen ist ein eleganter Knorpelfisch, der wie ein Vogel durchs Wasser fliegt.'),
  makeAnimal('uw_koi', 'Goldener Koi', 'Ein', 'Der', 'legendary', 'plainsMid', 'walk', true, 1.06, 'Der edle Goldene Koi gilt in vielen Ländern als Zeichen für Glück, Mut und Ausdauer!'),
  makeAnimal('uw_oarfish', 'Riemenfisch', 'Ein', 'Der', 'legendary', 'plainsMid', 'walk', true, 1.18, 'Der sagenhafte silberne Riemenfisch mit roter Krone ist der längste Knochenfisch der Welt!')
];

// ============================================================================
// ILLUSTRATED BACKDROP SVGs FOR THE NEW CLIMATE ZONES
// (Savanna uses its existing handcrafted SVG in index.html)
// ============================================================================

export const THEME_BACKDROPS = {
  underwater: `
    <defs>
      <linearGradient id="uw-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2BB5D6"/>
        <stop offset="35%" stop-color="#1782B0"/>
        <stop offset="72%" stop-color="#0E5685"/>
        <stop offset="100%" stop-color="#08365C"/>
      </linearGradient>
      <linearGradient id="uw-sand" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E6CE9E"/>
        <stop offset="60%" stop-color="#D1B47E"/>
        <stop offset="100%" stop-color="#B8965E"/>
      </linearGradient>
    </defs>
    <rect width="1440" height="540" fill="url(#uw-water)"/>
    <!-- Rippling sunlit surface & underwater god rays -->
    <path d="M0 24 Q180 6 360 24 T720 24 T1080 24 T1440 24 L1440 0 L0 0Z" fill="#9CF2FC" opacity="0.48"/>
    <polygon points="240,0 380,0 560,440 340,440" fill="#8AEBF8" opacity="0.14"/>
    <polygon points="740,0 890,0 1070,440 840,440" fill="#8AEBF8" opacity="0.16"/>
    <polygon points="1120,0 1240,0 1360,440 1190,440" fill="#8AEBF8" opacity="0.11"/>
    <!-- Distant silhouette school of tiny fish -->
    <g fill="#5CD2E8" opacity="0.32" class="cloud-drift-slow">
      <ellipse cx="520" cy="180" rx="12" ry="5"/><polygon points="508,180 500,174 500,186"/>
      <ellipse cx="552" cy="166" rx="10" ry="4"/><polygon points="542,166 535,161 535,171"/>
      <ellipse cx="568" cy="192" rx="11" ry="4.5"/><polygon points="557,192 550,187 550,197"/>
      <ellipse cx="600" cy="176" rx="9" ry="3.8"/><polygon points="591,176 585,172 585,180"/>
    </g>
    <!-- Rising sparkling bubbles -->
    <g fill="#D8FAFF" opacity="0.52">
      <circle cx="190" cy="280" r="7"/><circle cx="206" cy="232" r="4.5"/><circle cx="182" cy="184" r="9"/>
      <circle cx="1180" cy="296" r="8"/><circle cx="1198" cy="244" r="5"/><circle cx="1172" cy="192" r="6.5"/>
      <circle cx="720" cy="220" r="5.5"/><circle cx="736" cy="172" r="3.5"/>
    </g>
    <!-- Underwater rock arches & seagrass meadows -->
    <path d="M0 370 Q280 318 580 358 T1160 338 T1440 364 L1440 465 L0 465Z" fill="#0E4A73" opacity="0.72"/>
    <path d="M0 408 Q360 378 720 404 T1440 392 L1440 540 L0 540Z" fill="url(#uw-sand)"/>
    <!-- Left lush kelp forest & sea anemones -->
    <g>
      <path d="M96 420 Q80 342 104 268 Q120 218 98 172" stroke="#1F8A68" stroke-width="11" stroke-linecap="round" fill="none"/>
      <path d="M132 422 Q152 348 128 278 Q112 228 138 188" stroke="#2CA67D" stroke-width="10" stroke-linecap="round" fill="none"/>
      <path d="M168 420 Q154 360 172 302" stroke="#39BA8E" stroke-width="8" stroke-linecap="round" fill="none"/>
      <ellipse cx="222" cy="406" rx="34" ry="16" fill="#F27A68"/>
      <ellipse cx="268" cy="414" rx="24" ry="12" fill="#F7B844"/>
    </g>
    <!-- Right cozy sunken treasure chest & glowing pearl shells -->
    <g>
      <rect x="1116" y="388" width="76" height="44" rx="8" fill="#8C582B" stroke="#5A3616" stroke-width="3"/>
      <path d="M1112 392 Q1154 366 1196 392Z" fill="#A66A36" stroke="#5A3616" stroke-width="3"/>
      <rect x="1146" y="392" width="16" height="14" rx="3" fill="#FFD24C"/>
      <circle cx="1154" cy="399" r="2.6" fill="#5A3616"/>
      <ellipse cx="1264" cy="420" rx="26" ry="12" fill="#8D6ED6"/>
      <circle cx="1264" cy="415" r="5" fill="#FFFDF5"/>
    </g>
  `,

  arctic: `
    <defs>
      <linearGradient id="arc-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1E3C5C"/>
        <stop offset="38%" stop-color="#3D7094"/>
        <stop offset="72%" stop-color="#87BCD4"/>
        <stop offset="100%" stop-color="#D4EEF7"/>
      </linearGradient>
      <linearGradient id="arc-aurora" x1="0" y1="0" x2="1" y2="0.4">
        <stop offset="0%" stop-color="#5CF2B8" stop-opacity="0"/>
        <stop offset="28%" stop-color="#5CF2B8" stop-opacity="0.42"/>
        <stop offset="60%" stop-color="#7AE3F5" stop-opacity="0.38"/>
        <stop offset="85%" stop-color="#A69BFF" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="#A69BFF" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="arc-ice" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="60%" stop-color="#E2F2FA"/>
        <stop offset="100%" stop-color="#B9DDF0"/>
      </linearGradient>
      <linearGradient id="arc-water" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#3C87AC"/>
        <stop offset="50%" stop-color="#296A8E"/>
        <stop offset="100%" stop-color="#4A98BC"/>
      </linearGradient>
    </defs>
    <rect width="1440" height="540" fill="url(#arc-sky)"/>
    <!-- Gentle Northern Lights ribbon -->
    <path d="M80 155 Q340 85 620 145 T1180 120 Q1320 95 1440 130 L1440 215 Q1220 180 960 210 T380 190 Q200 220 80 185Z" fill="url(#arc-aurora)" class="cloud-drift-slow"/>
    <!-- Pale winter sun & stars -->
    <circle cx="960" cy="182" r="34" fill="#FFFDF2" opacity="0.88"/>
    <g fill="#FFFFFF" opacity="0.7">
      <circle cx="220" cy="112" r="2.2"/><circle cx="420" cy="96" r="1.8"/><circle cx="710" cy="108" r="2"/>
      <circle cx="1150" cy="92" r="2.2"/><circle cx="1310" cy="134" r="1.8"/>
    </g>
    <!-- Distant glaciers & icy peaks -->
    <path d="M0 310 L130 225 L240 278 L390 198 L530 282 L680 232 L820 280 L1020 205 L1180 268 L1310 220 L1440 270 L1440 360 L0 360Z" fill="#B5D8EB" opacity="0.85"/>
    <path d="M390 198 L455 245 L340 250Z M1020 205 L1088 250 L965 256Z M130 225 L182 260 L82 266Z" fill="#F2FAFE" opacity="0.9"/>
    <!-- Snow hills -->
    <path d="M0 332 Q320 296 660 326 T1440 318 L1440 540 L0 540Z" fill="url(#arc-ice)"/>
    <path d="M0 426 Q380 398 760 426 T1440 412 L1440 540 L0 540Z" fill="#D5ECF7" opacity="0.72"/>
    <!-- Arctic icy lagoon (right wateringHole zone) -->
    <ellipse cx="1155" cy="434" rx="205" ry="44" fill="#A6CEE3"/>
    <ellipse cx="1158" cy="432" rx="184" ry="34" fill="url(#arc-water)"/>
    <ellipse cx="1108" cy="428" rx="46" ry="11" fill="#F2FAFE" opacity="0.9"/>
    <ellipse cx="1238" cy="440" rx="34" ry="8" fill="#E8F6FC" opacity="0.85"/>
    <!-- Hero Iceberg / Glacial Arch (left acaciaTree zone) -->
    <g>
      <path d="M40 396 L112 224 L184 252 L248 206 L312 318 L344 396 Z" fill="#E9F7FD"/>
      <path d="M112 224 L168 396 L40 396 Z" fill="#C9E5F4"/>
      <path d="M248 206 L278 396 L344 396 L312 318 Z" fill="#B5D9EE"/>
    </g>
    <!-- Snow mounds & frost crystals -->
    <ellipse cx="86" cy="412" rx="54" ry="16" fill="#FFFFFF" opacity="0.85"/>
    <ellipse cx="1324" cy="466" rx="48" ry="14" fill="#FFFFFF" opacity="0.8"/>
  `,

  rainforest: `
    <defs>
      <linearGradient id="rf-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3E8269"/>
        <stop offset="42%" stop-color="#6CB18F"/>
        <stop offset="78%" stop-color="#A8DAB8"/>
        <stop offset="100%" stop-color="#D7F2D9"/>
      </linearGradient>
      <linearGradient id="rf-ground" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#4B8B47"/>
        <stop offset="55%" stop-color="#366E36"/>
        <stop offset="100%" stop-color="#255129"/>
      </linearGradient>
      <linearGradient id="rf-water" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#4EB3B0"/>
        <stop offset="50%" stop-color="#338F94"/>
        <stop offset="100%" stop-color="#5AC4BC"/>
      </linearGradient>
    </defs>
    <rect width="1440" height="540" fill="url(#rf-sky)"/>
    <!-- Golden sunbeams through jungle mist -->
    <polygon points="840,0 980,0 1120,380 900,380" fill="#FFF7C8" opacity="0.16"/>
    <polygon points="560,0 670,0 790,380 620,380" fill="#FFF7C8" opacity="0.12"/>
    <!-- Misty jungle hills -->
    <path d="M0 306 Q260 225 540 276 T1080 258 T1440 288 L1440 400 L0 400Z" fill="#43805B" opacity="0.72"/>
    <path d="M0 342 Q350 296 710 330 T1440 316 L1440 540 L0 540Z" fill="url(#rf-ground)"/>
    <!-- Waterfall feeding tropical river (right wateringHole zone) -->
    <path d="M1215 268 Q1230 345 1218 418 L1264 418 Q1272 345 1255 268Z" fill="#B5EFEF" opacity="0.65"/>
    <ellipse cx="1158" cy="434" rx="196" ry="38" fill="#2A5E3B" opacity="0.6"/>
    <ellipse cx="1158" cy="432" rx="174" ry="30" fill="url(#rf-water)"/>
    <ellipse cx="1238" cy="420" rx="34" ry="9" fill="#E3FAFA" opacity="0.75" class="water-shimmer"/>
    <!-- Giant Kapok Jungle Tree & Hanging Vines (left acaciaTree zone) -->
    <g>
      <path d="M138 408 C144 335 148 270 144 218 L188 218 C184 270 190 335 204 408Z" fill="#5A3D28"/>
      <ellipse cx="110" cy="204" rx="110" ry="42" fill="#2B6B38"/>
      <ellipse cx="220" cy="196" rx="115" ry="44" fill="#378244"/>
      <ellipse cx="168" cy="176" rx="95" ry="34" fill="#4D9C52"/>
      <!-- Hanging lianas -->
      <path d="M95 230 Q82 290 96 346 M260 226 Q278 282 262 342" stroke="#3D783B" stroke-width="4" stroke-linecap="round" fill="none"/>
    </g>
    <!-- Tropical broad leaves & colorful jungle flowers -->
    <g>
      <ellipse cx="78" cy="410" rx="44" ry="18" fill="#2C7038"/>
      <ellipse cx="1340" cy="460" rx="46" ry="18" fill="#2C7038"/>
      <circle cx="96" cy="402" r="7" fill="#FF6F61"/><circle cx="1325" cy="452" r="7" fill="#FFD166"/>
      <circle cx="62" cy="416" r="5.5" fill="#FFD166"/>
    </g>
  `,

  forest: `
    <defs>
      <linearGradient id="for-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#87B8D4"/>
        <stop offset="48%" stop-color="#BEDCE8"/>
        <stop offset="85%" stop-color="#E5F1DE"/>
        <stop offset="100%" stop-color="#F2F7E4"/>
      </linearGradient>
      <linearGradient id="for-meadow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7EA658"/>
        <stop offset="55%" stop-color="#618A42"/>
        <stop offset="100%" stop-color="#486E30"/>
      </linearGradient>
      <linearGradient id="for-stream" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#77B9CE"/>
        <stop offset="50%" stop-color="#559CB5"/>
        <stop offset="100%" stop-color="#88C7D8"/>
      </linearGradient>
    </defs>
    <rect width="1440" height="540" fill="url(#for-sky)"/>
    <circle cx="960" cy="186" r="38" fill="#FFF7D6" opacity="0.92"/>
    <g class="cloud-drift-slow" opacity="0.78">
      <path d="M290 176 Q315 154 352 162 Q382 142 422 158 Q448 158 458 178 L280 178Z" fill="#FFFFFF"/>
      <path d="M1060 166 Q1086 146 1122 154 Q1150 138 1190 152 Q1212 152 1222 170 L1050 170Z" fill="#FFFFFF"/>
    </g>
    <!-- Far pine ridges -->
    <path d="M0 318 Q280 264 580 298 T1160 286 T1440 306 L1440 400 L0 400Z" fill="#6F9462" opacity="0.72"/>
    <!-- Distant fir silhouettes -->
    <g fill="#4E7346" opacity="0.78">
      <polygon points="440,300 462,235 484,300"/>
      <polygon points="478,302 504,220 530,302"/>
      <polygon points="865,296 890,222 915,296"/>
      <polygon points="906,298 928,240 950,298"/>
      <polygon points="1290,312 1320,218 1350,312"/>
    </g>
    <!-- Rolling woodland meadow -->
    <path d="M0 342 Q350 314 700 338 T1440 328 L1440 540 L0 540Z" fill="url(#for-meadow)"/>
    <path d="M0 444 Q380 420 760 446 T1440 434 L1440 540 L0 540Z" fill="#537A37" opacity="0.55"/>
    <!-- Clear forest pond (right wateringHole zone) -->
    <ellipse cx="1158" cy="434" rx="192" ry="38" fill="#5B7842" opacity="0.55"/>
    <ellipse cx="1158" cy="432" rx="172" ry="30" fill="url(#for-stream)"/>
    <ellipse cx="1136" cy="426" rx="88" ry="10" fill="#CBEBF4" opacity="0.45" class="water-shimmer"/>
    <!-- Hero Oak Tree (left acaciaTree zone) -->
    <g>
      <ellipse cx="176" cy="396" rx="112" ry="16" fill="#3B5926" opacity="0.32"/>
      <path d="M150 396 C156 340 158 290 152 246 L194 246 C188 290 192 340 202 396Z" fill="#6E4B2E"/>
      <circle cx="118" cy="222" r="56" fill="#4E7D3A"/>
      <circle cx="178" cy="192" r="68" fill="#5E9144"/>
      <circle cx="242" cy="226" r="54" fill="#4E7D3A"/>
      <circle cx="174" cy="182" r="46" fill="#77AD53" opacity="0.55"/>
    </g>
    <!-- Cute woodland ferns & red-cap toadstools -->
    <g>
      <rect x="82" y="408" width="6" height="10" rx="2" fill="#FFF4E0"/>
      <path d="M74 410 Q85 397 96 410Z" fill="#D94B3D"/>
      <circle cx="82" cy="405" r="1.5" fill="#FFFFFF"/><circle cx="89" cy="406" r="1.5" fill="#FFFFFF"/>
    </g>
  `,

  desert: `
    <defs>
      <linearGradient id="des-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D97E4A"/>
        <stop offset="36%" stop-color="#F0A565"/>
        <stop offset="72%" stop-color="#FAD08E"/>
        <stop offset="100%" stop-color="#FCE4B4"/>
      </linearGradient>
      <linearGradient id="des-dune-far" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E6A662"/>
        <stop offset="100%" stop-color="#D48B48"/>
      </linearGradient>
      <linearGradient id="des-dune-front" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#EDB570"/>
        <stop offset="55%" stop-color="#DC9952"/>
        <stop offset="100%" stop-color="#C7813C"/>
      </linearGradient>
      <linearGradient id="des-oasis" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#54B5BA"/>
        <stop offset="50%" stop-color="#3A96A1"/>
        <stop offset="100%" stop-color="#6DC7C7"/>
      </linearGradient>
    </defs>
    <rect width="1440" height="540" fill="url(#des-sky)"/>
    <circle cx="940" cy="196" r="128" fill="url(#sun-glow)" class="sun-pulse"/>
    <circle cx="940" cy="196" r="44" fill="#FFF8E0" opacity="0.96"/>
    <!-- Red sandstone mesas -->
    <path d="M40 318 L92 246 L210 246 L256 318 Z M720 310 L768 236 L888 236 L934 310 Z" fill="#C9774A" opacity="0.72"/>
    <!-- Sweeping golden dunes -->
    <path d="M0 326 Q280 264 580 314 T1180 296 T1440 320 L1440 430 L0 430Z" fill="url(#des-dune-far)"/>
    <path d="M0 356 Q340 316 690 350 T1440 338 L1440 540 L0 540Z" fill="url(#des-dune-front)"/>
    <!-- Shimmering Desert Oasis (right wateringHole zone) -->
    <ellipse cx="1158" cy="434" rx="194" ry="38" fill="#8FA855" opacity="0.58"/>
    <ellipse cx="1158" cy="432" rx="170" ry="30" fill="url(#des-oasis)"/>
    <ellipse cx="1136" cy="426" rx="84" ry="10" fill="#B8F0F0" opacity="0.48" class="water-shimmer"/>
    <!-- Hero Date Palms & Desert Rock (left acaciaTree zone) -->
    <g>
      <path d="M168 396 Q156 310 176 232" stroke="#8A5D36" stroke-width="14" stroke-linecap="round" fill="none"/>
      <path d="M176 232 Q122 206 86 242 M176 232 Q144 186 112 194 M176 232 Q226 190 268 228 M176 232 Q216 226 248 264" stroke="#4D843C" stroke-width="14" stroke-linecap="round" fill="none"/>
      <!-- Saguaro cactus silhouette -->
      <path d="M1344 374 V268 M1344 326 H1320 V294 M1344 312 H1368 V284" stroke="#538243" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    </g>
  `,

  ocean: `
    <defs>
      <linearGradient id="oc-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3DBED1"/>
        <stop offset="38%" stop-color="#2297B8"/>
        <stop offset="76%" stop-color="#156E96"/>
        <stop offset="100%" stop-color="#0E4F74"/>
      </linearGradient>
      <linearGradient id="oc-sand" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#EED5A4"/>
        <stop offset="55%" stop-color="#DEC08A"/>
        <stop offset="100%" stop-color="#C8A56D"/>
      </linearGradient>
    </defs>
    <rect width="1440" height="540" fill="url(#oc-water)"/>
    <!-- Sunlit surface shimmer & underwater light rays -->
    <ellipse cx="720" cy="18" rx="680" ry="38" fill="#B5F5FA" opacity="0.34"/>
    <polygon points="320,0 440,0 590,420 410,420" fill="#A6F0FA" opacity="0.14"/>
    <polygon points="820,0 950,0 1100,420 900,420" fill="#A6F0FA" opacity="0.16"/>
    <!-- Gentle rising bubbles -->
    <g fill="#DDF9FC" opacity="0.45">
      <circle cx="240" cy="260" r="6"/><circle cx="255" cy="215" r="4"/><circle cx="234" cy="176" r="8"/>
      <circle cx="1140" cy="290" r="7"/><circle cx="1162" cy="242" r="4.5"/><circle cx="1146" cy="196" r="6"/>
      <circle cx="710" cy="230" r="5"/>
    </g>
    <!-- Distant coral reef ridges -->
    <path d="M0 364 Q260 318 540 352 T1120 338 T1440 356 L1440 460 L0 460Z" fill="#176186" opacity="0.7"/>
    <!-- Sandy seafloor -->
    <path d="M0 404 Q360 374 720 400 T1440 388 L1440 540 L0 540Z" fill="url(#oc-sand)"/>
    <!-- Hero Coral Garden & Kelp (left acaciaTree zone) -->
    <g>
      <path d="M110 410 Q96 340 116 276 Q130 232 112 192" stroke="#2D8F68" stroke-width="10" stroke-linecap="round" fill="none"/>
      <path d="M142 414 Q158 346 138 286 Q126 244 148 206" stroke="#3AA87B" stroke-width="9" stroke-linecap="round" fill="none"/>
      <!-- Pink & orange branching coral -->
      <path d="M196 410 V336 M196 368 Q170 352 164 326 M196 356 Q226 342 232 316" stroke="#F0736E" stroke-width="13" stroke-linecap="round" fill="none"/>
      <ellipse cx="254" cy="402" rx="34" ry="18" fill="#F2A541"/>
    </g>
    <!-- Right Reef Arch & Anemones (right wateringHole zone) -->
    <g>
      <path d="M1040 426 Q1160 358 1288 426" stroke="#3688A8" stroke-width="18" stroke-linecap="round" fill="none" opacity="0.65"/>
      <path d="M1292 418 V352 M1292 382 Q1268 368 1264 344 M1292 374 Q1318 362 1322 338" stroke="#E86FA0" stroke-width="11" stroke-linecap="round" fill="none"/>
      <ellipse cx="1032" cy="422" rx="28" ry="14" fill="#9A72D1"/>
    </g>
  `
};

// ============================================================================
// UNIFIED THEMES REGISTRY (6 Climate Zones × 30 Animals = 180 Animals)
// ============================================================================

export const THEMES = [
  {
    id: 'savanna',
    name: 'Savanne',
    shortName: 'Savanne',
    icon: '🦁',
    locationLabel: 'in der Savanne',
    destinationLabel: 'in deine Savanne',
    scoreboardTitle: 'Savannen-Scoreboard',
    guideTitle: 'Mein Savannen-Tierbuch',
    animals: SAVANNA_ANIMALS
  },
  {
    id: 'arctic',
    name: 'Arktis & Polarwelt',
    shortName: 'Arktis',
    icon: '❄️',
    locationLabel: 'in der Arktis',
    destinationLabel: 'in deine Arktis',
    scoreboardTitle: 'Arktis-Scoreboard',
    guideTitle: 'Mein Arktis-Tierbuch',
    animals: ARCTIC_ANIMALS
  },
  {
    id: 'rainforest',
    name: 'Regenwald',
    shortName: 'Regenwald',
    icon: '🌴',
    locationLabel: 'im Regenwald',
    destinationLabel: 'in deinen Regenwald',
    scoreboardTitle: 'Regenwald-Scoreboard',
    guideTitle: 'Mein Regenwald-Tierbuch',
    animals: RAINFOREST_ANIMALS
  },
  {
    id: 'forest',
    name: 'Heimischer Wald',
    shortName: 'Wald',
    icon: '🌲',
    locationLabel: 'im Wald',
    destinationLabel: 'in deinen Wald',
    scoreboardTitle: 'Wald-Scoreboard',
    guideTitle: 'Mein Wald-Tierbuch',
    animals: FOREST_ANIMALS
  },
  {
    id: 'desert',
    name: 'Wüste & Oase',
    shortName: 'Wüste',
    icon: '🏜️',
    locationLabel: 'in der Wüste',
    destinationLabel: 'in deine Wüste',
    scoreboardTitle: 'Wüsten-Scoreboard',
    guideTitle: 'Mein Wüsten-Tierbuch',
    animals: DESERT_ANIMALS
  },
  {
    id: 'ocean',
    name: 'Korallenriff & Ozean',
    shortName: 'Ozean',
    icon: '🪸',
    locationLabel: 'im Korallenriff',
    destinationLabel: 'in dein Korallenriff',
    scoreboardTitle: 'Ozean-Scoreboard',
    guideTitle: 'Mein Ozean-Tierbuch',
    animals: OCEAN_ANIMALS
  },
  {
    id: 'underwater',
    name: 'Unterwasserwelt (30 Fische)',
    shortName: 'Unterwasser',
    icon: '🐠',
    locationLabel: 'in der Unterwasserwelt',
    destinationLabel: 'in deine Unterwasserwelt',
    scoreboardTitle: 'Unterwasser-Scoreboard (30 Fische)',
    guideTitle: 'Mein Fisch-Tierbuch',
    animals: UNDERWATER_FISH
  }
];

export const THEMES_BY_ID = Object.fromEntries(THEMES.map(t => [t.id, t]));
export const ALL_ANIMALS = THEMES.flatMap(t => t.animals);
export const ALL_ANIMALS_BY_ID = Object.fromEntries(ALL_ANIMALS.map(a => [a.id, a]));

export function getThemeById(themeId) {
  return THEMES_BY_ID[themeId] || THEMES_BY_ID.savanna;
}
