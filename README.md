# Peakvio Insights – insights.peakvio.ch

Statische Expertenpublikation von Peakvio, Ausgabe 001: **«Warum Kunden sich für Ihre Konkurrenz entscheiden.»**
Für GitHub Pages vorbereitet: alle Dateien liegen in einem Ordner, ohne Framework, ohne Build-Prozess und ohne GitHub Actions.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Vollständige Publikation |
| `style.css` | Gesamtes Design |
| `script.js` | Lesefortschritt, Inhaltsverzeichnis, Scroll-Reveals, Link kopieren, Drucken, interaktive Selbstanalyse |
| `newsreader-opsz.woff2`, `newsreader-italic.woff2`, `inter.woff2` | Schriften, lokal gehostet |
| `LICENSE-Newsreader.txt`, `LICENSE-Inter.txt` | Schriftlizenzen (SIL Open Font License 1.1) |
| `peakvio-logo.png`, `peakvio-logo@3x.png` | Originales Peakvio-Logo (Footer) |
| `favicon.svg` | Favicon |
| `og-image.png` | Vorschaubild für Social Media, 1200 × 630 |
| `robots.txt`, `sitemap.xml` | Für Suchmaschinen |
| `CNAME` | Eigene Domain für GitHub Pages: `insights.peakvio.ch` |
| `ENTWICKLUNGSBERICHT.md` | Quellenprüfung, Entscheidungen, Tests |

## Veröffentlichen über GitHub Pages

1. Den **Inhalt** dieses Ordners in das Hauptverzeichnis des Repositorys `wiktor-gorski/Insights` hochladen, nicht den Ordner selbst. `index.html` muss direkt im Hauptverzeichnis liegen.
2. Im Repository unter **Settings → Pages**: *Source* auf «Deploy from a branch» stellen, Branch `main`, Ordner `/ (root)`.
3. Unter *Custom domain* `insights.peakvio.ch` eintragen. Die mitgelieferte `CNAME`-Datei setzt den Wert bereits.
4. Beim DNS-Anbieter von peakvio.ch einen **CNAME-Eintrag** anlegen: `insights` → `wiktor-gorski.github.io`.
5. Sobald GitHub das Zertifikat ausgestellt hat, **Enforce HTTPS** aktivieren.
6. Kontrolle: https://insights.peakvio.ch/ aufrufen. Die Vorschau lässt sich danach mit dem LinkedIn Post Inspector prüfen.

## Lokal ansehen

Am einfachsten `index.html` direkt im Browser öffnen, alle Pfade sind relativ. Alternativ, so wie später auf GitHub Pages:

```bash
python3 -m http.server 8080
```

Dann http://localhost:8080/ öffnen.

