import express from "express";
import dotenv from "dotenv";

import twitterRouter from "./routes/twitter.js";
import instagramRouter from "./routes/instagram.js";
import instagramStoriesRouter from "./routes/instagramStories.js";

dotenv.config();




const app = express();
const PORT = process.env.PORT || 3001;

// Rutas
app.use("/twitter", twitterRouter);
app.use("/instagram", instagramRouter);
app.use("/instagram-stories", instagramStoriesRouter);


app.listen(PORT, () => {
  console.log(`✅ Backend corriendo en http://localhost:${PORT}`);
});
