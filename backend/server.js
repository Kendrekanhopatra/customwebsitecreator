// server.js
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

// Check if API key is loaded
if (!process.env.GEMINI_API_KEY) {
  console.warn("⚠️ GEMINI_API_KEY not found in .env file!");
}

// Middleware
app.use(cors());
app.use(express.json());

// Root route
app.get("/", (req, res) => {
  res.send("🚀 Backend running!");
});

// POST /generate
app.post("/generate", async (req, res) => {
  const { contents } = req.body;

  // Validate prompt format
  if (!contents || !Array.isArray(contents) || !contents[0]?.parts[0]?.text) {
    return res.status(400).json({ error: "Prompt is required in the correct format." });
  }

  const prompt = contents[0].parts[0].text;
  console.log("📥 Received prompt:", prompt);

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
      }),
    });
    
    const data = await response.json();
    console.log("🌐 Gemini raw response:", data);

    if (!response.ok) {
      return res.status(response.status).json({ error: data.error?.message || "Gemini API Error" });
    }

    const generatedCode = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    res.json({ code: generatedCode });
  } catch (err) {
    console.error("❌ Gemini API error:", err);
    res.status(500).json({ error: "Failed to generate content" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server listening on http://localhost:${PORT}`);
});
