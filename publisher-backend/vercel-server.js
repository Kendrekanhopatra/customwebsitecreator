// vercel-server.js
const express = require("express");
const cors = require("cors");
const { exec } = require("child_process");
const path = require("path");

const app = express();
const PORT = 5001;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("✅ Vercel Publisher is running. Use POST /publish-vercel to deploy.");
});

app.post("/publish-vercel", (req, res) => {
  const { folder } = req.body;

  if (!folder) {
    return res.status(400).json({ error: "Folder name required." });
  }

  const projectPath = path.join(__dirname, "../public/templates", folder);

  exec(
    `cd ${projectPath} && vercel --prod --yes`,
    (err, stdout, stderr) => {
      if (err) {
        console.error("❌ Vercel publish error:", stderr);
        return res.status(500).json({ error: "Vercel deployment failed." });
      }

      const match = stdout.match(/https:\/\/[^\s]+\.vercel\.app/);
      const vercelUrl = match ? match[0] : null;

      if (!vercelUrl) {
        return res.status(500).json({ error: "No Vercel URL found in output." });
      }

      return res.json({ vercelUrl });
    }
  );
});

app.listen(PORT, () => {
  console.log(`🚀 Vercel publisher running on http://localhost:${PORT}`);
});
