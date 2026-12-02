# RE:THREAD development

The implementation builds on the existing Next.js 16.4.6 and React 19.3 project. The App Router renders static editorial content and generates detail pages from local JSON. Client components handle the mobile menu, gallery, catalogue, Telegram drafts and motion.

## Milestones

| Area | Shipped work |
| --- | --- |
| Foundation | Reviewed all six desktop and mobile Stitch exports plus the design system. Installed GSAP, ScrollTrigger, @gsap/react, Lenis, Lucide and local fonts. |
| Design system and shell | Warm canvas, paper and charcoal surfaces, four local type families, fabric-style rules, editorial frames, responsive navigation, native mobile dialog, closing footer and branded 404. |
| Content | Twelve catalogue entries retain the exported IDs, names, categories, USD prices and availability. Separate JSON describes the five services, three workshops, three garment studies and campaign examples. |
| Homepage | Split editorial hero, forgotten wardrobe, transformation, offerings, collection, personalization, process, workshops, campaign, community and closing sections. |
| Motion | Masked hero lines, independent foreground and image motion, word reveals, reduced-motion support, Lenis on fine-pointer desktop, two pinned sequences with progress, layered offering and collage entrances, and a footer reveal. Short or narrow viewports use unpinned sections and native horizontal scrolling. |
| Storefront | Search by name or ID, category filters, availability, price sorting, counts and reset. Product details include a responsive gallery, care details, related items and previous-life passports. |
| Inquiries | Product and personalization drafts, workshop and repair inquiries, a transformation form, a campaign submission form and studio contact. Public username configuration controls the Telegram handoff. |
| Studio pages | Services and workshop details, paired transformation gallery and keyboard comparison, campaign, about, contact, FAQ, privacy and terms. |

## Asset inventory

| Location | Source and intended replacement |
| --- | --- |
| `design/` | Six desktop and mobile Stitch HTML exports and design system. The component sheets mentioned by the design system were absent. Original files are preserved. |
| `public/images/products/signature-crossbody.webp` | Optimized from the photo embedded in the desktop Stitch exports. |
| `public/images/products/*.webp` | The other eleven product covers are generated editorial illustrations based on the corresponding catalogue descriptions. Replace with real product photographs at the same paths or update each product’s JSON. |
| `public/images/editorial/*.webp` | Generated patchwork fashion portrait and accessible-style studio illustration. Replace these two images with approved campaign photographs. |
| `public/images/stories/*.webp` | Generated separate source-garment, worktable, finished denim bag, fabric detail and workshop studies. They illustrate possible outcomes and do not document actual production or customers. Replace each stage independently when documented photography is available. |
| Fontsource packages | Local Space Grotesk, Manrope, Cormorant Garamond and Space Mono. |

Stitch’s other images are external URLs at `lh3.googleusercontent.com`, which returned HTTP 403 through the Cloud network. The exported photography for those scenes and the RT-006 detail views could not be downloaded. The studio and stitching studies serve as clearly labeled additional RT-006 views. For single-photo products, the gallery provides a detail crop.

## Decisions and validation

- Unknown product, service, workshop and transformation slugs initially streamed a branded 404 UI with HTTP 200. The app now pre-generates the finite JSON routes and returns a true HTTP 404 for unknown slugs.
- Playwright covers the main and data-driven routes, missing slugs, search, categories, price and availability filters, product images, gallery navigation, personalization, Telegram encoding, inquiry drafts, keyboard comparison, pinned sections, motion cleanup, reduced motion and the mobile menu. Chromium checks include 1440, 1280, 768, 390 and 360 pixels.
- Reviewed desktop and mobile screenshots of the home, shop, Color Story Tote, campaign and mobile menu against the matching Stitch exports. The campaign route uses the homepage campaign section as its design reference.
- The site is a student business concept. Telegram, email, social URLs, location and opening hours are pending configuration. Product pricing and availability, workshop details, campaign stories and legal text are illustrative.
- Final validation passed with a clean npm install, ESLint, TypeScript, a production build and all 13 Playwright tests. The separate test-username build passed its two Telegram checks. No message was sent.
- The follow-up axe scan reported no WCAG A/AA violations on the six scanned pages at desktop and mobile widths after the transformation strip received keyboard focus.
