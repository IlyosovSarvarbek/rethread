# RE:THREAD development

The feature branch builds on the existing Next.js 16.4.6 and React 19.3 application. Use the App Router with server-rendered pages, typed local JSON, and client components for catalogue controls, inquiries and motion.

## Milestones

- Foundation. Reviewed the desktop and mobile homepage, catalogue and RT-006 product exports, plus the design system. Added the motion and icon libraries and local font packages.
- Design system and shared layout. Established canvas and paper surfaces, four local type families, focus states, and shared photography, buttons and accordions. Added desktop navigation, a native mobile menu dialog, footer and branded 404.
- Content and homepage. Imported the twelve Stitch catalogue entries and added typed access, five services, three workshops, three stories and campaign examples. Built the full editorial homepage and connected its overlapping image frames, catalogue cards and story sections to optimized local WebP assets.
- Store and inquiries. Built catalogue search, category chips, price sorting, availability filtering, result count and empty state. Added the remaining catalogue photography and two studio images. Added static product routes, galleries, related pieces and garment passports. Wired product-specific Telegram drafts, personalization, and mobile ordering. No real studio account is configured.
- Studio pages. Built the campaign and transformation request pages, draft-only forms, and before/after story routes with a keyboard-operable comparison slider. Completed the five service pages, three workshop pages, and the about, contact, FAQ and demonstration legal pages.
- Validation. Check the production build, responsive rendering and customer journeys in Chromium.

## Asset inventory

The six HTML files under `design/` are the visual references. The design system mentions component sheets, which were absent from the checkout. The desktop home and detail exports embed the same Signature Crossbody image. Most other photos point to Google-hosted Stitch assets. The Cloud network returned HTTP 403 for that host. The site will use the embedded photograph and local illustrative alternatives, with original references left in place.

Space Grotesk, Manrope, Cormorant Garamond and Space Mono will be served locally. The Cloud machine also denied Google Fonts requests, so the build uses no remote font downloads.

- Motion foundation. Added scoped GSAP animation, Lenis synchronization, masked hero type, layered parallax and a reduced-motion mode.
- Scroll storytelling. Added pinned desktop transformation and collection timelines with progress indicators, staged offering entrances, and campaign collage assembly. Mobile and reduced-motion layouts use native scrolling.
- First browser pass. Checked key routes at 1440, 1280, 768, 390 and 360 pixels. Applied compact mobile filters, paired gallery previews and correct HTTP 404 handling for unknown catalogue and studio slugs.
- Motion refinement. Added word masks, a mouse-only hero CTA effect, disclosure transitions and consistent desktop section geometry before motion mounts.

- Final QA. Verified the clean install, production build, TypeScript, ESLint and all 13 Chromium tests. A separate build with a test username verified the configured Telegram link without sending a message. Made the mobile transformation strip keyboard-scrollable.

- Final visual pass. Corrected spacing for individually animated words after inspecting the pinned transformation at desktop size and the editorial typography at tablet size.
