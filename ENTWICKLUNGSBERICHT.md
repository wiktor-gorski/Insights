# Entwicklungsbericht – Peakvio Insights 001

**Publikation:** «Warum Kunden sich für Ihre Konkurrenz entscheiden.»
**URL:** https://insights.peakvio.ch/ (GitHub Pages, Repository `wiktor-gorski/Insights`)
**Stand:** 8. Dezember 2026

---

## 1. Ausgangslage

Es war kein bestehendes Peakvio-Repository verfügbar: kein Framework, kein Designsystem, keine Navigation, keine Analytics. Die Publikation ist deshalb, wie im Briefing vorgesehen, als **eigenständiges, statisch hostbares Webprojekt** umgesetzt. Sie lässt sich ohne Build-Schritt in peakvio.ch integrieren.

Es wurden keine bestehenden Seiten oder globalen Komponenten verändert und kein Deployment durchgeführt.

## 2. Dateien (GitHub-Pages-Fassung)

Alle Dateien liegen in **einem Ordner ohne Unterordner** und gehören direkt ins Hauptverzeichnis des Repositorys.

| Datei | Zweck |
|---|---|
| `index.html` | Vollständige Publikation |
| `style.css` | Gesamtes Design |
| `script.js` | Lesefortschritt, Inhaltsverzeichnis, Scroll-Reveals, Link kopieren, Drucken, interaktive Selbstanalyse |
| `newsreader-opsz.woff2`, `newsreader-italic.woff2`, `inter.woff2` | Schriften (Newsreader, Inter), lokal gehostet |
| `LICENSE-Newsreader.txt`, `LICENSE-Inter.txt` | Schriftlizenzen (SIL Open Font License 1.1) |
| `peakvio-logo.png`, `peakvio-logo@3x.png` | Originales Peakvio-Logo, Ecken transparent, für den Footer-Backlink «Website by Peakvio» → https://peakvio.ch |
| `favicon.svg` | Favicon |
| `og-image.png` | Social-Sharing-Bild 1200 × 630 |
| `robots.txt`, `sitemap.xml` | Für Suchmaschinen |
| `CNAME` | Eigene Domain `insights.peakvio.ch` für GitHub Pages |
| `README.md` | Anleitung zur Veröffentlichung |

### Umstellung von der Arbeitsversion

Die Publikation entstand zunächst als Projekt mit Unterordnern (`/insights/kundenentscheidungen/` und Übersicht `/insights/`). Für GitHub Pages wurde sie zusammengeführt. Inhalt und Design sind dabei unverändert. Geändert wurden ausschliesslich:

- Dateipfade: alle Ressourcen liegen im selben Verzeichnis.
- Die beiden Skripte wurden zu `script.js` zusammengeführt, ohne Änderung an der Logik.
- Die Stile der entfallenen Publikationsübersicht wurden aus `style.css` entfernt.
- Canonical, Open Graph, Twitter Card, JSON-LD, Sitemap und `robots.txt` zeigen auf `https://insights.peakvio.ch/`.
- Das Vorschaubild heisst jetzt `og-image.png`. Die Adresszeile im Bild lautet nun `insights.peakvio.ch` statt `peakvio.ch/insights`, sonst ist das Bild identisch.
- Weil es keine Publikationsübersicht mehr gibt:
  - Der Footer-Link «Alle Insights» entfällt.
  - Der Header-Schriftzug «PEAKVIO | INSIGHTS» verweist auf die Startseite der Publikation.
  - Der Breadcrumb im JSON-LD hat zwei statt drei Ebenen.
- Zwei kurze Inline-Skripte bleiben im `<head>`: das Setzen der Klasse `js` und die Font-Preloads. Sie müssen vor dem ersten Rendern laufen, damit beim Laden nichts aufblitzt. Alle übrigen Funktionen liegen in `script.js`.

## 3. Technische Entscheidungen

