# Website Hartmut Naumann – Künstler- und Dozentenprofil

Statische Website, gebaut mit [Eleventy](https://www.11ty.dev/), veröffentlicht über **GitHub Pages** und im Browser bearbeitbar mit **[Pages CMS](https://pagescms.org)**.

```
Pages CMS (Browser)  →  Commit ins Repo  →  GitHub Action baut die Seite  →  GitHub Pages
```

## Einmalige Einrichtung

### 1. Repository anlegen
1. Auf GitHub ein neues **öffentliches** Repository anlegen, z. B. `hartmut-naumann-website`. Für das kostenlose Konto muss es öffentlich sein.
2. Diesen Ordner hochladen:
   ```bash
   git init
   git add .
   git commit -m "Erste Version"
   git branch -M main
   git remote add origin https://github.com/<USER>/hartmut-naumann-website.git
   git push -u origin main
   ```

### 2. GitHub Pages einschalten
Im Repo unter **Settings › Pages › Build and deployment › Source** die Option **GitHub Actions** wählen.
Der Workflow `.github/workflows/deploy.yml` läuft bei jedem Push auf `main`. Ob er durchgelaufen ist, siehst du im Reiter **Actions**.

**Ohne eigene Domain**, also unter `https://<USER>.github.io/<repo-name>/`:
Hier ist nichts weiter zu tun. Der Workflow erkennt den Unterpfad automatisch über `actions/configure-pages` und setzt alle Links auf CSS, Bilder und Skripte passend.

**Mit eigener Domain**, z. B. `www.hartmut-naumann.de`:
- Unter **Settings › Pages › Custom domain** die Domain eintragen und danach **Enforce HTTPS** aktivieren.
- Beim Domain-Anbieter diese DNS-Einträge setzen:

  | Typ | Name | Wert |
  |---|---|---|
  | CNAME | www | `<USER>.github.io` |
  | A | @ | 185.199.108.153 |
  | A | @ | 185.199.109.153 |
  | A | @ | 185.199.110.153 |
  | A | @ | 185.199.111.153 |
- Nach dem Umstellen auf die Domain einmal den Workflow neu laufen lassen (**Actions › Website veröffentlichen › Run workflow**), damit die Links wieder ohne Unterpfad gebaut werden.
- In `src/_data/site.json` das Feld `url` auf die Domain setzen.

### 3. Pages CMS verbinden
1. Auf https://app.pagescms.org mit dem GitHub-Konto anmelden.
2. Der Pages-CMS-App den Zugriff auf das Repository erlauben.
3. Das Repo öffnen. Die Menüpunkte (Aktuelles, Publikationen, Vita …) kommen aus `.pages.yml`.

Jede gespeicherte Änderung ist ein Commit. Etwa eine Minute später ist sie online.

### 4. Kontaktformular (optional)
Eine statische Seite kann selbst keine E-Mails verschicken. Dafür:
1. Ein kostenloses Konto bei https://formspree.io anlegen und ein Formular erstellen.
2. Die Formular-ID, also den Teil nach `/f/`, in **Allgemeine Einstellungen › Formspree-ID** eintragen.

Ist das Feld leer, zeigt die Seite nur den E-Mail-Link.

### 5. Pressematerial (optional)
Unter **Allgemeine Einstellungen** lassen sich eine **Biografie als PDF** und ein **ZIP mit Pressefotos** hochladen. Die Dateien landen in `src/downloads/`. Erst wenn eine Datei hinterlegt ist, erscheint unter der Kurzbiografie der passende Download-Knopf.

### 6. Vor dem Livegang
- [ ] `src/impressum.md` mit den echten Angaben füllen. Die Platzhalter sind mit `[…]` markiert.
- [ ] `src/datenschutz.md` durch eine vollständige Datenschutzerklärung ersetzen.
- [ ] Unter **Werdegang** die fehlenden Jahreszahlen ergänzen: Studium und Beginn in Hamburg, markiert mit `[Jahr]`.
- [ ] Titel für die Videos 4–7 ergänzen (unter **Videos**).
- [ ] Ältere Cover in besserer Auflösung austauschen, falls vorhanden.

## Inhalte pflegen

| Was | Wo im CMS | Datei im Repo |
|---|---|---|
| Neuigkeit / Pressemeldung | Aktuelles & Presse › Neu (die 4 neuesten erscheinen) | `src/aktuelles/*.md` |
| Neues Album, Notenheft, Buch | Veröffentlichungen › Neu | `src/publikationen/*.md` |
| Titel in der großen Auswahl zeigen | Veröffentlichungen › „In der Auswahl oben zeigen“ (die ersten 4) | – |
| Station im Lebenslauf | Werdegang | `src/werdegang/*.md` |
| YouTube-Video | Videos | `src/videos/*.md` |
| Einleitung, Kurzbiografie, Schwerpunkte, Hauptvideo | Texte der Startseite | `src/_data/texte.json` |
| Position, E-Mail, Links, Downloads | Allgemeine Einstellungen | `src/_data/site.json` |

## Lokal ansehen (für Entwickler)

```bash
npm install
npm start        # http://localhost:8080 – lädt bei Änderungen neu
npm run build    # erzeugt die fertige Seite in _site/
```

Farben und Schriften stehen zentral am Anfang von `src/css/style.css`. Das Layout steckt in `src/index.njk` und `src/_includes/base.njk`.
