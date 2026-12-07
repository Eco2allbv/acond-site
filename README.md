# acond.nl

Nieuwe website voor ACOND in Nederland, eigendom van Eco2all. Gebouwd met [Astro](https://astro.build) en onderhouden door Claude Code. **Elke wijziging gaat via een pull request en wordt pas live na goedkeuring door Eco2all.**

## Structuur

| Map | Inhoud |
| --- | --- |
| `src/content/series/` | De drie series (JSON) |
| `src/content/producten/` | Eén JSON per model, specificaties met bron |
| `src/content/blog/` | Artikelen (Markdown) |
| `src/pages/` | Paginasjablonen |
| `public/logo/` | Officiële ACOND-logo's uit de logomanual |
| `inbox/` | Nieuwe datasheets en foto's om te verwerken |
| `docs/` | Contentkalender en geplande routines |
| `CLAUDE.md` | Spelregels voor Claude |

## Lokaal draaien

```bash
npm install
npm run dev            # ontwikkelserver
npm run build          # productieversie (zonder concepten) in dist/
npm run build:preview  # met concept-artikelen, in dist-preview/
```

## Live zetten

1. Koppel de repository aan Cloudflare Pages, Netlify of Vercel (build: `npm run build`, map: `dist`).
2. Zet in GitHub *branch protection* op `main`: pull request verplicht, 1 goedkeuring, code-owner review verplicht, check "Controle" verplicht.
3. Vul `.github/CODEOWNERS` met de Eco2all-goedkeurders.
4. Voeg het secret `ANTHROPIC_API_KEY` toe voor `@claude` in pull requests.
