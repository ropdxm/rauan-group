# Rauan Group landing page

Next.js (App Router) and Tailwind CSS. There is no server: the build is a static site.

```
npm run dev      # http://localhost:3000
npm run build    # static files in ./out
```

Russian pages start at `/`, Kazakh pages at `/kz/`. Each language has a home page, six service pages (`/bitum/`, `/polietilen/`, `/selhozprodukciya/`, `/logistika/`, `/tamozhnya/`, `/sklady/`), two pages about one part of a service (`/dostavka-iz-kitaya/`, `/zheleznodorozhnye-perevozki/`) and `/kontakty/`.

- `lib/company.ts`: phones, WhatsApp, email, the 2GIS and TikTok links. The first phone receives the WhatsApp requests. The office address is `place` in `lib/content.ts`.
- `lib/content.ts`: the texts of the home page, menu, forms and footer in Russian (`ru`) and Kazakh (`kz`). Change both together.
- `lib/pages.ts`: the texts of the service pages, their search titles and descriptions, in both languages.
- `lib/topics.ts`: the same for the pages about one part of a service. `parent` is the service their request form starts with.
- `lib/routes.ts`: the address of each page.
- `components/landing.tsx`, `components/service-page.tsx`, `components/contacts-page.tsx`: the order of the sections.
- `components/request-context.tsx`: the request itself. The card in the hero, every "В заявку" button and the form at the bottom all fill the same one.
- `lib/map.ts`: the dotted map of the five countries, written by `node scripts/map.mjs`.

## Search engines and hosting

The build writes `sitemap.xml`, `robots.txt`, `404.html`, the language pairs and the company data for Google and Yandex. All of them take the site's address from `url` in `lib/company.ts`. Change that one line when the domain is bought.

After each release, `node scripts/indexnow.mjs` tells Yandex and Bing which pages to read again. Google does not take part: there, add the site in Search Console and send it `sitemap.xml`. The codes that prove the site is ours go into `verification` in `lib/company.ts`.

A new page needs a name in `PageId` (`lib/content.ts`), an address in `lib/routes.ts`, texts in both languages, and a picture in `components/service-hero.tsx` and `scripts/og.mjs`. Make one only when there is something real to say: pages that repeat each other with another city or grade in the title do harm.

Do not change the address of a page once search engines know it. If it must change, redirect the old one.

Pages are folders with an `index.html`, so `out` works on any web hosting. A `.kz` domain must be served from a server in Kazakhstan with an SSL certificate (order 38/НҚ of 13 March 2018, point 16), and Vercel has none there.

`public/og` holds the pictures shown when a link is shared. `node scripts/og.mjs` makes them from `public/images`. `node scripts/icons.mjs` makes the other icons and `public/logo.png` from `app/icon.svg`.

The design before the competitor-based layout is saved under the git tag `design-1-piazzolla`.

## Pictures

`public/images` holds each picture in four widths. Put PNG originals in one folder and run:

```
node scripts/render/resize.mjs renders
```

`wheat-field` and `wheat` are photos under the Unsplash License, shifted to the site's navy and gold:

- wheat-field: Dana Ward, https://unsplash.com/photos/aSpNZy7rXnQ
- wheat: Jacek Dylag, https://unsplash.com/photos/tThzcOnd93o

```
node scripts/photos/grade.mjs field.jpg renders/wheat-field.png 1.02 .5
node scripts/photos/grade.mjs ears.jpg renders/wheat.png 1.04
```

The others are 3D renders from `scripts/render/scene.html`. Replace any of them with a real photo of the same name.

```
node scripts/render/render.mjs roller 2000 1250 220 renders/roller.png .85
node scripts/render/render.mjs spill 1000 1200 130 renders/bitumen-close.png .9 .85
node scripts/render/render.mjs pellets 1800 1350 300 renders/polyethylene.png .6
node scripts/render/render.mjs front 1120 1400 170 renders/truck-front.png .75
node scripts/render/render.mjs truck 2000 1125 320 renders/freight.png .62
node scripts/render/render.mjs haul 2000 1125 230 renders/haul.png .8
node scripts/render/render.mjs sunset 2000 1250 420 renders/sunset.png .8
node scripts/render/render.mjs yard 1400 1050 350 renders/handling.png .72
node scripts/render/render.mjs rail 1600 1000 300 renders/rail.png .68 .25
node scripts/render/render.mjs customs 2000 1250 420 renders/customs.png .85
node scripts/render/render.mjs post 1000 1400 380 renders/customs-post.png .85
node scripts/render/render.mjs warehouse 2000 1250 420 renders/warehouse.png .78 .35
```

Export renders with `node scripts/render/resize.mjs renders smooth`, which removes their grain.

## Type

Headings, "5 лет" and the phone numbers use Piazzolla Black through the `display` utility in `app/globals.css`. Text and buttons use Commissioner. Both load in `components/site-document.tsx`. The logo is Montserrat drawn as shapes in `components/logo.tsx`, so no page loads that font.

A new typeface must have the Kazakh letters Ә Ғ Қ Ң Ө Ұ Ү Һ І. Many Cyrillic fonts do not. Heading sizes are set so the longest words, such as "Тасымалдаймыз" and "Товаропроизводитель", fit a 320 px phone.
