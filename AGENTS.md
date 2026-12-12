# oriz-support rules

- Astro 7 static site in `src/`. Uses `@chirag127/oriz-design` and `@chirag127/oriz-shell` from oriz-kit via `file:` links. Use shared tokens and Tailwind classes; never hard-code colours or font sizes.
- Look follows oriz-finance: full width, left sidebar, rounded card grid, 18px reading text.
- Every page: skip link, landmarks, one H1, links underlined. Build with `npm install --legacy-peer-deps && npm run build`.
- Keep personal details, tokens and private notes out of this public repo.
