import React from "react";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Website Creator</h1>
        <nav className="dashboard-nav">
          <a href="/">Home</a>
          <a href="/dashboard">Dashboard</a>
          <a href="/editor">Editor</a>
          <a href="/templates">Templates</a>
          <a href="/login">Login</a>
        </nav>
      </header>

      <main className="dashboard-content">
        <h2>Welcome to Your Dashboard</h2>
        <p>Manage and create stunning websites effortlessly.</p>

        <div className="dashboard-features">
          <div className="feature">
            <h3>🚀 Drag & Drop Editor</h3>
            <p>Design your website easily with drag-and-drop components.</p>
          </div>
          <div className="feature">
            <h3>🎨 Choose a Template</h3>
            <p>Pick from pre-designed website templates.</p>
          </div>
          <div className="feature">
            <h3>💾 Export & Publish</h3>
            <p>Download your website code or publish it online.</p>
          </div>
        </div>

        <button className="cta-button">Start Creating Now</button>
      </main>

      <footer className="dashboard-footer">
        <p>© 2025 Website Creator. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Dashboard;
