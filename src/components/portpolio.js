import React from "react";
import "./education_temp.css";
import port1 from './images-portfolio/portfolio1.png';
import port2 from './images-portfolio/portfolio2.png';
import { useNavigate } from "react-router-dom";


const templates = [
  {
    name: "Responsive Resume Template",
    folder: "iam-html5-responsive-portfolio-resume-template",
    image: port1,
  },
  {
    name: "Liz Portfolio Template",
    folder: "responsive-portfolio-website-Liz-main",
    image: port2,
  },
];

const PortfolioTemplates = () => {
  const navigate = useNavigate();

    const handleDownload = async (folder) => {
      try {
        const response = await fetch(`/templates/portfolio/${folder}.zip`);
        if (!response.ok) {
          throw new Error('Download failed');
        }
  
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
  
        const link = document.createElement("a");
        link.href = url;
        link.download = `${folder}.zip`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
  
        window.URL.revokeObjectURL(url);
      } catch (error) {
        alert("Error downloading template. Please try again.");
        console.error(error);
      }
    };
     // ✅ Navigate to the CustomizeTemplate component
  const handleCustomize = (folder) => {
    navigate(`/customize/${folder}?category=portfolio`);
  };
  return (
    <div className="education-wrapper">
      {templates.map((template, index) => (
        <div
          key={index}
          className="template-section"
          style={{
            backgroundImage: `url(${template.image})`,
          }}
        >
          <div className="template-overlay">
            <h2>{template.name}</h2>
            <a
              href={`/templates/portfolio/${template.folder}/index.html`}
              target="_blank"
              rel="noopener noreferrer"
              className="view-button"
            >
              View Template
            </a>
            <button
                className="download-button"
                onClick={() => handleDownload(template.folder)}
              >
                Download Template
              </button>
              <button
                className="download-button"
                onClick={() => handleCustomize(template.folder)}
              >
                Customize Template
              </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PortfolioTemplates;
