# oriz-support

Source for **support.oriz.in**, the help site for every oriz.in and chirag127 project.

- Astro 7 static site in `site/src/`. From `site/`, run `pnpm run build`; output is `site/dist/`. A fresh checkout needs the dependencies declared in `site/package.json` and the linked ORIZ shared packages before building.
- Design: `@chirag127/oriz-design` and `@chirag127/oriz-shell` from oriz-kit (`file:` links), same look as oriz-finance.
- Help requests are GitHub issues in [chirag127/support](https://github.com/chirag127/support).
- Hosting: Cloudflare Pages (free tier). `.github/workflows/deploy.yml` uploads `site/dist/` on pushes to `main`; it does not install dependencies or build the site.

## Deploy

The current `.github/workflows/deploy.yml` runs `wrangler pages deploy dist` from `site/` on every push to `main` (Cloudflare Pages Direct Upload project `oriz-support`). It requires prebuilt output, but `dist/` is ignored and the workflow has no build or artifact-download step. A fresh workflow checkout therefore has no deployable output. Do not treat this workflow as a verified release pipeline.

- Secrets: `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` (repo secrets).
- Domain: `support.oriz.in`, a proxied CNAME to `oriz-support.pages.dev`.
- Do not also connect the repo with Cloudflare "Connect to Git", or each push deploys twice.

## Naming scheme for oriz repos

| Site | Repo |
| --- | --- |
| oriz.in | `oriz-www` |
| support.oriz.in | `oriz-support` |
| blog.oriz.in | `oriz-blog` |
| docs.oriz.in | `oriz-docs` |
| status.oriz.in | `oriz-status` |
| `<tool>`.oriz.in | `oriz-<tool>` |

One repo per subdomain, lowercase, hyphens only.

Owner: every repo lives on [chirag127](https://github.com/chirag127). The `oriz-co` organization only holds a profile README.
