import { readdir } from "node:fs/promises";
import path from "node:path";

// Logotipi klijenata za Google oglašavanje: sve slike iz public/images/ads-clients
// (dodajte fajl u folder i pojaviće se na planeti, bez izmene koda).
export async function getAdsClientLogos(): Promise<string[]> {
  try {
    const dir = path.join(process.cwd(), "public", "images", "ads-clients");
    const files = await readdir(dir);
    return files
      .filter((f) => /\.(png|jpe?g|webp|svg|avif)$/i.test(f))
      .sort()
      .map((f) => `/images/ads-clients/${f}`);
  } catch {
    return [];
  }
}
