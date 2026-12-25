# Rauan Group landing page

Next.js (App Router) and Tailwind CSS. There is no server: the build is a static site.

```
npm run dev      # http://localhost:3000
npm run build    # static files in ./out
```

Contacts, registry details, services and form fields are in `lib/company.ts`.

The pictures in `public/images` are rendered locally from `scripts/render/scene.html`:

```
node scripts/render/render.mjs truck 2000 1125 320 renders/freight.png .62
node scripts/render/resize.mjs renders
```

To use real photos instead, put them in `renders` as `bitumen.png`, `freight.png`,
`handling.png` and `wholesale.png`, then run the second command.
