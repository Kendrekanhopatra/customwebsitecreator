import React from "react";
import "./education_temp.css";
import ec1 from './images-ecommerce/eco2.png';
import ec2 from './images-ecommerce/eco1.png';
import { useNavigate } from "react-router-dom";


const templates = [
  {
    name: "Anon Ecommerce",
    folder: "anon-ecommerce-website-master",
    image: ec1,
  },

  {
    name: "Responsive Watches",
    folder: "responsive-watches-website-main",
    image: ec2,
  },
];

const EcommerceTemplates = () => {
  const navigate = useNavigate();

    const handleDownload = async (folder) => {
      try {
        const response = await fetch(`/templates/Ecommerce/${folder}.zip`);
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
    navigate(`/customize/${folder}?category=Ecommerce`);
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
              href={`/templates/Ecommerce/${template.folder}/index.html`}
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

export default EcommerceTemplates;
