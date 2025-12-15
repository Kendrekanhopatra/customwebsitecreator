import React, { useState, useEffect } from "react";
import "./ai_generator.css";

export default function AIPromptGenerator() {
  const [prompt, setPrompt] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  const callBackendAPI = async () => {
    if (!prompt.trim()) {
      setError("Please enter a prompt.");
      return;
    }

    setLoading(true);
    setError(null);
    setCode("");
    setShowPreview(false);

    try {
      const response = await fetch("http://localhost:5000/generate", {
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

      if (!response.ok) {
        throw new Error(data.error || "Unexpected server error.");
      }

      if (data.code) {
        setCode(data.code);
      } else {
        setError("No code returned from backend.");
      }
    } catch (err) {
      console.error("❌ Backend error:", err);
      setError("Failed to connect to backend: " + err.message);
    }

    setLoading(false);
  };

  const handleDownloadCode = () => {
    const blob = new Blob([code], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "generated_website.html";
    a.click();
  };

  const handleShowPreview = () => {
    setShowPreview(true);
  };

  useEffect(() => {
    if (showPreview && code) {
      const iframe = document.getElementById("preview-frame");
      const iframeDoc = iframe?.contentDocument || iframe?.contentWindow?.document;
  
      if (iframeDoc) {
        const fullHTML = `
          <!DOCTYPE html>
          <html lang="en">
          <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>AI Generated Website</title>
            <style>
              body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                margin: 0;
                padding: 0;
                box-sizing: border-box;
              }
              a {
                color: #007BFF;
                text-decoration: none;
              }
              a:hover {
                text-decoration: underline;
              }
            </style>
          </head>
          <body>
            ${code}
          </body>
          </html>
        `;
  
        iframeDoc.open();
        iframeDoc.write(fullHTML);
        iframeDoc.close();
      }
    }
  }, [showPreview, code]);
  

  const handlePublish = () => {
    alert("🚀 Coming soon: One-click publish to Netlify or GitHub Pages!");
  };

  return (
    <div className="ai-generator-container">
      <h2>🌐 AI Website Generator</h2>

      <input
        className="prompt-input"
        placeholder="e.g. Create a landing page for a fitness coach"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <button onClick={callBackendAPI} className="generate-button">
        Generate Code
      </button>

      {loading && <p className="loading">Generating website...</p>}
      {error && <p className="error">{error}</p>}

      {code && (
        <div className="result">
          <h4>🧠 AI Generated Code:</h4>
          <textarea
            rows={20}
            readOnly
            value={code}
            className="code-output"
          />

          <div className="button-group">
            <button onClick={handleDownloadCode} className="download-button">
              Download Code
            </button>
            <button onClick={handleShowPreview} className="preview-button">
              Live Preview
            </button>
            <button onClick={handlePublish} className="publish-button">
              Publish
            </button>
          </div>

          {showPreview && (
            <div className="preview-container">
              <h4>🔍 Live Preview:</h4>
              <iframe
                id="preview-frame"
                title="Website Preview"
                className="preview-frame"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
