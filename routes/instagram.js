import { Router } from "express";
import { scrapeInstagram } from "../services/instagramService.js";

const router = Router();

router.get("/", async (req, res) => {
  const { hashtag } = req.query;
  if (!hashtag) {
    return res.status(400).json({ error: "Falta parámetro ?hashtag=" });
  }

  try {
    const posts = await scrapeInstagram(hashtag);
    res.json({
      platform: "instagram",
      hashtag: `#${hashtag}`,
      count: posts.length,
      posts,
    });
  } catch (err) {
    console.error("❌ Error en Instagram:", err);
    res.status(500).json({ error: "Error scrapeando Instagram" });
  }
});

export default router;
