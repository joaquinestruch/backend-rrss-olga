import { ApifyClient } from "apify-client";

const client = new ApifyClient({
  token: process.env.APIFY_TOKEN,
});

// ⚠️ Cambiá este ID por el Actor ID de tu scraper de Instagram en Apify
const INSTAGRAM_ACTOR = "reGe1ST3OBgYZSsZJ";

export async function scrapeInstagram(hashtag) {
  const input = {
    hashtags: [hashtag],
    resultsType: "posts",
    resultsLimit: 30,
  };

  const run = await client.actor(INSTAGRAM_ACTOR).call(input);
  const { items } = await client.dataset(run.defaultDatasetId).listItems();

  // Filtrar posts con media
  const mediaPosts = items.filter((p) => p.displayUrl || p.videoUrl);

  // Mapear y dejar timestamp tal cual
  const mapped = mediaPosts.map((p) => ({
    id: p.id || p.shortCode,
    user: p.ownerUsername,
    text: p.caption || "",
    media: p.videoUrl ? [p.videoUrl] : [p.displayUrl],
    url: p.url || `https://www.instagram.com/p/${p.shortCode}/`,
    timestamp: p.timestamp || null, // ya es ISO string
  }));

  // Ordenar de más reciente a más antiguo
  mapped.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  return mapped;
}