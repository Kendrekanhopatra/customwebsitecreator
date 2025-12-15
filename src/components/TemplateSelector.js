import React from "react";
import { useParams } from "react-router-dom";
import "./TemplateSelector.css";

// Define template categories with their 6 templates
const templates = {
  business: [
    { id: 1, name: "Business 1", path: "/templates/business/template1/index.html" },
    { id: 2, name: "Business 2", path: "/templates/business/template2/index.html" },
    { id: 3, name: "Business 3", path: "/templates/business/template3/index.html" },
    { id: 4, name: "Business 4", path: "/templates/business/template4/index.html" },
    { id: 5, name: "Business 5", path: "/templates/business/template5/index.html" },
    { id: 6, name: "Business 6", path: "/templates/business/template01/index.html" },
  ],
  /*portfolio: [
    { id: 1, name: "Portfolio 1", path: "/templates/portfolio/template1.html" },
    { id: 2, name: "Portfolio 2", path: "/templates/portfolio/template2.html" },
    { id: 3, name: "Portfolio 3", path: "/templates/portfolio/template3.html" },
    { id: 4, name: "Portfolio 4", path: "/templates/portfolio/template4.html" },
    { id: 5, name: "Portfolio 5", path: "/templates/portfolio/template5.html" },
    { id: 6, name: "Portfolio 6", path: "/templates/portfolio/template6.html" },
  ],
  blog: [
    { id: 1, name: "Blog 1", path: "/templates/blog/template1.html" },
    { id: 2, name: "Blog 2", path: "/templates/blog/template2.html" },
    { id: 3, name: "Blog 3", path: "/templates/blog/template3.html" },
    { id: 4, name: "Blog 4", path: "/templates/blog/template4.html" },
    { id: 5, name: "Blog 5", path: "/templates/blog/template5.html" },
    { id: 6, name: "Blog 6", path: "/templates/blog/template6.html" },
  ],*/
};

const TemplateSelector = () => {
  const { category } = useParams(); // Get selected category from URL
  const selectedTemplates = templates[category] || [];

  return (
    <div className="template-selector">
      <h2>{category.charAt(0).toUpperCase() + category.slice(1)} Templates</h2>
      <div className="templates-container">
        {selectedTemplates.map((template) => (
          <div key={template.id} className="template-card">
            <iframe src={template.path} title={template.name} width="100%" height="300px"></iframe>
            <h3>{template.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;
