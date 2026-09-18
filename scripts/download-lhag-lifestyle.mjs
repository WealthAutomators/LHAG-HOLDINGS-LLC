/**
 * Downloads curated Unsplash lifestyle photography for LHAG HOLDINGS LLC.
 * Hero, editorial banners, and about imagery only — product photos come from the library.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(__dirname, "..", "public");

const TARGETS = [
  {
    file: "hero/hero-1.jpg",
    width: 2400,
    ids: [
      "photo-1600585154340-be6161a56a0c",
      "photo-1613490493576-7fde63acd811",
      "photo-1512917774080-9991f1c4c750",
      "photo-1600047509807-ba8f88d3cdf7",
    ],
  },
  {
    file: "banners/about.jpg",
    width: 1600,
    ids: [
      "photo-1600210492486-724fe5c67fb0",
      "photo-1600607687939-ce8a6c25118c",
      "photo-1615873964743-90a0b759fc5e",
    ],
  },
  {
    file: "banners/featured.jpg",
    width: 1600,
    ids: [
      "photo-1600566753086-00f18fb6b3ea",
      "photo-1600566753190-17f9e4cd17ac",
      "photo-1484154218962-a197022b5858",
    ],
  },
  {
    file: "banners/campaign.jpg",
    width: 2000,
    ids: [
      "photo-1613490493576-7fde63acd811",
      "photo-1600047509807-ba8f88d3cdf7",
      "photo-1600585154526-990dced4db0d",
    ],
  },
  {
    file: "banners/home.jpg",
    width: 1600,
    ids: [
      "photo-1600607687939-ce8a6c25118c",
      "photo-1615873964743-90a0b759fc5e",
      "photo-1600210492493-344dacad7948",
    ],
  },
  {
    file: "banners/outdoor.jpg",
    width: 1600,
    ids: [
      "photo-1600566752355-35792bedcfea",
      "photo-1600585154526-990dced4db0d",
      "photo-1470770841072-f978cf4d019e",
    ],
  },
  {
    file: "banners/travel.jpg",
    width: 1600,
    ids: [
      "photo-1504150558240-0b4fd8946624",
      "photo-1469474968028-56623f02e42e",
      "photo-1488646953014-85cb44e25828",
    ],
  },
  {
    file: "banners/promo.jpg",
    width: 1800,
    ids: [
      "photo-1600607687920-4e2a09cf159d",
      "photo-1556912173-46c336c7fd55",
      "photo-1600210492493-344dacad7948",
    ],
  },
];

function unsplashUrl(photoId, width) {
  return `https://images.unsplash.com/${photoId}?fm=jpg&q=85&w=${width}&auto=format&fit=crop`;
}

async function download(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "LHAGHoldings/1.0 (lifestyle-images)" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 8000) throw new Error("File too small");
  return buf;
}

async function main() {
  let success = 0;
  let failed = 0;

  for (const target of TARGETS) {
    const dest = path.join(PUBLIC, target.file);
    fs.mkdirSync(path.dirname(dest), { recursive: true });

    let saved = false;
    for (const id of target.ids) {
      try {
        const buf = await download(unsplashUrl(id, target.width));
        fs.writeFileSync(dest, buf);
        console.log(`✓ ${target.file} ← ${id} (${buf.length} bytes)`);
        saved = true;
        success++;
        break;
      } catch (err) {
        console.warn(`  retry ${target.file} (${id}): ${err.message}`);
      }
    }

    if (!saved) {
      failed++;
      console.error(`✗ failed: ${target.file}`);
    }
  }

  console.log(`\nDone: ${success} downloaded, ${failed} failed`);
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
