// Writes the web sizes that lib/image-loader.ts expects.
// node scripts/render/resize.mjs <folder with PNGs> [smooth]
// "smooth" removes the grain of a render. Leave it out for photos.
import { readdirSync } from "node:fs";
import { join, parse } from "node:path";
import sharp from "sharp";

const [input, smooth] = process.argv.slice(2);
await Promise.all(
  readdirSync(input)
    .filter((f) => f.endsWith(".png"))
    .flatMap((f) =>
      [640, 1080, 1400, 2000].map(async (width) =>
        sharp(smooth ? await sharp(join(input, f)).median(3).toBuffer() : join(input, f))
          .resize({ width })
          .webp({ quality: 82 })
          .toFile(`public/images/${parse(f).name}-${width}.webp`),
      ),
    ),
);
