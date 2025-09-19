import { ApifyClient } from "apify-client";

const client = new ApifyClient({
  token: process.env.APIFY_TOKEN,
});

const INSTAGRAM_ACTOR = "reGe1ST3OBgYZSsZJ";

export async function scrapeInstagramStories(hashtag) {
  const input = {
    hashtags: [hashtag],
    resultsType: "stories", 
    resultsLimit: 30,
  };

  const run = await client.actor(INSTAGRAM_ACTOR).call(input);
  const { items } = await client.dataset(run.defaultDatasetId).listItems();

  // Filtrar posts que tengan media (video o imagen)
  const mediaPosts = items.filter((p) => p.displayUrl || p.videoUrl);

  const mapped = mediaPosts.map((p) => ({
    id: p.id || p.shortCode,
    user: p.ownerUsername,
    text: p.caption || "",
    media: p.videoUrl ? [p.videoUrl] : [p.displayUrl],
    url: p.url || `https://www.instagram.com/stories/${p.ownerUsername}/${p.id}`,
    timestamp: p.timestamp || null,
  }));

  // Ordenar de más nuevo a más viejo
  mapped.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  return mapped;
}
