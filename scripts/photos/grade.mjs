// Shifts a stock photo toward the site palette: teal and grey turn navy, warm tones turn gold.
// node scripts/photos/grade.mjs <photo.jpg> <output.png> [exposure] [sky darkening 0..1]
import sharp from "sharp";

const [input, output, exposure = "1", sky = "0"] = process.argv.slice(2);
const { data, info } = await sharp(input).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const clamp = (v) => Math.min(1, Math.max(0, v));

for (let i = 0; i < data.length; i += 3) {
  const [r, g, b] = [data[i], data[i + 1], data[i + 2]].map((v) => (v / 255) * Number(exposure));
  let y = clamp(0.299 * r + 0.587 * g + 0.114 * b);
  let cb = 0.564 * (b - y);
  let cr = 0.713 * (r - y);
  // Working on the colour plane keeps the change continuous, so clouds get no hard edges.
  const cool = Math.max(0, -cr);
  const warm = Math.max(0, cr);
  cb += cool - warm * 0.12;
  cr *= 0.86;
  // Rein in the strongest colours so the picture sits next to the rendered ones.
  const calm = 1 / (1 + 0.9 * Math.hypot(cb, cr));
  cb *= calm;
  cr *= calm;
  // Navy shadows, then an S-curve.
  const shadow = (1 - y) ** 3;
  cb += 0.05 * shadow;
  cr -= 0.012 * shadow;
  y += 0.35 * (y * y * (3 - 2 * y) - y);
  const row = Math.floor(i / 3 / info.width) / info.height;
  const dim = 1 - Number(sky) * clamp(1 - row / 0.62) ** 0.8;
  y *= dim;
  cb = cb * dim + 0.06 * (1 - dim);
  data[i] = Math.round(255 * clamp(y + 1.402 * cr));
  data[i + 1] = Math.round(255 * clamp(y - 0.344 * cb - 0.714 * cr));
  data[i + 2] = Math.round(255 * clamp(y + 1.772 * cb));
}

await sharp(data, { raw: info }).png().toFile(output);
