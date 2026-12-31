# American Agriculture Corporation

Astro static site set in 2026. Use Node 24 and npm.

- `npm ci` installs locked dependencies.
- `npm run dev` starts local development.
- `npm run build` generates the static site in `dist/`.
- `npm run preview` serves the latest build.
- `npm run check` runs Astro and TypeScript diagnostics.
- `npm test` checks the built site in Chromium, including mobile navigation, motion, downloads, filters, internal links and calculations. Run `npm run build` first. Tests use Python 3 to serve `dist/` locally. Set `CHROMIUM_PATH` or run `npx playwright install chromium` if Chromium is missing from `/usr/bin/chromium`.

## Content

Edit the homepage in `src/pages/index.astro`. The shared stylesheet is `src/style.css`, with page-specific styles in `src/styles/`. The site search in `src/data/directory.ts` pulls in stories, vacancies, businesses and answers at build time. Edit articles in `src/data/news.ts` and job descriptions in `src/data/jobs.ts`. Both collections generate detail pages. Update the downloadable press sheet in `src/data/facts.ts` when company figures change.

The shopping basket, delivery scans, financial statements and milk lots are self-contained examples. The browser calculates results and generates CSV downloads locally. Saved roles use local storage. There is no account, checkout or applicant service connected to this site. Serve the build at the root of an HTTP server so assets and links resolve correctly.

## Design

The shared type scale, colors, buttons, focus states and reduced motion rules live in `src/style.css`. Use the existing ink, body and muted text colors on paper or white. Use green for actions and selections. The metal card finishes and their swatches have separate material colors.

- `src/styles/site.css` covers navigation, search and the footer.
- `src/styles/home.css` covers the homepage and its photo directory.
- `src/styles/editorial.css` covers articles, guides, careers and directories.
- `src/styles/products.css` covers service pages, calculators and sample orders.
- `src/styles/card.css` covers the card comparison and controls. The metal faces live in `src/components/BankCard.astro`.

Use `settleValue` from `src/motion.ts` for short value changes. It cancels a previous animation when a new input arrives and respects reduced motion. Test shared layout changes on a business page with both a photo and a card in its related links.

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
- [produce](https://images.unsplash.com/photo-1464226184884-fa280b87c399)
- [soil](https://images.unsplash.com/photo-1590682680695-43b964a3ae17)
- [grower](https://images.unsplash.com/photo-1589923188900-85dae523342b)
- [apples](https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6)
- [aisle](https://images.unsplash.com/photo-1553413077-190dd305871c)
- [heifer](https://images.unsplash.com/photo-1546445317-29f4545e9d53)
- [team](https://images.unsplash.com/photo-1521737711867-e3b97375f902)
- [technician](https://images.unsplash.com/photo-1581091226825-a6a2a5aee158)
- [honey](https://images.unsplash.com/photo-1587049352851-8d4e89133924)
- [cheese](https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d)
- [payment-counter](https://images.unsplash.com/photo-1556742111-a301076d9d18)
- [harvest](https://images.unsplash.com/photo-1605000797499-95a51c5269ae)
- [tomatoes](https://images.unsplash.com/photo-1461354464878-ad92f492a5a0)
- [asparagus](https://images.unsplash.com/photo-1595855759920-86582396756a)

## Business pages

Each business in `src/businesses.ts` generates a static route under `/businesses/<slug>/`. Edit the overview, photography, questions and related links in `src/guides.ts`. The shared navigation and footer live in `src/layouts/Site.astro`.

FarmKit Card uses `src/data/card.ts` for annual fees, reward rates, fee savings and shipping allowances. The card panel, sample statement and basket calculate in integer cents. The comparison estimates a year from a typical month, including the annual fee once. Reserve delivery applies to items across eligible Midwest orders, with ten free items per calendar month.

The Distribution, Capital and Growth calculators in `src/components/Planner.astro` run locally in the browser. Growth uses equal monthly payments and a sample annual rate for planning. No inputs are submitted. To check them after a change, build the site and open each page with `npm run preview`.

| Page | Sample input | Expected result |
| --- | --- | --- |
| Distribution | 4 products | $10 delivery |
| Card | $50 of FarmKit purchases per month | $1.45 saved monthly or $17.40 yearly |
| Card | 12 Reserve items delivered in a month | 10 items covered, $25 saved that month |
| Capital | $10,000 at 1.99% for 90 days | $49.07 simple interest |
| Growth | $75,000 cost, $15,000 cash, $10,000 grants | $50,000 principal |
| Growth | $1 million dairy barn loan, 15 years, 5.75% | $8,304.10 monthly |
| Careers | $100 eligible contribution per paycheck | $200 match, $300 combined |
