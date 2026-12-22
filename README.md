# Savannen-Wörter 🦁🌿

Ein ruhiges, spielerisches Rechtschreibtraining für die **2. Klasse** (besonders geeignet bei **LRS / Rechtschreibschwäche**) im Stil von **Shy Safari**.

👉 **Direkt im Browser üben (GitHub Pages):**  
**[https://stefanseeger.github.io/shy-rechtschreibung/](https://stefanseeger.github.io/shy-rechtschreibung/)**

---

## Das Prinzip

- **Richtig geschrieben:** Ein scheues Tier traut sich in die Savanne heraus.
- **Fehler passiert:** Eine sanfte Staubwolke zieht vorbei und ein Tier erschrickt (ohne grelles Rot oder schrille Fehlertöne). Das Wort wird in zweifarbiger Silbenschrift gezeigt, sodass es sofort noch einmal richtig geschrieben werden kann.
- **Kein Login, keine Werbung:** Alle eigenen Wörter, Sätze, Einstellungen und Fortschritte werden lokal im Browser (`localStorage`) gespeichert.

## Funktionen

### LRS-freundliches Rechtschreibtraining
- **3 Übungsmodi:** *Lernwörter*, *Lückensätze* (`[Wort]` in Klammern) und *Ganze Sätze*
- **Vorlesen auf Deutsch:** Normales Vorlesen (🔊) und extra langsames Vorlesen (🐢) über die Browser-Sprachausgabe
- **Hilfen:** *Kurz zeigen* (👀 Blitzlesen), *Tipp* (💡 Anfangsbuchstabe, Silbenanzahl & Merk-Tipp) und zweifarbige **Grundschul-Silbenschrift** (blau/rot)
- **Gut lesbare Typografie:** Schriftart *Andika*, deaktivierte Browser-Autokorrektur und direkte Umlaut-Tasten (`ä ö ü ß Ä Ö Ü`)
- **Konstruktive Korrektur:** Buchstaben-Vergleich statt Bestrafung

### Savanne & Gamification (einzeln an-/ausschaltbar)
- **30 handgezeichnete Savannen-Tiere** in **4 Seltenheitsstufen**, die über Serien freigeschaltet werden:
  - 🌿 **Häufig (11)** *(ab 1. Wort)*: Erdmännchen, Gazelle, Zebra, Warzenschwein, Strauß, Flamingo, Pavian, Impala, Mungo, Perlhuhn, Landschildkröte
  - 🌾 **Ungewöhnlich (9)** *(ab 3er-Serie)*: Gnu, Stachelschwein, Krokodil, Flusspferd, Giraffe, Hyäne, Schakal, Pelikan, Büffel
  - ✨ **Selten (6)** *(ab 5er-Serie)*: Nashorn, Gepard, Leopard, Serval, Sekretär, Erdferkel
  - 👑 **Sehr selten (4)** *(ab 8er-Serie)*: Löwe, Elefant, Schuppentier, Schwarzer Panther
- **Wort-Serie (Streak):** 8-Stufen-Leiste mit Meilensteinen (`3`, `5`, `👑 8`) und persönlichem Rekord
- **Savannen-Punkte & Entdecker-Ränge:** Punkte können nur steigen — inkl. Bonus für Serien, neue Tiere, ganze Sätze und „Ohne Hilfe“
- **Tage-Serie (Daily Streak):** 7-Tage-Übungskalender & Tages-Bonus für tägliches Üben
- **Savannen-Scoreboard & Tierbuch:** Übersicht über alle freigeschalteten Tiere, Sichtungszähler und kindgerechtes Tier-Wissen

### Einstellungen für Eltern (`localStorage`)
Über **⚙️ Einstellungen** lassen sich jederzeit anpassen:
- **Lernwörter & Lernsätze:** Einzeln oder als komplette Textliste hinzufügen, bearbeiten und löschen (inkl. fertiger 2.-Klasse-Themenpakete wie *Doppelte Buchstaben*, *Langes i/ie*, *ck & tz*, *sp & st*)
- **Gamification-Tab:** Alle 7 Gamification-Elemente einzeln ein- und ausschalten — inklusive 1-Klick-Preset **„Ruhiger Fokus (nur Tiere)“**
- **Savanne & LRS-Hilfen:** Fehlerverhalten (*Klassisch*, *Sanft ab 2. Fehler*, *Nur Staubwolke*), Groß-/Kleinschreibung, Silbenschrift, Vorlesetempo sowie **JSON-Export & -Import**

## Lokal starten

Das Projekt besteht aus reinem HTML, CSS und Vanilla JavaScript (ES Modules) ohne Build-Schritt:

```bash
python3 -m http.server 8080
```

Danach im Browser `http://localhost:8080` öffnen.

## Projektstruktur

```text
├── index.html          # Seitenstruktur, Savannen-Bühne, Übungskarte, Scoreboard & Modals
├── css/styles.css      # Shy-Safari-Designsystem, Animationen & LRS-Typografie
└── js/
    ├── app.js          # Übungslogik, Gamification, Scoreboard & Einstellungs-UI
    ├── savanna.js      # Savannen-Engine (Tiere, Seltenheiten, Wandern, Erschrecken)
    ├── animals-svg.js  # 30 handgezeichnete Savannen-Tiere als SVGs
    ├── data.js         # 2.-Klasse-Grundwortschatz, Sätze, Pakete & Tierdaten
    ├── storage.js      # localStorage-Speicherung & Tage-Serien-Logik
    └── audio.js        # Sanfte Web-Audio-Klänge & deutsche Sprachausgabe
```
