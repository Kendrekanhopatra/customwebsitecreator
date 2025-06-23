import React from "react";
import { Link } from "react-router-dom";
import "./TemplateGallery.css";
import businessImg from './business.jpeg';
import portfolioImg from './portpolio.png';
import blogImg from './blog.jpeg';
import create from './createw.jfif';
import ecomm from './e-commerce.png';
import edu from './education.jpeg';
import A from './AI.png';

const templates = [
  {
    id: 1,
    name: "Create by your own",
    image: create,
    link: "/builder", // Correct route
  },
  {
    id: 2,
    name: "Genrate with AI",
    image: A,
    link: "/AIgenrate", // Correct route
  },
  {
    id: 3,
    name: "Business Template",
    image: businessImg,
    link: "/Bussinesstemp", // Correct route
  },
  {
    id: 3,
    name: "Portfolio Template",
    image: portfolioImg,
    link: "/Port",
  },
  {
    id: 4,
    name: "Blog Template",
    image: blogImg,
    link: "/Blog",
  },
  {
    id: 5,
    name: "Education Template",
    image: edu,
    link: "/EDU",
  },
  {
    id: 6,
    name: "E-Commerce Template",
    image: ecomm,
    link: "/Ecomm",
  },
];

const TemplateGallery = () => {
  return (
    <div className="template-gallery">
      <h2>Select a Template Category</h2>
      <div className="templates-container">
        {templates.map((template) => (
          <div key={template.id} className="template-card">
            <div className="template-image">
              <img src={template.image} alt={template.name} />
            </div>
            <h3>{template.name}</h3>
            {/* Corrected Link to navigate to TemplateSelector.js */}
            <Link to={template.link} className="preview-btn">View Templates</Link>

          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplateGallery;
