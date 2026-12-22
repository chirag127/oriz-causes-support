# oriz-support rules

## Commands

Run in `site`; commands come from `site/package.json`.

- Install: `pnpm install`.
- dev: `pnpm run dev`.
- build: `pnpm run build`.
- test: `pnpm run test`.
- preview: `pnpm run preview`.

## Ownership

- This scope is `subs/oriz-causes/subs/oriz-causes-support` inside the ORIZ family.
- Repository knowledge: [okf/index.md](./okf/index.md).
- Family instructions: [oriz-site AGENTS.md](../../../../AGENTS.md).
- Workspace standards: [C:/ws/AGENTS.md](../../../../../../../../AGENTS.md).
- Parent bundle: [okf/index.md](../../okf/index.md).
- Put implementation details and review lessons in the owning repository bundle. Work in the child first, then update parent Git pointers bottom-up.

## Rules

- Keep credentials out of tracked files. Preserve existing child work. Do not create CLAUDE.md or log.md.
