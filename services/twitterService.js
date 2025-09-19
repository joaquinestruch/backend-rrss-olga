import { ApifyClient } from "apify-client";

const client = new ApifyClient({
  token: process.env.APIFY_TOKEN,
});

const TWITTER_ACTOR = "danek/twitter-scraper-ppr"; 

export async function scrapeTwitter(hashtag) {
  // Input para el actor
  const input = {
    query: `#${hashtag}`,
    search_type: "Latest",
    max_posts: 20,
  };

  // Correr el actor
  const run = await client.actor(TWITTER_ACTOR).call(input);

  // Traer los resultados del dataset
  const { items } = await client.dataset(run.defaultDatasetId).listItems();

  // Filtrar solo los que tengan multimedia
  const multimediaPosts = items.filter(
    (t) =>
      t.entities?.media?.length > 0 ||
      t.extended_entities?.media?.some((m) => m.video_info)
  );

  // Formatear en un JSON limpio
  return multimediaPosts.map((t) => {
    // Fotos
    const photos =
      t.entities?.media
        ?.filter((m) => m.type === "photo")
        .map((m) => m.media_url_https) || [];

    // Videos
    const videos =
      t.extended_entities?.media
        ?.filter((m) => m.type === "video")
        .flatMap((m) =>
          m.video_info?.variants
            ?.filter((v) => v.content_type === "video/mp4")
            .map((v) => v.url)
        ) || [];

    return {
      id: t.tweet_id,
      user: t.screen_name,
      text: t.text,
      media: [...photos, ...videos],
      url: `https://twitter.com/${t.screen_name}/status/${t.tweet_id}`,
      timestamp: t.created_at,
    };
  });
}