- **Keine Laufzeit-Abhängigkeiten.** Reines HTML, CSS und Vanilla-JS (zusammen rund 14 KB JS unkomprimiert). Kein Framework und kein CDN. Die Schriften liegen lokal, daher gibt es keine Verbindung zu Google Fonts (relevant für den Datenschutz).
- **Progressive Enhancement.** Alle Inhalte und Diagramme sind statisches HTML/SVG und ohne JavaScript vollständig lesbar. Animationen greifen nur mit `.js` und `prefers-reduced-motion: no-preference`.
- **Weitere Ausgaben.** `style.css` und `script.js` sind ausgabeunabhängig aufgebaut. Für eine weitere Ausgabe lässt sich `index.html` als Vorlage verwenden.
- **Typografie.** *Newsreader* (variable Serif mit optischen Grössen) für Titel und Lesetext, *Inter* für Metadaten, Labels und Daten. Die Kombination folgt redaktionellen Vorbildern, ohne fremde Designs zu kopieren.
- **Farben.** Es gilt die Fallback-Palette aus dem Briefing. Ergänzt wurden zwei Töne für die Barrierefreiheit:
  - `#1660D0` für kleinen Akzenttext auf Hell. `#348CFF` erreicht auf Weiss nur etwa 3.2:1 und wird dort deshalb nur für Grafiken und grosse Schrift verwendet.
  - `#44546A` für Sekundärtext auf Hell (etwa 7.4:1).
- **Diagramme.** Alle Diagramme sind individuelle Inline-SVGs mit `title`/`desc`. Für Zeitachse und Framework gibt es eine eigene Mobile-Variante, damit die Beschriftungen bei 320 px lesbar bleiben. Das Balkendiagramm verwendet HTML-Beschriftungen und SVG-Balken.
- **Evidenz-Kennzeichnung.** Durchgehendes Kennzeichnungssystem:
  - ● empirische Forschung
  - ■ kommerzielle Marktstudie
  - ○ Peakvio-Modell oder -Schlussfolgerung

  Kennzeichnung erfolgt an jeder Abbildung, jeder Schlussfolgerung und im Quellenverzeichnis.
- **Kapitelnummern.** Die Briefing-Sections 02–09 erscheinen im Artikel als Kapitel 01–08. Der Hero ist kein Kapitel, und «Über Peakvio» sowie die Quellen sind Anhang. So beginnt die Leseführung bei 01.
- **Selbstanalyse.** Formel: (Summe − 5) × 5. Das Ergebnis erscheint erst nach allen fünf Antworten. Es gibt keine Vorauswahl, `autocomplete="off"` verhindert wiederhergestellte Antworten. Keine Speicherung, keine Übermittlung (getestet: localStorage, sessionStorage und Cookies bleiben leer). Bei Gleichstand werden alle niedrigsten Dimensionen markiert.
- **Lesedauer.** Berechnet mit 200 Wörtern pro Minute aus dem Artikeltext ohne Inhaltsverzeichnis, Anhang und Quellen. Ergebnis: 1'309 Wörter, also 7 Minuten. Bei Textänderungen Lesedauer und `wordCount` im JSON-LD von Hand anpassen (200 Wörter pro Minute).
- **Analytics.** Es ist kein Tracking eingebaut. Im `<head>` markiert ein Kommentar die Stelle für die bestehende peakvio.ch-Analytics. Diese soll erst bei der Integration und abhängig von der Consent-Einstellung eingebunden werden.

### Reversible Annahmen (bitte bestätigen)

1. **Canonical, OG-URLs, JSON-LD und Sitemap** zeigen auf die bestätigte Adresse `https://insights.peakvio.ch/`.
2. **Link «Über Ihren digitalen Auftritt sprechen»** zeigt auf `https://peakvio.ch/kontakt`. Diese Seite konnte nicht geprüft werden, weil peakvio.ch aus der Entwicklungsumgebung nicht erreichbar war. Bitte korrekte Kontakt-URL eintragen.
3. **Veröffentlichungsdatum** ist provisorisch der 8. Dezember 2026 (`datePublished`, Hero, Sitemap).
4. **Autor** ist «Peakvio Redaktion» und in den Structured Data als Organisation erfasst.

## 4. Quellenprüfung

