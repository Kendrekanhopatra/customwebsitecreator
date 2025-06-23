import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import "./publish.css";

const VERCEL_TOKEN = "axN21IosTin8EiQVwMTFAoVy"; // ⚠️ Don't expose in production
const GITHUB_REPO = "https://github.com/Kendrekanhopatra/custom-webite"; // GitHub repo connected to Vercel (optional)
const VERCEL_PROJECT_NAME = "webiste-publish-users01"; // The project name in Vercel
const VERCEL_TEAM_ID = ""; // Optional: if using a Vercel Team

const Publish = () => {
  const [searchParams] = useSearchParams();
  const folder = searchParams.get("folder");
  const category = searchParams.get("category");

  const [status, setStatus] = useState("Ready to publish.");
  const [isPublishing, setIsPublishing] = useState(false);
  const [vercelUrl, setVercelUrl] = useState("");

  const handleRealPublish = async () => {
    setIsPublishing(true);
    setStatus("🚀 Publishing to Vercel...");

    try {
      const deploymentPayload = {
        name: VERCEL_PROJECT_NAME,
        files: [], // Required if you're uploading raw files. For Git-based deployment, this can be empty.
        projectSettings: {
          framework: null,
        },
        target: "production",
      };

      const response = await fetch("https://api.vercel.com/v13/deployments", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${VERCEL_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(deploymentPayload),
      });

      const data = await response.json();

      if (response.ok && data.url) {
        const deployedUrl = `https://${data.url}`;
        setVercelUrl(deployedUrl);
        setStatus("✅ Website published successfully!");
      } else {
        throw new Error(data.error?.message || "Deployment failed.");
      }
    } catch (error) {
      console.error("❌ Publish error:", error);
      setStatus("❌ Error: " + error.message);
    }

    setIsPublishing(false);
  };

  return (
    <div className="publish-wrapper">
      <h1>🚀 Publish Website</h1>
      <p><strong>Template Folder:</strong> {folder}</p>
      <p><strong>Category:</strong> {category}</p>

      <button
        className="publish-button"
        onClick={handleRealPublish}
        disabled={isPublishing}
      >
        {isPublishing ? "Publishing..." : "Publish to Vercel"}
      </button>

      <p className="publish-status">{status}</p>

      {vercelUrl && (
        <div className="publish-links">
          <p>
            🌐 Live site: <a href={vercelUrl} target="_blank" rel="noreferrer">{vercelUrl}</a>
          </p>
        </div>
      )}
    </div>
  );
};

export default Publish;
