// testGenerate.js
import fetch from "node-fetch";

const BASE_URL = "http://localhost:5000/generate";

const testPrompt = "Give me a code for a simple portfolio website using HTML, CSS and JS";

async function sendPrompt() {
  try {
    const response = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: testPrompt }],
          },
        ],
      }),
    });

    const data = await response.json();
    console.log("🟢 Response from /generate:\n");
    console.log(data.code || data.error || "No code returned");
  } catch (err) {
    console.error("❌ Error while testing:", err.message);
  }
}

sendPrompt();
