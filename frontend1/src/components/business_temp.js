import React from "react";
import "./business_temp.css";
import temp1 from './images-business/business_1.png';
import temp2 from './images-business/business_2.png';
import temp3 from './images-business/business_3.png';
import temp4 from './images-business/business_4.png';
import temp5 from './images-business/business_5.png';
import temp6 from './images-business/business_6.png';
import { useNavigate } from "react-router-dom";


const templates = [
  {
    name: "Add Life Health & Fitness",
    folder: "template1",
    image: temp1,
  },
  {
    name: "Aerosky Real Estate",
    folder: "template01",
    image: temp2,
  },
  {
    name: "Beauty Salon",
    folder: "template2",
    image: temp3,
  },
  {
    name: "Businessline Portfolio",
    folder: "template3",
    image: temp4,
  },
  {
    name: "Car Care Auto",
    folder: "template4",
    image: temp5,
  },
  {
    name: "Cofee Shop",
    folder: "template5",
    image: temp6,
  },
];

const BusinessTemplates = () => {
  const navigate = useNavigate();

    const handleDownload = async (folder) => {
      try {
        const response = await fetch(`/templates/Business/${folder}.zip`);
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
    navigate(`/customize/${folder}?category=Business`);
  };
  return (
    <div className="business-wrapper">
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
              href={`/templates/Business/${template.folder}/index.html`}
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


export default BusinessTemplates;