**Wichtig zur Methode.** Die Entwicklungsumgebung blockierte direkte Seitenabrufe, auch von doi.org und Crossref. Die Prüfung lief daher über Websuche. Abgeglichen wurden Bibliothekskataloge und Indizes (DBLP, RePEc/EconPapers, British Library, Researchr), Verlagsangaben, Studien- und Pressemitteilungsseiten der Herausgeber sowie Fachpresse. Die DOI-Links wurden **nicht** per Klick aufgelöst. Vor dem Go-live bitte jeden Quellenlink einmal im Browser öffnen.

### Verifiziert und verwendet

| # | Quelle | Bibliografie / DOI | Verwendete Aussage | Status |
|---|---|---|---|---|
| 1 | Lindgaard et al. (2006) | BIT 25(2), 115–126 · 10.1080/01449290500330448 | Urteil über visuelle Attraktivität nach 50 ms; Vergleichsbedingung 500 ms | ✔ verifiziert (Crossref-Eintrag, Nature-Bericht 2006) |
| 2 | 6sense (2025) | 2025 B2B Buyer Experience Report; Pressemitteilung vom 12.11.2025 | **77 %** Kauf beim vorab favorisierten Anbieter; **94 %** Rangfolge vor Erstkontakt | ✔ verifiziert, Wert **korrigiert** (siehe unten) |
| 3 | localsearch & HSLU (2025) | KMU Digital Pulse 2025 | 82 %; Suchmaschinen 80 %, Freunde/Bekannte 75 %, Bewertungsplattformen 37 %, Online-Verzeichnisse 23 %, KI 13 % | ✔ verifiziert über Studienseite, Pressemitteilungen und Fachpresse |
| 4 | Mavlanova et al. (2012) | I&M 49(5), 240–247 · 10.1016/j.im.2012.05.004 | Informationsasymmetrie, Qualitätssignale | ✔ verifiziert (DBLP) |
| 5 | Robins & Holmes (2008) | IP&M 44(1), 386–399 · 10.1016/j.ipm.2007.02.003 | Ästhetik beeinflusst Glaubwürdigkeitsurteile | ✔ verifiziert (DBLP, Volltext-PDF gelistet) |
| 6 | Westerwick (2013) | JCMC 18(2), 80–97 · 10.1111/jcc4.12006 | Attraktives Design glich geringe Glaubwürdigkeit des Absenders nicht aus | ✔ verifiziert (DBLP, Researchr). *Seitenzahlen:* DBLP nennt 80–97, eine OUP-URL enthält «/194/». Bitte im Original abgleichen. |
| 7 | Kim & Peterson (2017) | JIM 38, 44–54 · 10.1016/j.intmar.2017.01.001 | 150 Studien; Konsequenzen u. a. Loyalität und Wiederkaufabsicht | ✔ verifiziert (RePEc, Abstract) |
| 8 | Seckler et al. (2015) | CHB 45, 39–50 · 10.1016/j.chb.2014.11.064 | Misstrauen entsteht häufig durch Gestaltungs- und Strukturmängel | ✔ verifiziert (British Library). Vornamen der Mitautoren ergänzt (Heinz, Forde, Tuch, Opwis). |

### Korrekturen gegenüber dem Briefing

- **6sense, «rund vier von fünf / 80 %».** Laut Pressemitteilung kauften Käufer in **77 %** der Fälle beim vorab favorisierten Anbieter. Die Zahl «rund 80 %» bezieht sich in den 6sense-Unterlagen auf eine andere Kennzahl: wie oft der zuerst kontaktierte Anbieter gewinnt. Die Publikation verwendet daher 77 % und eine 77/23-Darstellung statt 80/20. Ergänzt wurde die verifizierte Kennzahl «94 % hatten vor dem Erstkontakt eine Rangfolge».
- **6sense, Reporttitel.** Offizieller Titel ist «2025 B2B Buyer Experience Report» und nicht «Global B2B Buyer Experience Report 2025».
- **localsearch, Formulierung der 80 %.** Die Studie fragt nach dem Vorgehen bei der Suche nach einem **noch unbekannten KMU**. Der Text gibt dies präzise wieder.

### Aus der veröffentlichungsfähigen Version entfernt (bis zur Bestätigung)

