// The icon for phones, for old browsers and for search results, all made from app/icon.svg: node scripts/icons.mjs
import { writeFile } from "node:fs/promises";
import sharp from "sharp";

const png = (size) => sharp("app/icon.svg", { density: (72 * size) / 32 }).resize(size).png().toBuffer();
const [small, apple, logo] = await Promise.all([png(48), png(180), png(512)]);

// An .ico file is a 22 byte header and a PNG inside.
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header.writeUInt8(48, 6);
header.writeUInt8(48, 7);
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(small.length, 14);
header.writeUInt32LE(22, 18);

await Promise.all([
  writeFile("app/favicon.ico", Buffer.concat([header, small])),
  writeFile("app/apple-icon.png", apple),
  writeFile("public/logo.png", logo),
]);
