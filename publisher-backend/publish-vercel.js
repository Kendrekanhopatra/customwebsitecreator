// publish-vercel.js
import fetch from 'node-fetch';

const deployToVercel = async () => {
  const res = await fetch('http://localhost:5002/publish-vercel', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ folder: 'my-custom-site' }) // Optional: send folder name
  });

  const data = await res.json();

  if (data.url) {
    console.log("✅ Deployed! URL:", data.url);
  } else {
    console.log("❌ Deployment failed:", data);
  }
};

deployToVercel();