| Aussage | Grund | Wiederherstellen |
|---|---|---|
| «Vor Ort umsehen: 41 %» | In keiner zugänglichen Quelle bestätigt | Whitepaper-PDF prüfen, dann Balken in Abb. 2 ergänzen (HTML-Kommentar markiert die Stelle) |
| «Social Media: 13 %» | Nur indirekt gestützt: Pressetitel «KI so relevant wie Social Media» bei KI = 13 %. Der Wert selbst wurde nicht gefunden. | wie oben |
| Stichprobengrösse «1'660 Befragte» | Nicht bestätigt. Gefunden wurde nur «repräsentative Bevölkerungsbefragung (intervista)» ohne Fallzahl. | Fallzahl aus dem Whitepaper in die Bildunterschrift von Abb. 2 eintragen |

Whitepaper (zur Prüfung): `https://www.localsearch.ch/app/uploads/2025/08/Whitepaper_KMU-Digital-Pulse-2025_DE.pdf`

### Noch offen vor Go-live

- [ ] localsearch-Whitepaper öffnen: 41 %, Social Media 13 % und Stichprobengrösse prüfen, bei Bestätigung ergänzen.
- [ ] 6sense-Pressemitteilung öffnen und den Wortlaut zu 77 % und 94 % gegenlesen.
- [ ] Alle acht Quellenlinks (sechs DOI-Links und zwei Herausgeberseiten) einmal im Browser auflösen.
- [ ] Seitenzahlen Westerwick (2013) im Original abgleichen.
- [ ] Kontakt-URL bestätigen.

## 5. Tatsächliche Testergebnisse

### GitHub-Pages-Fassung (gemessen am 8. Dezember 2026)

Geprüft in Headless Chromium mit einem lokalen Server, der wie GitHub Pages aus dem Hauptverzeichnis ausliefert, sowie direkt über `file://`. **Alle Prüfungen bestanden:**

- **Ordnerstruktur:** keine Unterordner, alle 14 erforderlichen Dateien vorhanden.
- **Darstellung:** 1920, 1440, 768, 390 und 320 px ohne horizontalen Überlauf, Konsole fehlerfrei, alle Ressourcen geladen (keine 404), alle drei Schriften aktiv.
- **Unverändertes Design:** Die Seite ist bis zum Footer **pixelidentisch** mit der bisherigen Version (Bildvergleich bei 1440 und 390 px).
- **Adressen:** SEO-Titel und Description unverändert. Canonical, `og:url`, `og:image`, `twitter:image` und JSON-LD zeigen auf `https://insights.peakvio.ch/`. Im HTML stehen keine alten URLs und keine Unterordner-Pfade. `sitemap.xml` und `robots.txt` sind korrekt.
- **Struktur:** genau eine H1, keine Hierarchiesprünge, alle Sprungmarken gültig, keine doppelten IDs.
- **Bedienung:**
  - Das Inhaltsverzeichnis öffnet, schliesst mit Escape und gibt den Fokus zurück; Sprungmarken funktionieren.
  - Link kopieren und der Header-Link funktionieren.
  - Footer-Backlink: `https://peakvio.ch`, neuer Tab, kein nofollow, Logo 44 px geladen.
- **Selbstanalyse:**
  - 10 Antwortkombinationen geprüft: Wert, Bereich, niedrigste Dimension(en) und Markerposition stimmen jeweils.
  - Das Ergebnis bleibt vor der fünften Antwort verborgen.
  - Zurücksetzen und Tastaturbedienung funktionieren; es wird nichts gespeichert.
- **Barrierefreiheit:** Mit reduzierter Bewegung und ohne JavaScript ist der gesamte Inhalt sichtbar. Die Druckansicht erzeugt ein PDF.
- **Direkt geöffnet (`file://`):** fehlerfrei, Schriften geladen, Selbstanalyse funktioniert.

**Lighthouse 13:**

| Profil | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Mobile | 99 | 100 | 100 | 100 | 1.3 s | 0 | 100 ms |
| Desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | 0 ms |

Gemessen wurde lokal mit einem einfachen Python-Server. GitHub Pages liefert zusätzlich komprimiert und über ein CDN aus.

### Arbeitsversion (Ausgangsbasis der Pages-Fassung)

