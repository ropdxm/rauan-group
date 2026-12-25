// Writes the web sizes that lib/image-loader.ts expects.
// node scripts/render/resize.mjs <folder with rendered PNGs>
import { readdirSync } from "node:fs";
import { join, parse } from "node:path";
import sharp from "sharp";

const input = process.argv[2];
await Promise.all(
  readdirSync(input)
    .filter((f) => f.endsWith(".png"))
    .flatMap((f) =>
      [640, 1080, 1400, 2000].map((width) =>
        sharp(join(input, f))
          .resize({ width })
          .webp({ quality: 82 })
          .toFile(`public/images/${parse(f).name}-${width}.webp`),
      ),
    ),
);
