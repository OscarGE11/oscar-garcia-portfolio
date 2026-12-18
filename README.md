# Óscar García

Bilingual static portfolio built with Astro. Use Node 24 and pnpm 10.

Cloudflare Pages builds `main` with `pnpm build` and publishes `dist/` at https://oscarge.dev/.

- `pnpm install --frozen-lockfile`
- `pnpm dev`
- `pnpm check`
- `pnpm build` generates Spanish and English pages in `dist/`.
- `pnpm preview` serves the production build.

Update copy in src/translations.ts and project links in src/pages/[...lang].astro. Keep WebP screenshots in public/images.
