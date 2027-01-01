// The pictures shown when a link to the site is shared: node scripts/og.mjs
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const pictures = {
  home: "haul",
  bitumen: "roller",
  polyethylene: "polyethylene",
  agro: "wheat-field",
  logistics: "sunset",
  customs: "customs",
  warehouse: "warehouse",
  china: "handling",
  railway: "rail",
};

await mkdir("public/og", { recursive: true });
await Promise.all(
  Object.entries(pictures).map(([name, source]) =>
    sharp(`public/images/${source}-2000.webp`)
      .resize(1200, 630, { position: "attention" })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(`public/og/${name}.jpg`),
  ),
);
