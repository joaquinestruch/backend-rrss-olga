import { Router } from "express";
import { scrapeInstagramStories } from "../services/instagramStoriesService.js";

const router = Router();

router.get("/", async (req, res) => {
  const { hashtag } = req.query;
  if (!hashtag) {
    return res.status(400).json({ error: "Falta parámetro ?hashtag=" });
  }

  try {
    const posts = await scrapeInstagramStories(hashtag);
    res.json({
      platform: "instagram",
      type: "stories",
      hashtag: `#${hashtag}`,
      count: posts.length,
      posts,
    });
  } catch (err) {
    console.error("❌ Error en Instagram Stories:", err);
    res.status(500).json({ error: "Error scrapeando Instagram Stories" });
  }
});

export default router;
