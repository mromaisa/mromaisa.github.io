# Portfolio
Local: `npm ci`, then `npm run dev`. Tests: `npm test`.

## Deploy
1. Create a public repository named `mromaisa.github.io`.
2. In Settings, Pages, set Source to "GitHub Actions".
3. Push these files (including `.github`) to the `main` branch.
4. Open the Actions tab, wait for a green run, then visit https://mromaisa.github.io

## Editing
Change `projects.yaml` and push. Replace `public/resume.pdf` to update the resume.
Profile text is in `src/pages/index.astro`.

## Sync
Runs daily; start it by hand from Actions, "Sync and deploy", "Run workflow".
If GitHub disables the schedule after inactivity, open that page and click "Enable workflow".
