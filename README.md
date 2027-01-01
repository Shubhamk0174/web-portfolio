# Shubham Kumar · Featured work

A standalone Next.js App Router showcase with TypeScript and Tailwind CSS 4. The six projects link to their existing sites. Fonts, previews and the logo are included. No database, credentials or environment file are needed.

## Start locally

Use Node.js 24 and npm. Open a terminal in the extracted folder containing package.json and run

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To check a production build, run `npm run build` followed by `npm start`.

## Update the site

- Edit `src/content/projects.ts` to change project order, text, links and screenshots. The first link is the card's external action. The first screenshot opens by default. Keep IDs stable for shared URLs such as `/#project/halide`.
- Add new images under `public/assets/`. For a typical new card, copy the Halide entry, give it a unique ID, and replace the content and filenames. Use `art.kind` of `cover` for a photo. Set `wide` to true for a full row.
- Change categories in `src/content/types.ts`. Filter counts and the next project use the gallery data in `src/lib/gallery.ts`.
- Update email, name and LinkedIn in `src/content/profile.ts`. Page metadata and the base URL are in `src/app/layout.tsx`.
- Edit the header and footer independently in `src/components/Header.tsx` and `src/components/contact/Footer.tsx`.
- Find the grid, list and game banner utilities in `src/components/work/cardClasses.ts`. The actual media layouts live in `Artwork.tsx`. The dialog, hash routing and gallery state are separate components in the same directory.
- Keep `src/app/globals.css`. It imports Tailwind and defines the theme, responsive variants and animation tokens. There are no separate component stylesheets.

## Checks and hosting

Run `npm run lint` and `npm run check` for ESLint, TypeScript, gallery tests and local asset validation. Run `npm run format` to format source files.

Use the default Next.js build for a Next.js host. For static hosting, set `STATIC_EXPORT=1` while building and publish the contents of `out/` at the domain root. In PowerShell use

```powershell
$env:STATIC_EXPORT = "1"
npm run build
Remove-Item Env:STATIC_EXPORT
```

The contact button opens the visitor's email app. Clipboard access works on localhost and HTTPS. Inter's font licence is in `public/assets/inter-OFL.txt`.
