import React from 'react';
import './help.css';

const Help = () => {
  return (
    <div className="help-container">
      <div className="help-wrapper">
        <h1 className="help-title fade-in">Help & Support</h1>
        <p className="intro-text fade-in-delay">
          Welcome to the Help Center for the Drag-and-Drop Website Builder. Here you'll find everything you need to start building and customizing websites without writing code.
        </p>

        <section className="help-section zoom-in">
          <h2>🚀 Getting Started</h2>
          <ul>
            <li>Click on the <strong>Templates</strong> tab to explore pre-designed layouts.</li>
            <li>Select a template to <strong>preview, customize, or download</strong>.</li>
            <li>Open the <strong>Editor</strong> to start using the drag-and-drop builder.</li>
          </ul>
        </section>

        <section className="help-section slide-up">
          <h2>🎨 Using the Builder</h2>
          <ul>
            <li>Drag components (e.g., Headers, Buttons, Images) from the sidebar into the canvas.</li>
            <li>Click on any element to edit its <strong>text, color, size, or layout</strong>.</li>
            <li>Use the <strong>Style Panel</strong> to fine-tune properties like padding, margin, and fonts.</li>
          </ul>
        </section>

        <section className="help-section slide-up-delay">
          <h2>🛠️ Advanced Features</h2>
          <ul>
            <li><strong>Export HTML/CSS:</strong> Use the "Export" button to download your entire website code.</li>
            <li><strong>Live Preview:</strong> Preview changes in real-time before publishing.</li>
            <li><strong>Custom Code:</strong> Add custom scripts or styles if needed using the code editor panel.</li>
          </ul>
        </section>

        <section className="help-section zoom-in">
          <h2>❓ Frequently Asked Questions</h2>
          <div className="faq-item">
            <strong>Q: Is this tool mobile responsive?</strong>
            <p>A: Yes! All templates and elements are responsive by default.</p>
          </div>
          <div className="faq-item">
            <strong>Q: Can I deploy my site directly?</strong>
            <p>A: Yes, you can publish your site to GitHub Pages, Netlify, or download and deploy manually.</p>
          </div>
          <div className="faq-item">
            <strong>Q: Can I collaborate with others?</strong>
            <p>A: Collaboration features are coming soon! For now, you can share exported files.</p>
          </div>
        </section>

        <section className="help-section fade-in">
          <h2>📽 Video Tutorials</h2>
          <p>Watch a quick start guide to see how to create your first website:</p>
          <div className="video-wrapper">
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Tutorial Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </section>

        <section className="help-section contact-info slide-up-delay">
          <h2>📞 Need More Help?</h2>
          <p>
            Reach out to our support team via the <a href="/contact">Contact Page</a> or email us directly at <a href="mailto:support@yourwebsitebuilder.com">support@yourwebsitebuilder.com</a>.
          </p>
          <p>We're available Monday–Friday, 9 AM to 6 PM (IST).</p>
        </section>
      </div>
    </div>
  );
};

export default Help;
