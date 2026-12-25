// Path-traces the page imagery with headless Edge or Chrome on the local GPU.
// node scripts/render/render.mjs <scene> <width> <height> <samples> <output.png> [exposure] [contrast 0..1]
import { execFile } from "node:child_process";
import { existsSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const [scene, w, h, n, output, ex = ".75", k = "0"] = process.argv.slice(2);
const browser = [
  process.env.BROWSER_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
].find((p) => p && existsSync(p));
const url = pathToFileURL(fileURLToPath(new URL("./scene.html", import.meta.url)));
url.search = new URLSearchParams({ s: scene, w, h, n, ex, k }).toString();

execFile(
  browser,
  [
    "--headless=new", "--dump-dom", "--no-first-run", "--force_high_performance_gpu",
    "--disable-gpu-watchdog", `--user-data-dir=${mkdtempSync(join(tmpdir(), "render-"))}`,
    url.href,
  ],
  { maxBuffer: 1 << 28, timeout: 540_000 },
  (error, stdout) => {
    const data = stdout?.match(/DATA data:image\/png;base64,(\S+) END/);
    if (!data) {
      console.error(stdout?.match(/ERR [^<]*/)?.[0] ?? error ?? "no image");
      process.exit(1);
    }
    writeFileSync(output, Buffer.from(data[1], "base64"));
    console.log(scene, stdout.match(/INFO [^\n]*/)[0]);
  },
);
