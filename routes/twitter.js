import { Router } from "express";
import { scrapeTwitter } from "../services/twitterService.js";

const router = Router();

router.get("/", async (req, res) => {
  const { hashtag } = req.query;

  if (!hashtag) {
    return res.status(400).json({ error: "Falta parámetro ?hashtag=" });
  }

  try {
    const posts = await scrapeTwitter(hashtag);
    res.json({
      platform: "twitter",
      hashtag: `#${hashtag}`,
      count: posts.length,
      posts,
    });
  } catch (err) {
    console.error("❌ Error en Twitter:", err);
    res.status(500).json({ error: "Error scrapeando Twitter" });
  }
});

export default router; // 👈 IMPORTANTE