Gemessen am 8. Dezember 2026 in Headless Chromium (Playwright) gegen den lokalen Server.

**Unit-Tests** (`node --test scripts/test-selbstanalyse.mjs`): **5/5 bestanden**. Geprüft werden Formel, ungültige oder unvollständige Eingaben, Bereichsgrenzen 0/35/40/65/70/100 und Gleichstände.

**QA-Suite** (`node scripts/qa.mjs`): **alle Prüfungen bestanden**, darunter:
- 1920, 1440, 768, 390 und 320 px: keine horizontalen Überläufe, keine Fehler oder Warnungen in der Browserkonsole, keine fehlgeschlagenen Requests.
- Genau eine H1, keine Sprünge in der Überschriftenhierarchie, alle Sprungmarken mit Ziel, keine doppelten IDs.
- Alle Diagramm-SVGs mit zugänglichem Namen, gültiges JSON-LD, SEO-Titel, Description und `lang="de-CH"` korrekt.
- Kein «ß» im Seitentext; alle lokalen Ressourcen erreichbar; OG-Bild vorhanden.
- Inhaltsverzeichnis: öffnet, schliesst mit Escape, Fokus kehrt zum Auslöser zurück.
- Selbstanalyse: 8 Antwortkombinationen im echten Browser durchgespielt, jeweils korrekter Wert, Bereich und niedrigste Dimension. Das Ergebnis bleibt vor der fünften Antwort verborgen. Die Skala ist per Pfeiltasten bedienbar. Es wird nichts gespeichert.
- Mit `prefers-reduced-motion: reduce` und ohne JavaScript sind alle Inhalte sofort sichtbar.
- Die Druckansicht erzeugt ein PDF.
- Die Insights-Übersicht ist fehlerfrei und hat keinen Überlauf.

**Lighthouse 13** (lokal, `/insights/kundenentscheidungen/`):

| Profil | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Mobile (Standard-Throttling) | 99–100 | 100 | 100 | 100 | 1.2–1.3 s | 0 | ≤ 60 ms |
| Desktop | 100 | 100 | 100 | 100 | 0.3 s | 0 | 0 ms |

Die Übersicht `/insights/` erreicht mobil ebenfalls 100/100/100/100.

Hinweise: Die Werte sind lokal gemessen, ohne CDN, HTTP/2 oder Kompression. Die Produktivwerte hängen vom Hosting ab. Lighthouse nennt als verbleibende Optimierungen CSS-Minifizierung (etwa 8 KB) und ungenutzte CSS-Regeln (die Stile der Archivseite teilen sich die Datei).

**Nicht automatisiert geprüft:** echte Mobilgeräte, Safari/Firefox, Screenreader-Durchlauf (VoiceOver/NVDA) sowie die Auflösung externer Links (wegen der Netzwerksperre). Eine manuelle Abnahme wird empfohlen.

## 6. Lokal ansehen

`index.html` direkt im Browser öffnen. Alternativ, wie später auf GitHub Pages:

```bash
python3 -m http.server 8080
```

Dann http://localhost:8080/ öffnen.

## 7. Veröffentlichung über GitHub Pages

1. Offene Quellenprüfungen (Abschnitt 4) abschliessen und die Kontakt-URL bestätigen.
2. Den Inhalt des Ordners in das Hauptverzeichnis von `wiktor-gorski/Insights` hochladen, Branch `main`.
3. Unter **Settings → Pages** als Quelle «Deploy from a branch», `main` und `/ (root)` wählen.
4. Unter *Custom domain* `insights.peakvio.ch` eintragen (durch die Datei `CNAME` bereits vorbelegt).
5. Beim DNS-Anbieter einen CNAME-Eintrag `insights` → `wiktor-gorski.github.io` anlegen.
6. Nach Ausstellung des Zertifikats **Enforce HTTPS** aktivieren.
7. Kontrolle:
   - https://insights.peakvio.ch/ aufrufen.
   - Das Vorschaubild mit dem LinkedIn Post Inspector prüfen.
   - `https://insights.peakvio.ch/sitemap.xml` in der Google Search Console einreichen.
8. Optional: bestehende Analytics consent-konform an der markierten Stelle im `<head>` ergänzen.
