# Heroes — HR & Talent Management Dashboard

Dibuat oleh [Lalu Arif Trasna Ashari](https://github.com/LALUARIFTA) · [Portofolio](https://porto.laluarif.site/)

A responsive HR & talent management dashboard template. Track team productivity, contributors, employee turnover, jobs, and workspace credits — all in one polished, mobile-friendly interface.

[![Deploy to GitHub Pages](https://github.com/LALUARIFTA/heroes_hr_talent_management_dashboard/actions/workflows/deploy.yml/badge.svg)](https://github.com/LALUARIFTA/heroes_hr_talent_management_dashboard/actions/workflows/deploy.yml)

> 🔗 **Live demo:** <https://laluarifta.github.io/heroes_hr_talent_management_dashboard/>

## Preview

![Heroes HR & Talent Management Dashboard](assets/img/preview-dashboard.png)

## Features

- **Dashboard overview** — contributors heatmap, employee turnover gauge, and quick team snapshot.
- **Team & people directory** — search, filter, sort, bulk-select, and edit employees.
- **Jobs & recruitment** — job pipeline with applicant stats, filters, and status management.
- **Analytics & reports** — department charts, retention analytics, and report management.
- **Credits & workspace settings** — top-up hero credits, transactions, and workspace preferences.
- **Dark / light mode** with persisted preferences.
- **Fully responsive** — collapsible sidebar and mobile drawer navigation.
- **Demo data** persisted in `localStorage` with one-click reset.

## Tech Stack

| Layer      | Choice                                                        |
| ---------- | ------------------------------------------------------------- |
| Markup     | Semantic HTML5                                                |
| Styling    | [Tailwind CSS](https://tailwindcss.com/) (CDN) + custom CSS   |
| Charts     | [Chart.js](https://www.chartjs.org/) v4                       |
| Icons      | [Lucide](https://lucide.dev/)                                 |
| Font       | [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) |
| Logic      | Vanilla JavaScript (no build step, no framework)              |

## Project Structure

```
heroes_hr_talent_management_dashboard/
├── index.html                  # Entry point (markup + layout)
├── assets/
│   └── img/
│       └── preview-dashboard.png   # README preview image
├── src/
│   ├── css/
│   │   └── styles.css          # Custom styles & animations
│   ├── data/
│   │   └── .gitkeep            # Reserved for optional external datasets
│   └── js/
│       └── app.js              # App state, router, and interactions
├── docs/                       # Reserved for project documentation
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages deployment
├── .gitignore
├── .nojekyll
├── LICENSE
└── README.md
```

## Run Locally

No build tools or dependencies are required — just serve the folder.

```bash
# Option A: Python
python -m http.server 8000

# Option B: Node.js
npx serve .

# Option C: VS Code "Live Server" extension
```

Then open <http://localhost:8000>.

## Deploy

The repository auto-deploys to GitHub Pages on every push to `main` via the
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) workflow.

1. Go to **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. Push to `main` — the live URL is
   `https://<username>.github.io/heroes_hr_talent_management_dashboard/`.

## License

[MIT](LICENSE)
