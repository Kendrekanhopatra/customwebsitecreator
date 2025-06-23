// server.js (or index.js)
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { exec } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const app = express();
const PORT = 5002;

app.use(cors());
app.use(bodyParser.json());

// Required for __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const VERCEL_TOKEN = "axN21IosTin8EiQVwMTFAoVy";
// Replace with your actual Vercel token

// Root route to confirm server is running
app.get('/', (req, res) => {
  res.send('✅ Vercel Publisher is running.');
});

// POST /publish-vercel
app.post('/publish-vercel', async (req, res) => {
  const { folder, category } = req.body;

  if (!folder) {
    return res.status(400).json({ error: 'Folder is required.' });
  }

  const projectPath = path.join(__dirname, 'templates', category, folder);

  if (!fs.existsSync(projectPath)) {
    return res.status(404).json({ error: 'Project folder not found.' });
  }

  const deployCmd = `npx vercel deploy --prebuilt --token ${VERCEL_TOKEN} --yes --cwd "${projectPath}"`;

  exec(deployCmd, (error, stdout, stderr) => {
    if (error) {
      console.error("❌ Deploy error:", error);
      return res.status(500).json({ error: 'Vercel deployment failed.' });
    }

    // Extract URL from stdout
    const match = stdout.match(/https:\/\/[^\s]+\.vercel\.app/);
    if (match) {
      const deployedUrl = match[0];
      return res.json({ url: deployedUrl });
    } else {
      console.error("❌ Could not find URL in deploy response.");
      return res.status(500).json({ error: 'Deployment succeeded but URL not found.' });
    }
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});