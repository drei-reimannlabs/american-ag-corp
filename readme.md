# American Agriculture Corporation

Astro static site set in 2026. Use Node 24 and npm.

- `npm ci` installs locked dependencies.
- `npm run dev` starts local development.
- `npm run build` generates the static site in dist/.
- `npm run preview` serves the latest build.

Edit the homepage in `src/pages/index.astro`, business navigation in `src/businesses.ts` and responsive styles in `src/style.css`.

## Assets

DM Sans and DM Serif Text are self-hosted via Fontsource. All icons including the wheat mark come from Font Awesome Free.

Unsplash photographs stored in `src/photos/` and served as responsive WebP images:

- [Fields](https://images.unsplash.com/photo-1500382017468-9049fed747ef)
- [Market](https://images.unsplash.com/photo-1471193945509-9ad0617afabf)
- [Seedlings](https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8)
- [Cattle](https://images.unsplash.com/photo-1500595046743-cd271d694d30)
- [Corn](https://images.unsplash.com/photo-1625246333195-78d9c38ad449)
- [Wheat](https://images.unsplash.com/photo-1499529112087-3cb3b73cec95)
- [Solar](https://images.unsplash.com/photo-1509391366360-2e959784a276)
- [Tractor](https://images.unsplash.com/photo-1530267981375-f0de937f5f13)
- [Milk](https://images.unsplash.com/photo-1550583724-b2692b85b150)
- [Payment](https://images.unsplash.com/photo-1556742049-0cfed4f6a45d)
- [Warehouse](https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d)

- [barn](https://images.unsplash.com/photo-1500076656116-558758c991c1)
- [pasture](https://images.unsplash.com/photo-1495107334309-fcf20504a5ab)
- [greenhouse](https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5)
- [berries](https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad)
- [eggs](https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f)
- [stand](https://images.unsplash.com/photo-1506484381205-f7945653044d)
- [rows](https://images.unsplash.com/photo-1560493676-04071c5f467b)

## Business pages

Each business in `src/businesses.ts` generates a static route under `/businesses/<slug>/`. Edit the overview, photography, questions and related links in `src/guides.ts`. The shared navigation and footer live in `src/layouts/Site.astro`.

The four planning tools in `src/components/Planner.astro` run locally in the browser. No inputs are submitted. To check them after a change, build the site and open each page with `npm run preview`.

| Page | Sample input | Expected result |
| --- | --- | --- |
| Distribution | 4 products | $10 delivery |
| Card | $50 purchase | $1.45 saved |
| Capital | $10,000 at 1.99% for 90 days | $49.07 simple interest |
| Growth | $75,000 cost, $15,000 cash, $10,000 grants | $50,000 gap |
