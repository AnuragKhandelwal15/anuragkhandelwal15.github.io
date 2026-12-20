# Anurag Khandelwal — Engineering Leadership Portfolio

A responsive static portfolio made with React, Vite, Tailwind CSS, Lucide and Framer Motion. No backend, paid platform, or API keys required.

## Local development

Install Node.js 22.12+ (an active LTS release is recommended).

```bash
npm ci
npm run dev
```

Open the local URL shown by Vite. Production build:

```bash
npm run build
npm run preview
```

The generated static files are in `dist/`. The site uses relative asset paths and anchor navigation so it also works as a GitHub Pages project site.

## Review before publishing

- Career facts, dates, projects, skills, certifications, awards and recommendations are drawn from supplied LinkedIn exports and certificates. Review all content and confirm permission for public use of employer/client details, credential documents, and the named recommendation summaries.
- Business figures remain private. Only team growth and completed transition count are shown, plus years of experience. No revenue, savings, user counts or performance percentages are included.
- The supplied professional portrait and certificate files are included. The approved December 2026 two-page résumé is included in a public version with the personal phone number removed. Do not upload the private recruiter version.
- Public email and social links are exposed on the site. No information is collected or submitted to a backend.
- Credentials without supplied evidence are listed without download links; recs are paraphrased summaries, not verbatim quotes. No direct credential verification links were supplied.
- Review the certificate PDFs and images before publishing; they may contain issuer signatures and credential IDs.

## Maintain the content

Edit `src/profile.js` for bio, achievements, roles, project examples, skills, certifications, email and links. Update the metadata and Person JSON-LD in `index.html` if your profile changes.

To replace the supplied photograph, put `portrait.jpg` in `public/`, then set the `photo` field in `src/profile.js` to `'portrait.jpg'`. To update the downloadable public résumé, replace `public/Anurag-Khandelwal-Resume-Public.pdf` (never include your private phone number) or set the `resume` property to the new filename. Set a certification’s `file` to a relative path in public/ for supporting evidence. With default settings the site has working email, LinkedIn and GitHub links.

## Free GitHub Pages deployment (recommended)

GitHub's user-site address is tied to the account's exact username. For your current username **AnuragKhandelwal15**, create a repository named **anuragkhandelwal15.github.io** under that account. Its user-site URL will be **https://anuragkhandelwal15.github.io/** after a successful deployment. The requested address without 15 is not automatically available. If you want it specifically, the corresponding username must be available and controlled by you; consider the consequences of a username change rather than changing it casually.

1. Go to https://github.com/new and create the public empty repository above, without initializing a README.
2. Unzip the project. In the directory containing package.json:

```bash
git init
git add .
git commit -m "Launch engineering leadership portfolio"
git branch -M main
git remote add origin https://github.com/AnuragKhandelwal15/anuragkhandelwal15.github.io.git
git push -u origin main
```

3. In GitHub, open the repository → Settings → Pages → Build and deployment → Source → **GitHub Actions**.
4. In the Actions tab, open the included **Deploy portfolio to GitHub Pages** workflow. Run it manually if the first push did not deploy while Pages was being enabled.
5. Open your live URL after the workflow completes. Enable/verify HTTPS in Settings → Pages when offered.

The included `.github/workflows/deploy.yml` installs locked dependencies, builds the site, and publishes only dist. Future pushes to main redeploy it automatically. Free GitHub Pages requires a public repository on GitHub Free; don't commit sensitive data or private credentials.

Docs: https://docs.github.com/en/pages/quickstart and https://vite.dev/guide/static-deploy.html

## Alternative: Cloudflare Pages

1. Push the source to a GitHub repository (the same repository works).
2. Open https://dash.cloudflare.com → Workers & Pages → Create application → Pages / Import an existing Git repository.
3. Connect your GitHub account and choose the repository.
4. Configure:
   - Project name: anuragkhandelwal (if available)
   - Production branch: main
   - Framework preset: React/Vite, or None
   - Build command: npm run build
   - Build output directory: dist
   - Root directory: repository root (leave default)
   - Environment variable NODE_VERSION: 22
5. Deploy. The assigned address will be a pages.dev subdomain, e.g. https://anuragkhandelwal.pages.dev/ if available.
6. Every future push to main triggers a deployment. Custom domains can be connected separately; their registration may cost money.

Docs: https://developers.cloudflare.com/pages/get-started/git-integration/

## Publishing checklist

- Review all career details and permissions, test links and download résumé.
- Test navigation and theme in a mobile and desktop browser.
- Select the appropriate hosting service. Don't publish private files or information.
- Once the final public URL is known, optionally set an absolute canonical URL and og:url in index.html and add sitemap.xml and robots.txt. No placeholder canonical URL is shipped.

## Project layout

- src/profile.js — structured portfolio content
- src/main.jsx — React UI and interactions
- src/styles.css — Tailwind import, responsive theme and print styles
- public/ — static assets
- .github/workflows/deploy.yml — Pages workflow
- index.html — page shell and SEO metadata
- vite.config.js — build configuration

