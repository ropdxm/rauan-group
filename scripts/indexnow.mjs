// Tells Yandex and Bing that the pages are new or changed. Run it after each release: node scripts/indexnow.mjs
// The key is not a secret: it only proves that the site is ours, and public/<key>.txt shows it to everyone.
import { company } from "../lib/company.ts";

const key = "e099ed65a7a18f715af4f62c0e45c698";
const host = new URL(company.url).host;

const sitemap = await fetch(`${company.url}/sitemap.xml`);
if (!sitemap.ok) throw new Error(`The sitemap answered ${sitemap.status}`);
const urlList = [...(await sitemap.text()).matchAll(/<loc>([^<]+)/g)].map((m) => m[1]);

const answer = await fetch("https://yandex.com/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `${company.url}/${key}.txt`, urlList }),
});
// 200: accepted. 202: accepted, the key is still being checked.
console.log(`${urlList.length} pages sent, answer ${answer.status}: ${await answer.text()}`);
