/**
 * 6 Climate Zone Themes for Savannen-Wörter (Shy Safari Spelling Practice):
 *   1. savanna    — Savanne (30 animals from data.js)
 *   2. arctic     — Arktis & Polarwelt (30 animals)
 *   3. rainforest — Tropischer Regenwald (30 animals)
 *   4. forest     — Heimischer Wald (30 animals)
 *   5. desert     — Wüste & Oase (30 animals)
 *   6. ocean      — Korallenriff & Ozean (30 animals)
 *   7. underwater — Unterwasserwelt (30 Fische)
 *   8. aquarium   — Aquarium (30 Aquarienfische & -bewohner)
 * Total: 240 unique unlockable animals across 4 rarity tiers (11/9/6/4 per theme).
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
// 8. AQUARIUM — 30 TYPISCHE AQUARIENFISCHE & -BEWOHNER (11 / 9 / 6 / 4)
// ============================================================================
const AQUARIUM_FISH = [
  // Häufig (11)
  makeAnimal('aq_platy', 'Platy', 'Ein', 'Der', 'common', 'plainsFront', 'walk', true, 0.8, 'Platys sind kleine, friedliche Fische in Orange, Rot oder Gelb – perfekt für Anfänger!'),
  makeAnimal('aq_molly', 'Black Molly', 'Ein', 'Der', 'common', 'plainsMid', 'walk', true, 0.84, 'Der samtschwarze Black Molly zupft am liebsten kleine Algen von Steinen und Blättern.'),
  makeAnimal('aq_swordtail', 'Schwertträger', 'Ein', 'Der', 'common', 'plainsMid', 'walk', true, 0.88, 'Das Männchen vom Schwertträger hat eine lange Schwanzspitze wie ein kleines Schwert!'),
  makeAnimal('aq_zebradanio', 'Zebrabärbling', 'Ein', 'Der', 'common', 'acaciaTree', 'walk', true, 0.78, 'Zebrabärblinge sind blau-weiß gestreift und flitzen am liebsten in Gruppen herum.'),
  makeAnimal('aq_corydoras', 'Panzerwels', 'Ein', 'Der', 'common', 'burrowFront', 'walk', true, 0.8, 'Panzerwelse wühlen mit ihren Barteln im Kies und zwinkern dabei manchmal mit den Augen!'),
  makeAnimal('aq_redneon', 'Roter Neon', 'Ein', 'Der', 'common', 'acaciaTree', 'walk', true, 0.76, 'Beim Roten Neon leuchtet der ganze Bauch rot und der Rücken glitzert blau.'),
  makeAnimal('aq_harlequin', 'Keilfleckbärbling', 'Ein', 'Der', 'common', 'plainsFront', 'walk', true, 0.8, 'Der Keilfleckbärbling trägt einen dunklen Fleck, der aussieht wie ein kleines Dreieck.'),
  makeAnimal('aq_whitecloud', 'Kardinälchen', 'Ein', 'Das', 'common', 'plainsFar', 'walk', true, 0.76, 'Das Kardinälchen mag es kühl und hat rote Flossen mit hübschen weißen Rändern.'),
  makeAnimal('aq_tigerbarb', 'Sumatrabarbe', 'Eine', 'Die', 'common', 'plainsMid', 'walk', true, 0.82, 'Die Sumatrabarbe hat vier schwarze Streifen – wie ein kleiner Tiger im Wasser!'),
  makeAnimal('aq_applesnail', 'Apfelschnecke', 'Eine', 'Die', 'common', 'burrowFront', 'pop', false, 0.78, 'Die Apfelschnecke atmet mit einem kleinen Rüssel, den sie wie einen Schnorchel nach oben streckt.'),
  makeAnimal('aq_amanoshrimp', 'Amanogarnele', 'Eine', 'Die', 'common', 'burrowFront', 'walk', true, 0.74, 'Die fleißige Amanogarnele putzt den ganzen Tag Algen von Pflanzen und Steinen.'),

  // Ungewöhnlich (9)
  makeAnimal('aq_gourami', 'Fadenfisch', 'Ein', 'Der', 'uncommon', 'plainsMid', 'walk', true, 0.9, 'Der Fadenfisch tastet mit seinen langen, dünnen Bauchflossen wie mit Fühlern.'),
  makeAnimal('aq_pleco', 'Antennenwels', 'Ein', 'Der', 'uncommon', 'burrowFront', 'walk', true, 0.88, 'Der Antennenwels saugt sich mit seinem Maul an der Scheibe fest und raspelt Algen ab.'),
  makeAnimal('aq_clownloach', 'Prachtschmerle', 'Eine', 'Die', 'uncommon', 'burrowFront', 'walk', true, 0.88, 'Die Prachtschmerle legt sich zum Schlafen manchmal einfach auf die Seite!'),
  makeAnimal('aq_siamesealgae', 'Rüsselbarbe', 'Eine', 'Die', 'uncommon', 'plainsFront', 'walk', true, 0.86, 'Die Rüsselbarbe ist eine echte Putzhilfe und knabbert lästige Algen weg.'),
  makeAnimal('aq_ram', 'Schmetterlingsbuntbarsch', 'Ein', 'Der', 'uncommon', 'plainsFront', 'walk', true, 0.84, 'Der kleine Schmetterlingsbuntbarsch schimmert in allen Farben wie ein Schmetterling.'),
  makeAnimal('aq_congotetra', 'Kongosalmler', 'Ein', 'Der', 'uncommon', 'plainsFar', 'walk', true, 0.88, 'Der Kongosalmler glitzert im Licht in Gold, Blau und Orange wie ein Regenbogen.'),
  makeAnimal('aq_glowlight', 'Glühlichtsalmler', 'Ein', 'Der', 'uncommon', 'acaciaTree', 'walk', true, 0.76, 'Der Glühlichtsalmler hat einen leuchtend orangen Streifen – wie ein kleines Licht!'),
  makeAnimal('aq_hatchetfish', 'Beilbauchfisch', 'Ein', 'Der', 'uncommon', 'acaciaTree', 'walk', true, 0.8, 'Der Beilbauchfisch schwimmt direkt unter der Wasseroberfläche und kann sogar springen.'),
  makeAnimal('aq_redtail', 'Feuerschwanz', 'Ein', 'Der', 'uncommon', 'plainsMid', 'walk', true, 0.88, 'Der schwarze Feuerschwanz hat eine knallrote Schwanzflosse und verteidigt sein Revier.'),

  // Selten (6)
  makeAnimal('aq_malawi', 'Malawibuntbarsch', 'Ein', 'Der', 'rare', 'plainsMid', 'walk', true, 0.92, 'Malawibuntbarsche kommen aus einem riesigen See in Afrika und leuchten blau und gelb.'),
  makeAnimal('aq_kribensis', 'Purpurprachtbarsch', 'Ein', 'Der', 'rare', 'plainsFront', 'walk', true, 0.88, 'Purpurprachtbarsche passen gut auf ihre Babys auf und führen sie in einer Gruppe herum.'),
  makeAnimal('aq_peapuffer', 'Erbsenkugelfisch', 'Ein', 'Der', 'rare', 'plainsFront', 'walk', true, 0.72, 'Der Erbsenkugelfisch ist nur so groß wie eine Erbse und frisst gern kleine Schnecken.'),
  makeAnimal('aq_axolotl', 'Axolotl', 'Ein', 'Der', 'rare', 'burrowFront', 'walk', true, 0.9, 'Der Axolotl ist kein Fisch, sondern ein Lurch – und er lächelt fast immer!'),
  makeAnimal('aq_elephantnose', 'Elefantenrüsselfisch', 'Ein', 'Der', 'rare', 'plainsFar', 'walk', true, 0.94, 'Mit seinem langen Kinn-Rüssel spürt der Elefantenrüsselfisch Futter sogar im Dunkeln.'),
  makeAnimal('aq_crystalshrimp', 'Kristallgarnele', 'Eine', 'Die', 'rare', 'burrowFront', 'walk', true, 0.72, 'Die Kristallgarnele ist rot-weiß gemustert und sieht aus wie ein kleines Bonbon.'),

  // Sehr selten (4)
  makeAnimal('aq_arowana', 'Roter Arowana', 'Ein', 'Der', 'legendary', 'plainsFar', 'walk', true, 1.14, 'Der Rote Arowana glänzt wie ein Drache und kann aus dem Wasser springen, um Insekten zu fangen!'),
  makeAnimal('aq_royaldiscus', 'Königsdiskus', 'Ein', 'Der', 'legendary', 'plainsMid', 'walk', true, 1.0, 'Der Königsdiskus gilt als König im Aquarium – er füttert seine Babys mit einer Art Hautmilch!'),
  makeAnimal('aq_halfmoon', 'Halbmond-Kampffisch', 'Ein', 'Der', 'legendary', 'plainsFront', 'walk', true, 0.98, 'Wenn der Halbmond-Kampffisch seine Schwanzflosse ausbreitet, sieht sie aus wie ein halber Mond.'),
  makeAnimal('aq_zebrapleco', 'Zebrawels', 'Ein', 'Der', 'legendary', 'burrowFront', 'walk', true, 0.92, 'Der seltene Zebrawels ist schwarz-weiß gestreift wie ein Zebra und lebt in einem Fluss in Brasilien.')
];

// ============================================================================
// ILLUSTRATED BACKDROP SVGs FOR THE NEW CLIMATE ZONES
// (Savanna uses its existing handcrafted SVG in index.html)
// ============================================================================

export const THEME_BACKDROPS = {
  aquarium: `
    <defs>
      <linearGradient id="aq-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#8FE3EE"/>
        <stop offset="40%" stop-color="#4FC1D6"/>
        <stop offset="80%" stop-color="#2896B4"/>
        <stop offset="100%" stop-color="#1C7898"/>
      </linearGradient>
      <linearGradient id="aq-gravel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E2D2B4"/>
        <stop offset="100%" stop-color="#B89C74"/>
      </linearGradient>
      <linearGradient id="aq-wood" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#6B4428"/>
        <stop offset="100%" stop-color="#8E5E38"/>
      </linearGradient>
      <linearGradient id="aq-glass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="1440" height="540" fill="url(#aq-water)"/>
    <!-- Back wall background plants (soft, blurred look) -->
    <g fill="#2E9C8A" opacity="0.35" class="plant-sway-slow">
      <path d="M90 420 Q70 300 110 200 Q120 300 130 420Z"/>
      <path d="M470 420 Q450 320 490 240 Q500 320 510 420Z"/>
      <path d="M860 420 Q840 300 880 210 Q892 300 900 420Z"/>
      <path d="M1210 420 Q1190 320 1230 230 Q1240 320 1250 420Z"/>
    </g>
    <!-- Aquarium lamp bar & water surface line -->
    <rect x="0" y="0" width="1440" height="18" fill="#2F3B45"/>
    <rect x="40" y="18" width="1360" height="6" fill="#FFF6C8" opacity="0.8"/>
    <path d="M0 40 Q120 32 240 40 T480 40 T720 40 T960 40 T1200 40 T1440 40" stroke="#E6FBFF" stroke-width="4" fill="none" opacity="0.7" class="water-shimmer"/>
    <polygon points="160,24 300,24 420,430 220,430" fill="#FFFBE0" opacity="0.1"/>
    <polygon points="640,24 780,24 900,430 700,430" fill="#FFFBE0" opacity="0.12"/>
    <polygon points="1080,24 1200,24 1300,430 1130,430" fill="#FFFBE0" opacity="0.09"/>

    <!-- Colorful gravel floor -->
    <path d="M0 418 Q360 404 720 414 T1440 408 L1440 540 L0 540Z" fill="url(#aq-gravel)"/>
    <g opacity="0.85">
      <circle cx="60" cy="452" r="5" fill="#F2A65A"/><circle cx="140" cy="470" r="4" fill="#6CC3E0"/><circle cx="230" cy="448" r="4.5" fill="#F0E6D2"/>
      <circle cx="320" cy="486" r="5" fill="#E97A7A"/><circle cx="410" cy="458" r="4" fill="#8FD18A"/><circle cx="520" cy="478" r="5" fill="#F2A65A"/>
      <circle cx="610" cy="452" r="4" fill="#6CC3E0"/><circle cx="700" cy="494" r="5" fill="#F0E6D2"/><circle cx="800" cy="462" r="4.5" fill="#E97A7A"/>
      <circle cx="890" cy="484" r="4" fill="#8FD18A"/><circle cx="980" cy="454" r="5" fill="#F2A65A"/><circle cx="1070" cy="476" r="4" fill="#6CC3E0"/>
      <circle cx="1160" cy="456" r="4.5" fill="#F0E6D2"/><circle cx="1250" cy="490" r="5" fill="#E97A7A"/><circle cx="1340" cy="462" r="4" fill="#8FD18A"/>
      <circle cx="1410" cy="482" r="4.5" fill="#F2A65A"/><circle cx="180" cy="508" r="4" fill="#E97A7A"/><circle cx="460" cy="512" r="4.5" fill="#6CC3E0"/>
      <circle cx="760" cy="516" r="4" fill="#F2A65A"/><circle cx="1020" cy="510" r="4.5" fill="#8FD18A"/><circle cx="1300" cy="518" r="4" fill="#F0E6D2"/>
    </g>

    <!-- Aquarium rocks (Lochgestein & smooth river stones) -->
    <g class="scenery-rocks">
      <path d="M250 432 Q262 370 312 362 Q360 358 380 404 L388 432 Z" fill="#8A8F96"/>
      <path d="M266 392 Q296 368 336 372 Q320 386 266 392 Z" fill="#A9AEB5" opacity="0.8"/>
      <circle cx="300" cy="400" r="6" fill="#6E737A"/><circle cx="336" cy="388" r="4.5" fill="#6E737A"/><circle cx="352" cy="412" r="5" fill="#6E737A"/>
      <ellipse cx="398" cy="430" rx="24" ry="11" fill="#9A9FA6"/>
      <path d="M940 434 Q956 388 1000 384 Q1046 382 1062 434 Z" fill="#7D8289"/>
      <path d="M958 400 Q992 384 1030 392 Q1000 402 958 400 Z" fill="#A2A7AE" opacity="0.75"/>
      <ellipse cx="1076" cy="434" rx="20" ry="9" fill="#8F949B"/>
      <ellipse cx="640" cy="438" rx="30" ry="12" fill="#9096A0"/>
      <ellipse cx="672" cy="442" rx="18" ry="8" fill="#B0B5BC"/>
    </g>

    <!-- Driftwood root (Moorkienwurzel) with Java fern -->
    <g>
      <path d="M440 436 Q470 380 540 372 Q600 366 640 330 Q660 316 676 324 Q650 350 620 380 Q600 404 600 436 Z" fill="url(#aq-wood)"/>
      <path d="M540 374 Q520 330 486 300 M582 368 Q590 320 620 290" stroke="#6B4428" stroke-width="9" stroke-linecap="round" fill="none"/>
      <g class="plant-sway-slow" fill="#3F9E4E">
        <path d="M486 302 Q470 270 480 244 Q496 270 486 302Z"/>
        <path d="M488 304 Q506 276 528 268 Q516 294 488 304Z"/>
        <path d="M620 292 Q612 260 626 236 Q638 264 620 292Z"/>
        <path d="M622 294 Q646 272 668 270 Q652 292 622 294Z"/>
      </g>
    </g>

    <!-- Tall Vallisneria grass (left & right) -->
    <g class="kelp-sway">
      <path d="M40 440 Q30 340 48 220 M60 440 Q70 330 58 180 M80 440 Q72 350 90 240 M100 440 Q112 340 98 200 M120 440 Q112 360 128 260 M140 440 Q150 360 140 280" stroke="#3FAE5A" stroke-width="7" stroke-linecap="round" fill="none"/>
      <path d="M50 440 Q44 360 60 260 M110 440 Q120 350 112 250" stroke="#5CC772" stroke-width="5" stroke-linecap="round" fill="none"/>
    </g>
    <g class="kelp-sway">
      <path d="M1300 440 Q1290 340 1308 220 M1320 440 Q1330 330 1318 190 M1340 440 Q1332 350 1350 240 M1360 440 Q1372 340 1358 210 M1380 440 Q1372 360 1388 260 M1400 440 Q1410 360 1400 280 M1420 440 Q1412 350 1426 250" stroke="#3FAE5A" stroke-width="7" stroke-linecap="round" fill="none"/>
      <path d="M1310 440 Q1304 360 1320 260 M1370 440 Q1380 350 1372 250" stroke="#5CC772" stroke-width="5" stroke-linecap="round" fill="none"/>
    </g>

    <!-- Amazon sword plants (broad leaves) -->
    <g class="plant-sway-slow" fill="#2F8F45">
      <path d="M200 438 Q160 380 172 312 Q204 370 206 438Z"/>
      <path d="M206 438 Q214 360 250 316 Q246 384 212 438Z"/>
      <path d="M204 438 Q196 350 208 290 Q224 352 210 438Z" fill="#48A85A"/>
    </g>
    <g class="plant-sway-slow" fill="#2F8F45">
      <path d="M1150 438 Q1112 384 1122 318 Q1152 372 1156 438Z"/>
      <path d="M1156 438 Q1164 364 1198 322 Q1194 388 1162 438Z"/>
      <path d="M1154 438 Q1146 356 1158 296 Q1174 356 1160 438Z" fill="#48A85A"/>
    </g>
    <!-- Red Ludwigia stem plant -->
    <g class="kelp-sway">
      <path d="M760 438 Q752 380 764 320 M780 438 Q788 384 778 330" stroke="#7C4A2E" stroke-width="4" stroke-linecap="round" fill="none"/>
      <g fill="#D9583F">
        <ellipse cx="756" cy="410" rx="9" ry="4"/><ellipse cx="772" cy="404" rx="9" ry="4"/>
        <ellipse cx="760" cy="380" rx="9" ry="4"/><ellipse cx="776" cy="374" rx="9" ry="4"/>
        <ellipse cx="762" cy="350" rx="8" ry="3.6"/><ellipse cx="782" cy="346" rx="8" ry="3.6"/>
        <ellipse cx="764" cy="324" rx="7" ry="3.2"/><ellipse cx="780" cy="330" rx="7" ry="3.2"/>
      </g>
    </g>
    <!-- Carpet plants on the gravel -->
    <g class="grass-sway">
      <path d="M420 446 Q416 432 424 422 M432 446 Q436 430 430 420 M856 446 Q852 432 860 422 M868 446 Q872 430 866 420 M880 446 Q878 434 886 426 M1220 446 Q1216 432 1224 422 M1232 446 Q1236 430 1230 420" stroke="#6CCB64" stroke-width="4" stroke-linecap="round" fill="none"/>
    </g>

    <!-- Little castle decoration -->
    <g>
      <rect x="1000" y="352" width="60" height="70" fill="#C9B8A2" stroke="#8D7B66" stroke-width="2.5"/>
      <rect x="988" y="330" width="22" height="92" fill="#D6C6B0" stroke="#8D7B66" stroke-width="2.5"/>
      <rect x="1050" y="330" width="22" height="92" fill="#D6C6B0" stroke="#8D7B66" stroke-width="2.5"/>
      <path d="M988 330 V322 H994 V330 M1000 330 V322 H1006 V330 M1050 330 V322 H1056 V330 M1062 330 V322 H1068 V330" stroke="#8D7B66" stroke-width="2.5" fill="#D6C6B0"/>
      <path d="M1018 422 V398 Q1030 384 1042 398 V422 Z" fill="#3A4A56"/>
      <rect x="994" y="346" width="10" height="12" rx="4" fill="#3A4A56"/><rect x="1056" y="346" width="10" height="12" rx="4" fill="#3A4A56"/>
      <path d="M999 322 V300 L1014 308 L999 314" stroke="#7A6A58" stroke-width="2" fill="#E86F5A"/>
    </g>

    <!-- Air stone with rising bubbles -->
    <ellipse cx="880" cy="436" rx="22" ry="8" fill="#6F7780"/>
    <g fill="#F2FDFF" opacity="0.75" class="aq-bubbles">
      <circle cx="880" cy="410" r="6"/><circle cx="872" cy="370" r="4.5"/><circle cx="888" cy="330" r="7"/>
      <circle cx="876" cy="280" r="5"/><circle cx="886" cy="230" r="6"/><circle cx="874" cy="180" r="4"/>
      <circle cx="884" cy="130" r="5.5"/><circle cx="878" cy="84" r="4.5"/>
    </g>
    <g fill="#F2FDFF" opacity="0.55" class="aq-bubbles aq-bubbles-late">
      <circle cx="892" cy="390" r="3.5"/><circle cx="866" cy="300" r="3"/><circle cx="894" cy="200" r="3.5"/><circle cx="868" cy="110" r="3"/>
    </g>

    <!-- Glass reflections & tank frame edges -->
    <rect x="0" y="0" width="14" height="540" fill="#2F3B45" opacity="0.55"/>
    <rect x="1426" y="0" width="14" height="540" fill="#2F3B45" opacity="0.55"/>
    <polygon points="60,40 150,40 70,520 20,520" fill="url(#aq-glass)" opacity="0.6"/>
    <polygon points="1260,40 1300,40 1240,520 1220,520" fill="url(#aq-glass)" opacity="0.4"/>
  `,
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
    <!-- Underwater rock arches & sandy floor -->
    <path d="M0 370 Q280 318 580 358 T1160 338 T1440 364 L1440 465 L0 465Z" fill="#0E4A73" opacity="0.72"/>
    <path d="M0 408 Q360 378 720 404 T1440 392 L1440 540 L0 540Z" fill="url(#uw-sand)"/>

    <!-- Seabed rock formations & mossy boulders -->
    <g class="scenery-rocks">
      <!-- Left reef outcrop -->
      <path d="M208 424 Q226 364 274 358 Q314 352 338 394 L350 424 Z" fill="#2A5B75"/>
      <path d="M224 388 Q254 360 296 366 Q304 374 282 384 Q248 386 224 388 Z" fill="#3D7B91" opacity="0.72"/>
      <ellipse cx="322" cy="422" rx="28" ry="13" fill="#214B63"/>
      <!-- Midground mossy stone arch & boulders -->
      <path d="M614 426 Q642 362 694 366 Q734 370 756 426 Z" fill="#24536C"/>
      <path d="M634 426 Q664 382 696 386 Q718 390 732 426 Z" fill="#0E5685" opacity="0.68"/>
      <path d="M634 386 Q668 362 710 370 Q704 379 634 386 Z" fill="#2F8E79" opacity="0.7"/>
      <ellipse cx="752" cy="426" rx="26" ry="12" fill="#2E647D"/>
      <!-- Right rocky shelf behind treasure chest -->
      <path d="M1042 424 Q1066 372 1118 370 Q1172 368 1222 388 L1246 426 Z" fill="#26546C"/>
      <path d="M1066 388 Q1112 370 1168 378 Q1142 390 1066 388 Z" fill="#3B7991" opacity="0.68"/>
    </g>

    <!-- Lush swaying kelp forests (left, mid-left & far right) -->
    <g class="kelp-sway">
      <path d="M56 436 Q42 356 64 276 Q80 220 58 168" stroke="#187358" stroke-width="11" stroke-linecap="round" fill="none"/>
      <path d="M56 350 Q30 338 26 318 M62 292 Q88 282 96 260 M60 232 Q36 220 34 198" stroke="#289C76" stroke-width="6.5" stroke-linecap="round" fill="none"/>
      <path d="M96 424 Q80 342 104 268 Q120 218 98 172" stroke="#1F8A68" stroke-width="11" stroke-linecap="round" fill="none"/>
      <path d="M96 340 Q122 328 128 306 M102 278 Q78 266 74 246" stroke="#30AD83" stroke-width="6" stroke-linecap="round" fill="none"/>
      <path d="M132 424 Q152 348 128 278 Q112 228 138 188" stroke="#2CA67D" stroke-width="10" stroke-linecap="round" fill="none"/>
      <path d="M168 424 Q154 360 172 302 Q184 260 168 232" stroke="#39BA8E" stroke-width="8.5" stroke-linecap="round" fill="none"/>
      <path d="M204 426 Q216 376 202 332" stroke="#2EA67D" stroke-width="7.5" stroke-linecap="round" fill="none"/>
    </g>
    <g class="kelp-sway">
      <path d="M372 428 Q358 372 378 320 Q390 284 374 252" stroke="#208C6A" stroke-width="9" stroke-linecap="round" fill="none"/>
      <path d="M406 430 Q420 378 402 332" stroke="#32B086" stroke-width="7.5" stroke-linecap="round" fill="none"/>
      <path d="M376 346 Q400 334 406 314 M372 300 Q348 288 346 270" stroke="#3BC095" stroke-width="5.5" stroke-linecap="round" fill="none"/>
    </g>
    <g class="kelp-sway">
      <path d="M1302 436 Q1286 358 1308 286 Q1322 232 1302 184" stroke="#1C8061" stroke-width="10.5" stroke-linecap="round" fill="none"/>
      <path d="M1340 438 Q1358 360 1334 290 Q1320 242 1344 198" stroke="#2CA67D" stroke-width="9.5" stroke-linecap="round" fill="none"/>
      <path d="M1382 440 Q1368 374 1388 314 Q1400 274 1384 242" stroke="#39BA8E" stroke-width="8.5" stroke-linecap="round" fill="none"/>
      <path d="M1304 338 Q1278 326 1274 306 M1340 318 Q1366 306 1370 286" stroke="#3BC095" stroke-width="6" stroke-linecap="round" fill="none"/>
    </g>

    <!-- Swaying seagrass meadows across the seafloor -->
    <g class="grass-sway">
      <path d="M292 438 Q284 406 296 382 M306 440 Q314 402 302 376 M320 442 Q328 412 318 390" stroke="#2FA37A" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M460 448 Q452 414 466 392 M474 448 Q484 410 472 384 M488 448 Q496 420 488 398 M512 452 Q504 422 518 398" stroke="#28946E" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M674 464 Q664 430 676 404 M690 464 Q702 428 690 400 M710 464 Q720 434 712 412" stroke="#34AF84" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M810 454 Q802 422 814 398 M826 454 Q836 418 824 392 M842 454 Q852 426 842 404 M864 452 Q874 422 864 400" stroke="#28946E" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M966 444 Q958 412 970 388 M982 444 Q992 408 980 382 M998 444 Q1008 416 998 396" stroke="#34AF84" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M1344 466 Q1336 434 1348 410 M1360 466 Q1370 430 1358 406 M1396 468 Q1406 434 1396 412" stroke="#2CA077" stroke-width="4.5" stroke-linecap="round" fill="none"/>
    </g>

    <!-- Colorful sea anemones & fan corals -->
    <g>
      <ellipse cx="222" cy="408" rx="34" ry="16" fill="#F27A68"/>
      <ellipse cx="268" cy="416" rx="24" ry="12" fill="#F7B844"/>
      <path d="M560 436 V390 M560 412 Q540 400 536 382 M560 406 Q582 394 586 376" stroke="#E86FA0" stroke-width="8" stroke-linecap="round" fill="none"/>
      <path d="M926 426 Q914 392 930 374 Q946 392 934 426" stroke="#FF926B" stroke-width="7" stroke-linecap="round" fill="none"/>
      <ellipse cx="1032" cy="422" rx="26" ry="12" fill="#F27A68"/>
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

    <!-- Snow-dusted dwarf Arctic spruce / pine clusters -->
    <g class="plant-sway-slow">
      <!-- Left ridge pines -->
      <rect x="330" y="330" width="7" height="18" fill="#52463E"/>
      <polygon points="310,332 333.5,274 357,332" fill="#2E5D66"/>
      <polygon points="320,300 333.5,274 347,300" fill="#F0FAFF"/>
      <rect x="364" y="336" width="6" height="16" fill="#52463E"/>
      <polygon points="348,338 367,292 386,338" fill="#356B75"/>
      <polygon points="356,314 367,292 378,314" fill="#F2FBFF"/>
      <!-- Center-right pines -->
      <rect x="706" y="326" width="7" height="18" fill="#52463E"/>
      <polygon points="688,328 709.5,272 731,328" fill="#2D5C66"/>
      <polygon points="698,298 709.5,272 721,298" fill="#F0FAFF"/>
      <rect x="734" y="332" width="6" height="14" fill="#52463E"/>
      <polygon points="719,334 737,290 755,334" fill="#376E78"/>
      <polygon points="727,310 737,290 747,310" fill="#F2FBFF"/>
      <!-- Right shore pines -->
      <rect x="1296" y="346" width="8" height="20" fill="#52463E"/>
      <polygon points="1272,348 1300,278 1328,348" fill="#295660"/>
      <polygon points="1285,310 1300,278 1315,310" fill="#F0FAFF"/>
      <rect x="1340" y="354" width="7" height="18" fill="#52463E"/>
      <polygon points="1320,356 1343.5,296 1367,356" fill="#336973"/>
      <polygon points="1331,322 1343.5,296 1356,322" fill="#F4FBFF"/>
    </g>

    <!-- Polar granite rocks & snow-capped boulders -->
    <g class="scenery-rocks">
      <!-- Left midground rock outcrop -->
      <path d="M358 398 Q376 352 422 350 Q456 348 470 398 Z" fill="#53687D"/>
      <path d="M372 370 Q398 348 440 354 Q432 364 372 370 Z" fill="#F4FBFF"/>
      <ellipse cx="458" cy="398" rx="22" ry="11" fill="#435669"/>
      <path d="M442 392 Q458 384 474 392 Z" fill="#EEF8FD"/>

      <!-- Center-right ridge boulders -->
      <path d="M846 392 Q866 352 908 352 Q942 354 956 392 Z" fill="#50657A"/>
      <path d="M862 368 Q892 348 930 356 Q924 366 862 368 Z" fill="#F2FAFE"/>
      <ellipse cx="836" cy="396" rx="20" ry="10" fill="#63788D"/>

      <!-- Foreground shoreline rocks -->
      <path d="M972 440 Q986 414 1014 416 Q1034 418 1038 440 Z" fill="#4B6075"/>
      <path d="M984 422 Q1004 412 1024 418 Z" fill="#F4FBFF"/>
      <path d="M1274 468 Q1290 436 1326 438 Q1350 440 1356 468 Z" fill="#4D6277"/>
      <path d="M1288 446 Q1312 434 1340 442 Z" fill="#F4FBFF"/>
    </g>

    <!-- Arctic icy lagoon (right wateringHole zone) -->
    <ellipse cx="1155" cy="434" rx="205" ry="44" fill="#A6CEE3"/>
    <ellipse cx="1158" cy="432" rx="184" ry="34" fill="url(#arc-water)"/>
    <ellipse cx="1108" cy="428" rx="46" ry="11" fill="#F2FAFE" opacity="0.9"/>
    <ellipse cx="1238" cy="440" rx="34" ry="8" fill="#E8F6FC" opacity="0.85"/>

    <!-- Frosted reeds poking through snow by the lagoon -->
    <g class="grass-sway">
      <path d="M966 446 Q962 418 960 398 M978 446 Q982 416 986 394 M990 444 Q996 422 1002 406" stroke="#6E95A0" stroke-width="2.8" stroke-linecap="round" fill="none"/>
      <path d="M1326 456 Q1322 428 1318 408 M1338 456 Q1344 424 1348 402 M1352 456 Q1358 432 1364 414" stroke="#6E95A0" stroke-width="2.8" stroke-linecap="round" fill="none"/>
    </g>

    <!-- Hero Iceberg / Glacial Arch (left acaciaTree zone) -->
    <g>
      <path d="M40 396 L112 224 L184 252 L248 206 L312 318 L344 396 Z" fill="#E9F7FD"/>
      <path d="M112 224 L168 396 L40 396 Z" fill="#C9E5F4"/>
      <path d="M248 206 L278 396 L344 396 L312 318 Z" fill="#B5D9EE"/>
    </g>

    <!-- Hardy tundra berry bushes & snow mounds -->
    <g>
      <ellipse cx="86" cy="412" rx="54" ry="16" fill="#FFFFFF" opacity="0.85"/>
      <ellipse cx="78" cy="414" rx="22" ry="10" fill="#4C7A74"/>
      <circle cx="70" cy="410" r="2.8" fill="#E05B5B"/><circle cx="86" cy="412" r="2.6" fill="#5CA4D6"/>
      <ellipse cx="236" cy="412" rx="20" ry="9" fill="#51807A"/>
      <circle cx="230" cy="408" r="2.5" fill="#E05B5B"/><circle cx="242" cy="410" r="2.4" fill="#5CA4D6"/>
      <ellipse cx="534" cy="442" rx="24" ry="10" fill="#4A7772"/>
      <circle cx="526" cy="438" r="2.6" fill="#E05B5B"/><circle cx="542" cy="440" r="2.6" fill="#5CA4D6"/>
      <ellipse cx="868" cy="448" rx="20" ry="9" fill="#53827B"/>
      <circle cx="862" cy="444" r="2.5" fill="#E05B5B"/>
      <ellipse cx="1324" cy="466" rx="48" ry="14" fill="#FFFFFF" opacity="0.8"/>
      <ellipse cx="1352" cy="472" rx="22" ry="10" fill="#487570"/>
      <circle cx="1344" cy="468" r="2.6" fill="#E05B5B"/><circle cx="1360" cy="470" r="2.4" fill="#5CA4D6"/>
    </g>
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
    <!-- Misty midground jungle palms -->
    <g opacity="0.62">
      <path d="M482 326 Q474 282 486 244" stroke="#366348" stroke-width="6" stroke-linecap="round" fill="none"/>
      <path d="M486 244 Q456 232 440 248 M486 244 Q472 218 456 222 M486 244 Q514 224 532 242 M486 244 Q508 240 520 258" stroke="#33754C" stroke-width="7" stroke-linecap="round" fill="none"/>
      <path d="M838 318 Q846 276 836 240" stroke="#366348" stroke-width="6" stroke-linecap="round" fill="none"/>
      <path d="M836 240 Q808 228 794 244 M836 240 Q824 214 810 218 M836 240 Q864 220 882 238" stroke="#33754C" stroke-width="7" stroke-linecap="round" fill="none"/>
    </g>
    <path d="M0 342 Q350 296 710 330 T1440 316 L1440 540 L0 540Z" fill="url(#rf-ground)"/>

    <!-- Waterfall feeding tropical river (right wateringHole zone) -->
    <path d="M1215 268 Q1230 345 1218 418 L1264 418 Q1272 345 1255 268Z" fill="#B5EFEF" opacity="0.65"/>
    <ellipse cx="1158" cy="434" rx="196" ry="38" fill="#2A5E3B" opacity="0.6"/>
    <ellipse cx="1158" cy="432" rx="174" ry="30" fill="url(#rf-water)"/>
    <ellipse cx="1238" cy="420" rx="34" ry="9" fill="#E3FAFA" opacity="0.75" class="water-shimmer"/>

    <!-- Floating lily pads & lotus blossoms -->
    <g>
      <ellipse cx="1046" cy="436" rx="16" ry="6" fill="#469948"/>
      <circle cx="1048" cy="432" r="4" fill="#FF8FA3"/>
      <ellipse cx="1112" cy="442" rx="19" ry="7" fill="#3D8A40"/>
      <ellipse cx="1192" cy="438" rx="15" ry="5.5" fill="#4BA14D"/>
      <circle cx="1194" cy="434" r="3.6" fill="#FFF0F3"/>
    </g>

    <!-- Moss-draped jungle boulders & river stones -->
    <g class="scenery-rocks">
      <!-- Mid-left mossy rock formation -->
      <path d="M366 408 Q384 360 428 358 Q462 356 476 408 Z" fill="#4C5950"/>
      <path d="M380 374 Q408 352 448 360 Q438 370 380 374 Z" fill="#4C9A46"/>
      <ellipse cx="464" cy="408" rx="22" ry="11" fill="#3D4A42"/>
      <ellipse cx="460" cy="401" rx="14" ry="4.5" fill="#52A34B"/>

      <!-- Waterfall base boulders -->
      <path d="M1170 422 Q1186 382 1218 384 Q1238 386 1244 422 Z" fill="#4B574F"/>
      <path d="M1180 392 Q1204 380 1228 388 Z" fill="#4C9A46"/>
      <path d="M1254 424 Q1270 386 1298 388 Q1314 392 1318 424 Z" fill="#3F4B43"/>
      <path d="M1264 394 Q1286 384 1304 392 Z" fill="#54A84D"/>

      <!-- Foreground stream stones -->
      <path d="M956 456 Q970 432 998 434 Q1018 436 1022 456 Z" fill="#525E55"/>
      <path d="M968 438 Q988 430 1008 436 Z" fill="#56A84E"/>
    </g>

    <!-- Giant Kapok Jungle Tree & Hanging Vines (left acaciaTree zone) -->
    <g>
      <path d="M138 408 C144 335 148 270 144 218 L188 218 C184 270 190 335 204 408Z" fill="#5A3D28"/>
      <ellipse cx="110" cy="204" rx="110" ry="42" fill="#2B6B38"/>
      <ellipse cx="220" cy="196" rx="115" ry="44" fill="#378244"/>
      <ellipse cx="168" cy="176" rx="95" ry="34" fill="#4D9C52"/>
      <!-- Hanging lianas -->
      <path d="M95 230 Q82 290 96 346 M260 226 Q278 282 262 342 M302 220 Q314 268 302 318" stroke="#3D783B" stroke-width="4" stroke-linecap="round" fill="none"/>
    </g>

    <!-- Right-side jungle palm & canopy cluster -->
    <g class="plant-sway-slow">
      <path d="M1368 424 Q1380 338 1356 246" stroke="#5E4029" stroke-width="12" stroke-linecap="round" fill="none"/>
      <path d="M1356 246 Q1306 218 1272 252 M1356 246 Q1322 198 1292 204 M1356 246 Q1398 202 1432 232 M1356 246 Q1396 238 1424 272" stroke="#2D7E3F" stroke-width="12" stroke-linecap="round" fill="none"/>
      <ellipse cx="1398" cy="206" rx="68" ry="26" fill="#286634"/>
    </g>

    <!-- Broad Monstera/banana leaves, arching ferns & colorful jungle flowers -->
    <g class="plant-sway-slow">
      <path d="M62 478 Q38 430 68 394 Q92 426 78 478 M76 478 Q106 436 138 416 Q132 456 92 478" fill="#2F7D3E"/>
      <path d="M292 486 Q272 444 300 416 Q320 444 308 486 M308 486 Q334 452 360 434 Q354 466 320 486" fill="#378C46"/>
      <path d="M642 496 Q622 456 648 426 Q668 454 656 496 M656 496 Q682 462 708 446 Q702 476 668 496" fill="#2B733A"/>
      <path d="M1336 492 Q1312 444 1344 412 Q1368 444 1352 492 M1352 492 Q1382 448 1412 428 Q1404 468 1364 492" fill="#2E7C3E"/>
    </g>
    <g>
      <ellipse cx="78" cy="410" rx="44" ry="18" fill="#2C7038"/>
      <ellipse cx="1340" cy="460" rx="46" ry="18" fill="#2C7038"/>
      <circle cx="96" cy="402" r="7" fill="#FF6F61"/><circle cx="1325" cy="452" r="7" fill="#FFD166"/>
      <circle cx="62" cy="416" r="5.5" fill="#FFD166"/>
      <circle cx="304" cy="442" r="6" fill="#FF6F61"/><circle cx="326" cy="452" r="5" fill="#E07BE0"/>
      <circle cx="654" cy="454" r="5.5" fill="#FFD166"/><circle cx="676" cy="466" r="5" fill="#FF6F61"/>
      <circle cx="1376" cy="448" r="6" fill="#E07BE0"/>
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

    <!-- Silver Birch Tree (mid-left) & Right spruce cluster -->
    <g class="plant-sway-slow">
      <rect x="330" y="250" width="12" height="122" rx="4" fill="#F2F0EA"/>
      <path d="M330 274 H338 M334 302 H342 M330 330 H337 M335 352 H342" stroke="#5A5854" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="322" cy="242" r="28" fill="#6DA34B"/>
      <circle cx="350" cy="236" r="26" fill="#7FB55B"/>
      <circle cx="336" cy="214" r="30" fill="#8CC266"/>
    </g>
    <g class="plant-sway-slow">
      <rect x="1324" y="318" width="10" height="46" fill="#63452C"/>
      <polygon points="1294,328 1329,254 1364,328" fill="#3D6B3B"/>
      <polygon points="1302,292 1329,232 1356,292" fill="#497D45"/>
      <rect x="1372" y="328" width="10" height="42" fill="#63452C"/>
      <polygon points="1346,336 1377,268 1408,336" fill="#376235"/>
      <polygon points="1354,304 1377,246 1400,304" fill="#467843"/>
    </g>

    <!-- Mossy woodland granite boulders & river rocks -->
    <g class="scenery-rocks">
      <!-- Boulders near oak tree roots -->
      <path d="M248 408 Q264 374 298 374 Q324 376 334 408 Z" fill="#787F76"/>
      <path d="M260 384 Q284 370 314 378 Q304 386 260 384 Z" fill="#5D9142"/>
      <ellipse cx="328" cy="408" rx="18" ry="9" fill="#616860"/>
      <!-- Mid-meadow mossy rock cluster -->
      <path d="M632 426 Q652 382 690 384 Q718 386 726 426 Z" fill="#7E847C"/>
      <path d="M648 394 Q676 378 708 388 Q700 398 648 394 Z" fill="#629947"/>
      <ellipse cx="624" cy="426" rx="16" ry="8" fill="#686F67"/>
      <!-- Pond shoreline rocks -->
      <path d="M972 442 Q986 416 1012 418 Q1030 420 1034 442 Z" fill="#767D75"/>
      <path d="M982 424 Q1002 414 1020 420 Z" fill="#5D9142"/>
      <path d="M1288 450 Q1302 426 1328 428 Q1344 430 1348 450 Z" fill="#6E756D"/>
    </g>

    <!-- Clear forest pond (right wateringHole zone) -->
    <ellipse cx="1158" cy="434" rx="192" ry="38" fill="#5B7842" opacity="0.55"/>
    <ellipse cx="1158" cy="432" rx="172" ry="30" fill="url(#for-stream)"/>
    <ellipse cx="1136" cy="426" rx="88" ry="10" fill="#CBEBF4" opacity="0.45" class="water-shimmer"/>
    <!-- Pond cattails & lily pads -->
    <g>
      <ellipse cx="1058" cy="438" rx="15" ry="5.5" fill="#4E8F43"/>
      <ellipse cx="1196" cy="442" rx="17" ry="6" fill="#44823A"/>
      <g class="plant-sway-slow">
        <path d="M998 446 Q994 416 990 394 M1010 446 Q1014 414 1018 390" stroke="#4D7834" stroke-width="2.8" stroke-linecap="round" fill="none"/>
        <ellipse cx="990" cy="394" rx="3.8" ry="8.5" fill="#6D4325"/>
        <ellipse cx="1018" cy="390" rx="3.8" ry="9" fill="#6D4325"/>
      </g>
    </g>

    <!-- Hero Oak Tree (left acaciaTree zone) -->
    <g>
      <ellipse cx="176" cy="396" rx="112" ry="16" fill="#3B5926" opacity="0.32"/>
      <path d="M150 396 C156 340 158 290 152 246 L194 246 C188 290 192 340 202 396Z" fill="#6E4B2E"/>
      <circle cx="118" cy="222" r="56" fill="#4E7D3A"/>
      <circle cx="178" cy="192" r="68" fill="#5E9144"/>
      <circle cx="242" cy="226" r="54" fill="#4E7D3A"/>
      <circle cx="174" cy="182" r="46" fill="#77AD53" opacity="0.55"/>
    </g>

    <!-- Woodland ferns, berry bushes, wildflowers & red-cap toadstools -->
    <g class="plant-sway-slow">
      <path d="M56 468 Q40 432 62 406 M58 468 Q76 436 86 414 M222 464 Q206 430 228 408 M224 464 Q242 436 254 416" stroke="#467A34" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M472 486 Q456 452 478 428 M474 486 Q492 456 504 436 M762 490 Q746 456 768 432 M764 490 Q782 460 794 440" stroke="#4C8239" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M1264 492 Q1248 456 1270 432 M1266 492 Q1284 460 1296 440 M1374 486 Q1358 448 1382 422 M1376 486 Q1396 452 1408 430" stroke="#3F702E" stroke-width="4.5" stroke-linecap="round" fill="none"/>
    </g>
    <g>
      <!-- Toadstools -->
      <rect x="82" y="408" width="6" height="10" rx="2" fill="#FFF4E0"/>
      <path d="M74 410 Q85 397 96 410Z" fill="#D94B3D"/>
      <circle cx="82" cy="405" r="1.5" fill="#FFFFFF"/><circle cx="89" cy="406" r="1.5" fill="#FFFFFF"/>
      <rect x="278" y="420" width="5" height="9" rx="2" fill="#FFF4E0"/>
      <path d="M271 422 Q280.5 411 290 422Z" fill="#D94B3D"/>
      <circle cx="278" cy="418" r="1.3" fill="#FFFFFF"/>
      <!-- Wildflowers (daisies, buttercups, bluebells) -->
      <circle cx="136" cy="458" r="4" fill="#FFFDF5"/><circle cx="152" cy="466" r="3.6" fill="#FFD166"/>
      <circle cx="426" cy="456" r="3.8" fill="#70B5F9"/><circle cx="442" cy="462" r="3.6" fill="#FFFDF5"/>
      <circle cx="584" cy="472" r="4" fill="#FFD166"/><circle cx="602" cy="466" r="3.5" fill="#FFFDF5"/>
      <circle cx="888" cy="466" r="3.8" fill="#70B5F9"/><circle cx="908" cy="472" r="4" fill="#FFD166"/>
      <circle cx="1340" cy="476" r="3.8" fill="#FFFDF5"/>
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

    <!-- Red-ochre sandstone boulders & desert arch -->
    <g class="scenery-rocks">
      <!-- Mid-left sandstone rock cluster -->
      <path d="M322 406 Q340 354 388 352 Q426 350 444 406 Z" fill="#B86B40"/>
      <path d="M338 370 Q368 348 412 356 Q400 368 338 370 Z" fill="#DC8F5A" opacity="0.74"/>
      <ellipse cx="436" cy="406" rx="22" ry="11" fill="#9E5631"/>

      <!-- Center-right sculpted desert arch / hoodoo -->
      <path d="M792 404 Q818 334 860 336 Q896 338 910 404 Z" fill="#B5683E"/>
      <path d="M820 404 Q842 362 862 364 Q878 366 888 404 Z" fill="#E6A866" opacity="0.82"/>
      <path d="M812 354 Q846 334 886 344 Q876 356 812 354 Z" fill="#DC8F5A" opacity="0.7"/>

      <!-- Foreground accent sandstone rocks -->
      <path d="M548 492 Q562 466 590 468 Q610 470 614 492 Z" fill="#A96038"/>
      <ellipse cx="576" cy="474" rx="14" ry="4" fill="#D58A55" opacity="0.65"/>
      <path d="M1252 496 Q1268 470 1298 472 Q1320 474 1326 496 Z" fill="#A65D36"/>
    </g>

    <!-- Shimmering Desert Oasis (right wateringHole zone) -->
    <ellipse cx="1158" cy="434" rx="194" ry="38" fill="#8FA855" opacity="0.58"/>
    <ellipse cx="1158" cy="432" rx="170" ry="30" fill="url(#des-oasis)"/>
    <ellipse cx="1136" cy="426" rx="84" ry="10" fill="#B8F0F0" opacity="0.48" class="water-shimmer"/>

    <!-- Oasis Date Palm Grove & reeds -->
    <g class="plant-sway-slow">
      <path d="M992 430 Q978 352 998 286" stroke="#855832" stroke-width="11" stroke-linecap="round" fill="none"/>
      <path d="M998 286 Q952 264 924 294 M998 286 Q970 248 946 254 M998 286 Q1040 250 1068 282 M998 286 Q1034 280 1054 310" stroke="#4D843C" stroke-width="11" stroke-linecap="round" fill="none"/>
      <path d="M1292 426 Q1306 356 1288 294" stroke="#7D522E" stroke-width="10" stroke-linecap="round" fill="none"/>
      <path d="M1288 294 Q1246 274 1222 302 M1288 294 Q1264 258 1242 264 M1288 294 Q1328 260 1354 290 M1288 294 Q1322 288 1340 314" stroke="#467A36" stroke-width="10" stroke-linecap="round" fill="none"/>
    </g>
    <g class="grass-sway">
      <path d="M1018 446 Q1014 422 1012 406 M1030 446 Q1034 420 1038 402 M1268 446 Q1264 422 1262 404 M1280 446 Q1286 420 1290 400" stroke="#628C43" stroke-width="3" stroke-linecap="round" fill="none"/>
    </g>

    <!-- Hero Date Palm & Saguaro Cacti -->
    <g>
      <path d="M168 396 Q156 310 176 232" stroke="#8A5D36" stroke-width="14" stroke-linecap="round" fill="none"/>
      <path d="M176 232 Q122 206 86 242 M176 232 Q144 186 112 194 M176 232 Q226 190 268 228 M176 232 Q216 226 248 264" stroke="#4D843C" stroke-width="14" stroke-linecap="round" fill="none"/>
      <!-- Saguaro cacti -->
      <path d="M1344 374 V268 M1344 326 H1320 V294 M1344 312 H1368 V284" stroke="#538243" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M420 398 V324 M420 364 H402 V340 M420 356 H438 V336" stroke="#4C7A3D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    </g>

    <!-- Flowering prickly-pear, barrel cacti, agave rosettes & dry desert grass -->
    <g>
      <!-- Prickly-pear clusters -->
      <ellipse cx="246" cy="412" rx="14" ry="18" fill="#5B8C46"/><ellipse cx="264" cy="404" rx="11" ry="14" fill="#679B50"/>
      <circle cx="246" cy="393" r="4" fill="#FF7B9C"/><circle cx="266" cy="390" r="3.5" fill="#FFD166"/>
      <ellipse cx="642" cy="442" rx="13" ry="17" fill="#5B8C46"/><ellipse cx="658" cy="434" rx="10" ry="13" fill="#679B50"/>
      <circle cx="642" cy="424" r="3.8" fill="#FFD166"/>
      <ellipse cx="910" cy="446" rx="12" ry="16" fill="#568542"/>
      <circle cx="910" cy="429" r="3.6" fill="#FF7B9C"/>
      <!-- Barrel cacti -->
      <ellipse cx="492" cy="434" rx="14" ry="13" fill="#4D7A3C"/><circle cx="492" cy="420" r="3.2" fill="#FFD166"/>
      <ellipse cx="1234" cy="480" rx="13" ry="12" fill="#4D7A3C"/><circle cx="1234" cy="467" r="3" fill="#FF7B9C"/>
      <!-- Agave rosette -->
      <path d="M114 432 Q94 406 82 418 Q100 422 110 434 M114 432 Q112 398 122 394 Q124 414 118 434 M118 432 Q136 406 150 416 Q132 424 122 434" fill="#5F8B52"/>
    </g>
    <g class="grass-sway">
      <path d="M62 492 Q68 464 76 492 M72 492 Q80 458 88 492" stroke="#A68C3F" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M358 486 Q364 460 372 486 M368 486 Q376 454 384 486" stroke="#A68C3F" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M746 496 Q752 468 760 496 M756 496 Q764 462 772 496" stroke="#A68C3F" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M1374 494 Q1380 466 1388 494 M1384 494 Q1392 460 1400 494" stroke="#A68C3F" stroke-width="3" stroke-linecap="round" fill="none"/>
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

    <!-- Layered limestone & volcanic reef rocks -->
    <g class="scenery-rocks">
      <path d="M156 418 Q182 360 238 358 Q282 356 308 416 Z" fill="#316178"/>
      <path d="M178 378 Q216 356 266 364 Q246 378 178 378 Z" fill="#4B8CA3" opacity="0.72"/>
      <path d="M590 422 Q616 368 662 368 Q700 368 720 422 Z" fill="#2A586E"/>
      <path d="M610 384 Q644 364 686 372 Q668 384 610 384 Z" fill="#3D7F96" opacity="0.7"/>
      <path d="M998 424 Q1022 374 1068 376 Q1104 378 1118 424 Z" fill="#2F6078"/>
      <path d="M1268 426 Q1290 374 1336 376 Q1362 378 1376 426 Z" fill="#285369"/>
    </g>

    <!-- Tall swaying kelp ribbons (left & far right) -->
    <g class="kelp-sway">
      <path d="M62 426 Q46 346 68 272 Q82 222 62 178" stroke="#228562" stroke-width="10.5" stroke-linecap="round" fill="none"/>
      <path d="M110 412 Q96 340 116 276 Q130 232 112 192" stroke="#2D8F68" stroke-width="10" stroke-linecap="round" fill="none"/>
      <path d="M142 414 Q158 346 138 286 Q126 244 148 206" stroke="#3AA87B" stroke-width="9" stroke-linecap="round" fill="none"/>
      <path d="M64 330 Q40 318 36 296 M112 288 Q138 276 144 256" stroke="#3DBB8D" stroke-width="5.5" stroke-linecap="round" fill="none"/>
    </g>
    <g class="kelp-sway">
      <path d="M1364 432 Q1348 358 1368 292 Q1382 246 1364 202" stroke="#228562" stroke-width="10" stroke-linecap="round" fill="none"/>
      <path d="M1402 436 Q1418 368 1398 308" stroke="#34A176" stroke-width="9" stroke-linecap="round" fill="none"/>
      <path d="M1366 324 Q1342 312 1338 292 M1400 344 Q1422 332 1426 312" stroke="#3DBB8D" stroke-width="5.5" stroke-linecap="round" fill="none"/>
    </g>

    <!-- Swaying seagrass beds across the reef floor -->
    <g class="grass-sway">
      <path d="M316 440 Q308 408 320 384 M332 440 Q342 404 330 378 M348 440 Q358 412 348 390" stroke="#2FA37A" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M448 444 Q440 412 452 388 M464 444 Q474 408 462 382" stroke="#28946E" stroke-width="4.2" stroke-linecap="round" fill="none"/>
      <path d="M578 448 Q570 416 582 392 M734 452 Q726 420 738 396 M750 452 Q760 416 748 390" stroke="#34AF84" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M872 446 Q864 414 876 390 M888 446 Q898 410 886 384 M966 444 Q976 414 966 392" stroke="#28946E" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M1162 448 Q1154 416 1166 394 M1178 448 Q1188 414 1176 390 M1228 450 Q1238 420 1228 398" stroke="#34AF84" stroke-width="4.2" stroke-linecap="round" fill="none"/>
    </g>

    <!-- Hero Coral Garden (left acaciaTree zone) -->
    <g>
      <!-- Pink & orange branching coral -->
      <path d="M196 410 V336 M196 368 Q170 352 164 326 M196 356 Q226 342 232 316" stroke="#F0736E" stroke-width="13" stroke-linecap="round" fill="none"/>
      <ellipse cx="254" cy="402" rx="34" ry="18" fill="#F2A541"/>
      <!-- Mid-reef sea fans & tube sponges -->
      <path d="M642 414 Q626 376 644 352 Q662 376 650 414" stroke="#FF926B" stroke-width="8" stroke-linecap="round" fill="none"/>
      <rect x="676" y="378" width="12" height="36" rx="6" fill="#F2B84B"/>
      <rect x="692" y="388" width="10" height="26" rx="5" fill="#E09B38"/>
    </g>
    <!-- Right Reef Arch & Anemones (right wateringHole zone) -->
    <g>
      <path d="M1040 426 Q1160 358 1288 426" stroke="#3688A8" stroke-width="18" stroke-linecap="round" fill="none" opacity="0.65"/>
      <path d="M1292 418 V352 M1292 382 Q1268 368 1264 344 M1292 374 Q1318 362 1322 338" stroke="#E86FA0" stroke-width="11" stroke-linecap="round" fill="none"/>
      <ellipse cx="1032" cy="422" rx="28" ry="14" fill="#9A72D1"/>
      <ellipse cx="1096" cy="424" rx="20" ry="10" fill="#F27A68"/>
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
  },
  {
    id: 'aquarium',
    name: 'Aquarium',
    shortName: 'Aquarium',
    icon: '🐟',
    locationLabel: 'im Aquarium',
    destinationLabel: 'in dein Aquarium',
    scoreboardTitle: 'Aquarium-Scoreboard',
    guideTitle: 'Mein Aquarium-Tierbuch',
    animals: AQUARIUM_FISH
  }
];

export const THEMES_BY_ID = Object.fromEntries(THEMES.map(t => [t.id, t]));
export const ALL_ANIMALS = THEMES.flatMap(t => t.animals);
export const ALL_ANIMALS_BY_ID = Object.fromEntries(ALL_ANIMALS.map(a => [a.id, a]));

export function getThemeById(themeId) {
  return THEMES_BY_ID[themeId] || THEMES_BY_ID.savanna;
}
