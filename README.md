# Daniel Sadig’s portfolio

A React and TypeScript portfolio built with Vite. The homepage includes a research profile, filterable publications, BibTeX citations and selected projects. Previous Experience is a separate static page. The site serves its fonts, images and résumé locally.

## Run locally

Open a terminal in the extracted or cloned `Portfolio` folder. On Windows, use Anaconda Prompt if your regular shell does not recognize Conda.

```sh
conda create -n portfolio -c conda-forge --file requirements.txt
conda activate portfolio
npm ci
npm run dev
```

Open the local URL Vite prints, usually [http://localhost:5173/](http://localhost:5173/). Stop the server with Ctrl+C. On later visits, activate the environment and run `npm run dev`.

`requirements.txt` is a Conda package list. It installs Node.js 24, which includes npm. The JavaScript packages and versions are in `package.json` and `package-lock.json`. If you already have Node.js 24, start at `npm ci`.

## Review the production build

```sh
npm run build
npm run preview
```

The build checks TypeScript and writes both pages to `dist/`. Open the preview URL printed by Vite. Test the Publications and Selected Projects links, the Previous Experience page, and the résumé PDF. Previewing locally does not publish anything.

## Update the portfolio

- Edit papers, project descriptions, employers and external links in [src/data.ts](src/data.ts).
- Edit the introduction, navigation and page components in [src/main.tsx](src/main.tsx).
- Change the layout and colors in [src/style.css](src/style.css). The research illustrations are original decorative SVGs in [src/Artwork.tsx](src/Artwork.tsx).
- Replace the portrait or logos in [public/images](public/images) or the downloadable [résumé](public/Daniel-Sadig-Resume.pdf) in `public/`. Check the PDF for private contact information before committing.
- The [main résumé](https://github.com/SadigDaniel/DanielSadigResume/blob/main/main.tex) supplies the project list. The portrait comes from [Google Scholar](https://scholar.google.ca/citations?user=sG0nkgEAAAAJ&hl=en). Rogers and RBC artwork comes from the [original portfolio](https://github.com/SadigDaniel/DanielsPortfolio/tree/main/my-portfolio/src/Images/jobIcon). The university logo comes from [TMU](https://www.torontomu.ca/).

## Deploy only after local review

The [GitHub Pages workflow](.github/workflows/pages.yml) runs manually. Pushing to `main` does not trigger a deployment.

1. In the GitHub repository, open **Settings → Pages**. Under **Build and deployment**, choose **GitHub Actions** as the source.
2. Open **Actions → Deploy portfolio to GitHub Pages → Run workflow** and select `main`.
3. When the deployment job succeeds, open the URL it reports. With GitHub’s default domain, the expected address is `https://sadigdaniel.github.io/Portfolio/`.

The build uses relative paths, so the same files work at the root of a domain or under the repository path. No custom domain is configured.
