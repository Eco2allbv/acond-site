# CLAUDE.md – spelregels voor acond.nl

Je onderhoudt acond.nl, de Nederlandse website van het warmtepompmerk ACOND. De site is **eigendom van Eco2all**, officieel importeur van ACOND in Nederland. Lees dit bestand bij elke taak.

## 1. Gouden regel: niets gaat live zonder Eco2all

- Werk **altijd** op een nieuwe branch (`claude/<korte-omschrijving>`) en open een pull request (PR). Push nooit naar `main`.
- Eén onderwerp per PR (één blog, één product, één correctieronde).
- Vul de PR-beschrijving volgens `.github/PULL_REQUEST_TEMPLATE.md`: wat, waarom, bronnen, wat de goedkeurder moet controleren.
- Alleen een Eco2all-goedkeurder (zie `.github/CODEOWNERS`) kan mergen. Merge = live.

## 2. Bronplicht voor specificaties en claims

- Iedere specificatie in `src/content/producten/*.json` heeft een `bron` (document, pagina, peildatum). Gebruik alleen officiële ACOND-documenten (datasheet, installatiehandleiding, certificaat) of door Eco2all aangeleverde informatie.
- **Nooit gokken, afronden of aanvullen uit geheugen.** Ontbreekt een waarde: laat hem weg en noem hem in de PR onder "Ontbrekend".
- Neem in de PR per specificatie een regel op: `waarde → document, pagina`.
- Verboden zonder meetrapport of document als bron: "stilste", "X keer stiller", "beste", "goedkoopste", besparingspercentages, terugverdientijden.
- Subsidiebedragen (ISDE) alleen met peildatum en link naar rvo.nl.

## 3. Productnamen

Schrijf modellen exact zo, en haal series nooit door elkaar:

| Serie | Modellen |
| --- | --- |
| ACOND Pro | ACOND Pro-N, ACOND Pro-R |
| ACOND Grandis | ACOND Grandis PN, ACOND Grandis PR, ACOND Grandis L |
| ACOND Aconomis | ACOND Aconomis S, ACOND Aconomis N, ACOND Aconomis R |

Pro en Grandis zijn verschillende series. Het merk schrijf je als **ACOND** (hoofdletters); in lopende tekst hoeft ® niet.

## 4. Vertrouwelijkheid (Eco2all)

Neem nooit op: inkoopprijzen, marges, kortingen, omzet, voorraad, afspraken of contracten met ACOND of dealers, persoonsgegevens van klanten of installateurs, interne plannen. Twijfel = weglaten en vragen in de PR.

## 5. Tone of voice

- Nederlands, u-vorm voor woningeigenaren; zakelijk-direct voor installateurs.
- Korte zinnen, concreet, geen verkooppraat. Leg vaktermen één keer uit voor woningeigenaren.
- Concept "Warmte met rust": rustig, degelijk, eerlijk. Geen uitroeptekens in koppen.

## 6. Huisstijl (ACOND-logomanual)

- Kleuren staan in `src/styles/global.css`: blauw `#004187` (hoofd), rood `#E30000` (alleen primaire knop/accent), lichtblauw `#009FE3`, inkt `#1D1D1B`.
- Logo alleen uit `public/logo/` (positief op licht, `-wit` op donker). Nooit vervormen, kantelen, inkleuren of natekenen; ® hoort bij het logo; vrije ruimte rondom ≥ ½ logohoogte.
- Geen stockfoto's; alleen beeld uit `public/beeld/` dat Eco2all heeft aangeleverd.

## 7. Routines

| Routine | Wat je doet |
| --- | --- |
| Blog | Nieuw bestand in `src/content/blog/` met `concept: true`, 500–900 woorden, doelgroep invullen, bronnen in frontmatter. Onderwerp uit `docs/contentkalender.md`. |
| Nieuw product | Datasheet staat in `inbox/`. Maak `src/content/producten/<slug>.json`, zet PDF in `public/downloads/`, `status: concept` tot alle specs een bron hebben; daarna voorstel `gepubliceerd`. |
| Spec-update | Vergelijk nieuwe en oude datasheet; wijzig alleen verschillen; tabel oud → nieuw in de PR. |
| Maandelijks onderhoud | `npm run build`, dode links, ISDE-peildata ouder dan 3 maanden, jaartallen, concept-artikelen ouder dan 30 dagen melden. |

Bij goedkeuring van een blog zet de goedkeurder (of jij, op verzoek in de PR) `concept: false`.

## 8. Techniek

- Astro, inhoud in `src/content/` (schema: `src/content.config.ts`). De build faalt als data niet aan het schema voldoet; los dat op, omzeil het nooit.
- `npm run build` moet slagen vóór je een PR opent. `npm run build:preview` maakt een versie met concept-artikelen.
- Oude URL's van de vorige site: voeg redirects toe in `public/_redirects`.
