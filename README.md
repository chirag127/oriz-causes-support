# oriz-support

Source for **support.oriz.in**, the help site for every oriz.in and chirag127 project.

- Static HTML in `site/`. No build step.
- Design: [Clear Paper](https://github.com/chirag127/clear-paper), pinned to v0.2.1.
- Help requests are GitHub issues in [chirag127/support](https://github.com/chirag127/support).
- Hosting: Cloudflare Pages (free tier). `.github/workflows/deploy.yml` deploys `site/` on every push to `main`.

## Deploy

Automatic. `.github/workflows/deploy.yml` runs `wrangler pages deploy site` on every push to `main` (Cloudflare Pages Direct Upload project `oriz-support`).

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

Owner: anything that can be monetized lives in the [oriz-co](https://github.com/oriz-co) organization. Personal projects stay under chirag127.
