# Entdecker-Checker 🧭🐾

Ein ruhiges, spielerisches Rechtschreibtraining für die **2. Klasse** (besonders geeignet bei **LRS / Rechtschreibschwäche**) im Stil von **Shy Safari**.

👉 **Direkt im Browser üben (GitHub Pages):**  
**[https://stefanseeger.github.io/shy-rechtschreibung/](https://stefanseeger.github.io/shy-rechtschreibung/)**

---

## Das Prinzip

- **Richtig geschrieben:** Ein scheues Tier traut sich in deine gewählte Tierwelt heraus und wandert oder schwimmt lebendig durch die Kulisse.
- **Fehler passiert:** Eine sanfte Staubwolke zieht vorbei – erst nach der eingestellten Fehlerzahl erschrickt ein Tier (ohne grelles Rot oder schrille Fehlertöne). Das Wort wird in zweifarbiger Silbenschrift gezeigt, sodass es sofort noch einmal richtig geschrieben werden kann.
- **Kein Login, keine Werbung, auch offline nutzbar (PWA):** Lässt sich auf Handy, Tablet oder Desktop wie eine App installieren. Online werden immer zuerst die neuesten Daten geladen – ohne Internet springt automatisch der Offline-Cache ein. Alle Wörter, Sätze, Diktate, Einstellungen und Fortschritte werden lokal im Browser (`localStorage`) gespeichert.

## Funktionen

### LRS-freundliches Rechtschreibtraining
- **4 Übungsmodi:** *Lernwörter*, *Lückensätze* (`[Wort]` in Klammern), *Ganze Sätze* und *Diktat* (als zusammenhängender Text mit Satz-für-Satz-Vorlese-Steuerung und Pausen)
- **Vorlesen auf Deutsch:** Normales Vorlesen (🔊) und extra langsames Vorlesen (🐢) über die Browser-Sprachausgabe
- **Hilfen:** *Kurz zeigen* (👀 Blitzlesen), *Tipp* (💡 Anfangsbuchstabe, Silbenanzahl & Merk-Tipp) und zweifarbige **Grundschul-Silbenschrift** (blau/rot)
- **Gut lesbare Typografie:** Schriftart *Andika*, mehrzeilige Textbox, deaktivierte Browser-Autokorrektur, optionale Enter-Bestätigung und direkte Umlaut-Tasten (`ä ö ü ß Ä Ö Ü`)
- **Konstruktive Korrektur:** Buchstaben-Vergleich statt Bestrafung

### 7 Tierwelten & 210 handgezeichnete Tiere
In jeder Welt warten **30 Tiere** in **4 Seltenheitsstufen** (*11 Häufig · 9 Ungewöhnlich · 6 Selten · 4 Sehr selten*) mit liebevollen Kulissen, Pflanzen, Felsen und Animationen:
- 🦁 **Savanne** — Erdmännchen, Gazelle, Giraffe, Gepard, Löwe, Elefant u. v. m.
- ❄️ **Arktis & Polarwelt** — Polarfuchs, Pinguin, Eisbär, Narwal, Schneeeule u. v. m.
- 🌴 **Tropischer Regenwald** — Faultier, Tukan, Jaguar, Rotaugenlaubfrosch u. v. m.
- 🌲 **Heimischer Wald** — Igel, Eichhörnchen, Fuchs, Uhu, Wolf, Luchs u. v. m.
- 🏜️ **Wüste & Oase** — Fennek, Dromedar, Wüstenluchs, Steinadler u. v. m.
- 🪸 **Korallenriff & Ozean** — Clownfisch, Hering, Papageifisch, Schwertfisch, Fliegender Fisch, Mondfisch, Anglerfisch, Walhai u. v. m.
- 🐟 **Aquarium** — Platy, Black Molly, Panzerwels, Roter Neon, Axolotl, Königsdiskus, Zebrawels u. v. m. – inklusive Sprudelstein & sich öffnender Schatztruhe

### Gamification, Minispiele & Vollbild-Modus
- **Vollbild-Tierwelt (⛶):** Die gesamte Tierkulisse lässt sich jederzeit im Vollbild betrachten
- **7 kurze Tier-Minispiele** (optional zuschaltbar): z. B. Angeln, Luftblasen, Tier-Foto, Spurenlesen, Schneeflocken, Füttern & Tier-Melodie
- **Wort-Serie (Streak), Entdecker-Punkte & Tage-Serie:** 7-Tage-Übungskalender, Scoreboard & Tierbuch mit Sichtungszählern und kindgerechtem Tier-Wissen
- **Teilen per Link & QR-Code:** Lernwörter/Einstellungen oder den eigenen Punktestand direkt per Link oder QR-Code (inkl. PNG-Download) auf ein anderes Gerät übertragen

### Einstellungen für Eltern (`localStorage`)
Über **⚙️ Einstellungen** lassen sich jederzeit anpassen:
- **Lernwörter, Lernsätze & Diktate:** Einzeln oder als komplette Textliste hinzufügen, bearbeiten und löschen (inkl. fertiger 2.-Klasse-Pakete & Diktate)
- **Gamification-Tab:** Alle Gamification-Elemente und Minispiele einzeln ein- und ausschalten — inklusive 1-Klick-Preset **„Ruhiger Fokus (nur Tiere)“**
- **Tierwelt & LRS-Hilfen:** Konfigurierbare Antworten pro Tier & Fehler bis Erschrecken, Groß-/Kleinschreibung, Enter-Taste, Silbenschrift, Vorlesetempo sowie **JSON-Export & -Import**

## Lokal starten

Das Projekt besteht aus reinem HTML, CSS und Vanilla JavaScript (ES Modules) ohne Build-Schritt:

```bash
python3 -m http.server 8080
```

Danach im Browser `http://localhost:8080` öffnen.

## Projektstruktur

```text
├── index.html              # Seitenstruktur, Tierwelt-Bühne, Übungskarte, Scoreboard & Modals
├── favicon.svg             # Entdecker-Checker SVG-Favicon
├── css/styles.css          # Shy-Safari-Designsystem, Themenfarben, Animationen & LRS-Typografie
└── js/
    ├── app.js              # Übungslogik, Gamification, Scoreboard, Vollbild & Einstellungs-UI
    ├── savanna.js          # Tierwelt-Engine (Tiere, Seltenheiten, Wandern/Schwimmen, Erschrecken)
    ├── themes.js           # 7 Tierwelten, 210 Tiere, Kulissen-SVGs & Migrations-Mapping
    ├── animals-svg.js      # 30 handgezeichnete Savannen-Tiere als SVGs
    ├── theme-animals-svg.js# 180 weitere Tier- & Fisch-SVGs für alle Welten
    ├── minigames.js        # 7 interaktive Tier-Minispiele
    ├── data.js             # 2.-Klasse-Grundwortschatz, Sätze, 5 Diktate & Standard-Optionen
    ├── storage.js          # localStorage-Speicherung, Migrationen & Tage-Serien-Logik
    ├── share.js            # Link-Codec zum Teilen von Konfigurationen & Scores
    ├── qrcode.js           # Clientseitiger QR-Code-Generator (SVG & PNG)
    └── audio.js            # Sanfte Web-Audio-Klänge & deutsche Sprachausgabe
```
