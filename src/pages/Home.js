import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import businessImg from './images/business.jpeg';
import portfolioImg from './images/portpolio.png';
import ecommerceImg from './images/education.jpeg';
import blogImg from './images/blog.jpeg';
import otherImg from './images/other.jpeg';

const Home = () => {
  return (
    <div className="home-container">
      {/* Navbar */}
  


      {/* Hero Section */}
      <section className="hero">
        <h1>Build Your Dream Website Effortlessly</h1>
        <p>Design, customize, and deploy websites with ease using our drag-and-drop builder.</p>
        <Link to="/templates" className="btn-primary">Get Started Now</Link>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose Our Website Builder?</h2>
        <div className="feature-grid">
          <div className="feature">
            <h3>🚀 Drag-and-Drop Interface</h3>
            <p>Effortlessly move elements to design your website without any coding.</p>
          </div>
          <div className="feature">
            <h3>🎨 Pre-Designed Templates</h3>
            <p>Choose from a variety of professionally designed templates to get started quickly.</p>
          </div>
          <div className="feature">
            <h3>🖌️ Customization Options</h3>
            <p>Modify colors, fonts, layouts, and elements to match your brand.</p>
          </div>
          <div className="feature">
            <h3>👀 Real-Time Preview</h3>
            <p>See changes instantly as you customize your website.</p>
          </div>
          <div className="feature">
            <h3>💾 Code Export</h3>
            <p>Export clean, responsive code for further development.</p>
          </div>
          <div className="feature">
            <h3>☁️ One-Click Deployment</h3>
            <p>Publish your site instantly with just a single click.</p>
          </div>
        </div>
      </section>

      {/* Template Showcase */}
      <section className="templates">
        <h2>Explore Our Templates</h2>
        <br></br><hr></hr>
        <div className="template-grid">
  <Link to="/business" className="template-card">
    <img src={businessImg} alt="Business Template" />
    <span>Business</span>
  </Link>

  <Link to="/portfolio" className="template-card">
    <img src={portfolioImg} alt="Portfolio Template" />
    <span>Portfolio</span>
  </Link>

  <Link to="/ecommerce" className="template-card">
    <img src={ecommerceImg}alt="E-Commerce Template" />
    <span>E-Commerce</span>
  </Link>

  <Link to="/blog" className="template-card">
    <img src={blogImg} alt="Blog Template" />
    <span>Blog</span>
  </Link>

  <Link to="/other" className="template-card">
    <img src={otherImg} alt="Other Templates" />
    <span>Other</span>
  </Link>
</div>

      </section>

    </div>
  );
};

export default Home;
