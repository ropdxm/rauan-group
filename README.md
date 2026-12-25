# Rauan Group landing page

Next.js (App Router) and Tailwind CSS. There is no server: the build is a static site.

```
npm run dev      # http://localhost:3000
npm run build    # static files in ./out
```

The Russian page is `/`, the Kazakh page is `/kz`.

- `lib/company.ts`: phones, WhatsApp, email. The first phone receives the WhatsApp requests.
- `lib/content.ts`: every text in Russian (`ru`) and Kazakh (`kz`). Change both together.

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
node scripts/render/render.mjs stone 1600 1000 170 renders/bitumen.png .9 .85
node scripts/render/render.mjs spill 1000 1200 130 renders/bitumen-close.png .9 .85
node scripts/render/render.mjs pellets 1800 1350 300 renders/polyethylene.png .6
node scripts/render/render.mjs front 1120 1400 170 renders/truck-front.png .75
node scripts/render/render.mjs truck 2000 1125 320 renders/freight.png .62
node scripts/render/render.mjs customs 2000 1250 420 renders/customs.png .85
node scripts/render/render.mjs post 1000 1400 380 renders/customs-post.png .85
```

Export renders with `node scripts/render/resize.mjs renders smooth`, which removes their grain.

## Type

Headings, "5 лет" and the phone numbers use Piazzolla Black through the `display` utility in `app/globals.css`. Text and buttons use Commissioner, and Montserrat is only for the logo. All three load in `components/site-document.tsx`.

A new typeface must have the Kazakh letters Ә Ғ Қ Ң Ө Ұ Ү Һ І. Many Cyrillic fonts do not. Heading sizes are set so the longest words, such as "Тасымалдаймыз" and "Товаропроизводитель", fit a 320 px phone.
