# RE:THREAD

Give old things a new story. RE:THREAD is a student business concept for clothing upcycling, custom repairs and hands-on redesign workshops. The site includes an illustrative catalogue and prepares order and inquiry drafts for a manual Telegram conversation.

## Run locally

Use Node.js 20.9 or newer and npm.

```sh
npm ci
npm run dev
```

Open the development server on port 3000. Fonts and images are served locally. The app has no database, accounts, payment processing, or file uploads.

```sh
npm run lint
npm run build
npx tsc --noEmit --incremental false
npx playwright install chromium
npm test
```

The browser suite runs against the production build. Use `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/path/to/chromium npm test` if Chromium is already installed.

## Maintain the catalogue

- Add or edit an entry in [products.json](data/products.json). Use a unique `id` (such as `RT-013`) and a stable, URL-safe `slug`. The slug becomes `/shop/<slug>` when the app rebuilds.
- Change `price` and `currency` in that entry. Set `available` to false for archive pieces or `featured` to true to include a piece in the homepage collection.
- Use a category name from [categories.json](data/categories.json). Each image needs a `src`, meaningful `alt` text, and a gallery `caption`. The first image is the catalogue and gallery cover.
- Put replacement WebP images under `public/images/products/` or `public/images/stories/`. Update the JSON paths when filenames change. Keep before, process and after frames separate. Show separate material studies only as illustrations.
- Edit [services.json](data/services.json), [workshops.json](data/workshops.json), [transformations.json](data/transformations.json) and [campaign.json](data/campaign.json) to update the studio pages. Campaign entries link to transformation slugs.

The [Stitch exports](design/) are preserved for design review. [DEVELOPMENT.md](DEVELOPMENT.md) records the local asset inventory and validation.

## Configure the studio

Create an untracked `.env.local` file. Set `NEXT_PUBLIC_TELEGRAM_USERNAME` to the studio’s real public username, with or without a leading `@`. Use a username only. Restart the development server or rebuild the published app after changing public variables.

```dotenv
NEXT_PUBLIC_TELEGRAM_USERNAME=
NEXT_PUBLIC_INSTAGRAM_URL=
NEXT_PUBLIC_TIKTOK_URL=
NEXT_PUBLIC_STUDIO_EMAIL=
```

Leave unconfirmed fields blank. When Telegram is unconfigured, visitors can preview and copy drafts. Once configured, the link opens a draft that the visitor reviews and sends manually. The site does not use a Telegram bot or token.

Update the brand name, slogan, default currency, proposed location and hours in [lib/site.ts](lib/site.ts). If the brand name changes, update the display wordmarks in [the header](components/layout/header.tsx) and [footer](components/layout/footer.tsx), and the page metadata in [the root layout](app/layout.tsx). Confirm contact information, availability, pricing, delivery, and the demonstration legal copy before accepting real orders.

## Deploy through Vercel

Connect the GitHub repository to Vercel using the Next.js preset and the repository root. The default install and build commands use the npm lockfile and `npm run build`. Set the public variables in Vercel for the Preview or Production environment as appropriate. Push a feature branch to generate a preview and review it before changing the production branch.
