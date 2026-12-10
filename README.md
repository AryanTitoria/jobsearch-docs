# JobSearch documentation

A docs-as-code portfolio for JobSearch v2.0.0, a college final-year team project. The application was built by the JobSearch team. This repository contains the companion guides and the Docusaurus site. [Original application source](https://github.com/AryanTitoria/JobHunt/tree/jobsearch-v2.0.0).

## Local development

Use Node.js 22 and npm.

```bash
npm ci
npm start
```

Open http://localhost:3000. On PowerShell, use `npm.cmd` if execution policy blocks the npm script shim. Run `npm run build` to check links and generate `build/`.

## GitHub Pages

Create a separate GitHub repository named `jobsearch-docs` and push these files to its `main` branch. In **Settings → Pages → Build and deployment**, select **GitHub Actions**. If the first run started before Pages was enabled, rerun **Build and deploy documentation** in the **Actions** tab. The deploy job shows the Published URL once it succeeds. The Docusaurus config derives the site path from the workflow's repository name. [Docusaurus deployment documentation](https://docusaurus.io/docs/deployment).

## Maintain the guides

Edit Markdown in `docs/`. Sidebar order lives in `sidebars.cjs`. Check procedures against the matching application release, use fictional resume details in examples, and run a production build before publishing changes.
