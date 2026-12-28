# Daniel Aguilar portfolio

A static recruiter-facing portfolio. The public files live in `site/` and can be served without a build or installed packages.

## Edit and preview

Update the homepage copy and contact links in `site/index.html` and the visual styles in `site/styles.css`. Run `node preview.mjs` and open http://127.0.0.1:4173/. Use a supported Node.js release. The preview listens on localhost and returns the custom 404 for unknown paths.

## GitHub access

Keep the portfolio in a dedicated repository under Daniel’s GitHub account. In **Settings → Collaborators**, give write access only to people Daniel approves. The public can fork the repository and propose pull requests. Commit only portfolio files and review the staged files before pushing.

Protect `main` with a rule that requires a pull request, applies to administrators, and blocks force pushes and branch deletion. While Daniel is the sole maintainer, use zero required approving reviews so he can merge his own changes. If a second approved maintainer joins, require one approving review and dismiss stale approvals. Check GitHub’s documentation for [protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches).

## Hosting

GitHub Pages deploys the public assets enumerated in `.github/workflows/pages.yml` from `main`. In **Settings → Pages**, choose **GitHub Actions** and set the custom domain to `daniel-aguilar.com`. Verify domain ownership in the GitHub account’s Pages settings and keep the verification TXT record at Porkbun. Verify HTTPS and the custom 404 once DNS has updated. To roll back, revert the change through a pull request on `main`.

## Web analytics

View visits and page views in **Cloudflare → Web Analytics → daniel-aguilar.com**. The homepage embeds the browser-side beacon for this hostname. The localhost preview's stricter security policy keeps preview visits out of the dashboard. To disable collection, remove the beacon script and its two Cloudflare permissions from the homepage’s Content Security Policy.
