# oriz-support

Source for **support.oriz.in**, the help site for every oriz.in and chirag127 project.

- Static HTML in `site/`. No build step.
- Design: [Clear Paper](https://github.com/chirag127/clear-paper), pinned to v0.2.1.
- Help requests are GitHub issues in [chirag127/support](https://github.com/chirag127/support).
- Hosting: Cloudflare Pages (free tier). `.github/workflows/deploy.yml` deploys `site/` on every push to `main`.

## Deploy (one time, in the Cloudflare dashboard)

1. Workers & Pages, Create, Pages, Connect to Git, pick `oriz-co/oriz-support`.
2. Build command: none. Output directory: `site`.
3. After the first deploy: Custom domains, add `support.oriz.in`. Cloudflare adds the DNS record.

Every push to `main` then redeploys.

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
