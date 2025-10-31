import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();

app.use(cors({
  origin: "*",
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

app.post("/chat", async (req, res) => {
  try {
    const { prompt } = req.body;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "anthropic/claude-3-haiku",
        messages: [
          {
            role: "system",
            content: `You are an AI that generates simple mobile app prototypes. 
Always return a single complete HTML file, including:
- <html>, <head>, and <body>
- <style> tag with CSS inside the head
- <script> tag with JavaScript inside the same file (no external files)
Do not use external libraries, CDNs, or imports.
The output must be fully self-contained in one file.`
          },
          {
            role: "user",
            content: prompt
          }
        ]
      })
    });

    const data = await response.json();
    const aiResponse = data?.choices?.[0]?.message?.content || "⚠️ No response";

    res.send(aiResponse);
  } catch (err) {
    console.error(err);
    res.status(500).send(`<html><body><h3>Error</h3><p>${err.message}</p></body></html>`);
  }
});

app.listen(3000, () => console.log("🚀 Backend running on http://localhost:3000"));
