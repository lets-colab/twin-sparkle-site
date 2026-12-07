# Twin Sparkle — V5 Impeccable polish

Preview: https://lets-colab.github.io/twin-sparkle-site/

This is a **design preview**, not a product catalogue, payment or inventory system. The original 3D geometry, shaders, film, images, reduced-motion behavior, collection enquiry flow and supplied Facebook link are preserved. The 2026-12-07 Impeccable pass improves copy legibility and loading architecture only; it does not certify the visuals as product-accurate or photorealistic.

## Changes from review release `a78ad76dc2182cb40861a6e0acb8880e25500232`

- Separate original film and stills into independently cached static assets, removing repeated embedded images. The hero image is preloaded, while the original motion/3D control remains in charge of film playback. Initial HTML reduced from 3,466,225 to 108,174 bytes; that is an HTML payload improvement, not a verified real-user Core Web Vitals improvement.
- Keep the V5 cinematic design language and type family; reduce letter spacing and unnecessary uppercase text in longer section descriptions, and shorten overlong lines.
- Make secondary section introductions distinct, eliminating repetitive `02 / 03 / 04` patterns while retaining first-scene semantics.
- Preserve mobile layout, keyboard focus, accessibility live status and reduced-motion preference.
- Keep the `noindex,nofollow` preview metadata and the client-provided Facebook URL; no fake inventory, price, checkout or unverified contact methods.

## Deployment

Static GitHub Pages from `main` at root, without a separate build step. Use `node --test tests/release.test.mjs` to check media integrity and essential public behavior before deployment. Browser QA must additionally verify mobile, tablet, desktop, reduced-motion and interactive 3D modes. Git history retains the exact former single-document review build as rollback baseline.

## Limitations

The bag and footwear images are illustrative concepts; the jewelry is a rendered concept. Photoreal product asset replacement requires authoritative rights-cleared brand media and separate visual approval. Do not misrepresent illustrations as actual inventory.
