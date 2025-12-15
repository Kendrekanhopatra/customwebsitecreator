import React from "react";
import { useNavigate } from "react-router-dom"; // ⬅️ import this
import "./education_temp.css";
import edu1 from './images-education/education_1.png';
import edu2 from './images-education/education_2.png';

const templates = [
  {
    name: "Above Educational Bootstrap",
    folder: "above-educational-bootstrap-responsive-template",
    image: edu1,
  },
  {
    name: "B School Free Education",
    folder: "b-school-free-education-html5-website-template",
    image: edu2,
  },
];

const EducationTemplates = () => {
  const navigate = useNavigate(); // ⬅️ create navigation function

  const handleDownload = async (folder) => {
    try {
      const response = await fetch(`/templates/Education/${folder}.zip`);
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

  const handleCustomize = (folder) => {
    navigate(`/customize/${folder}?category=Education`);
  };

  // ✅ Publish button navigation
  const handlePublish = (folder) => {
    navigate(`/publish?folder=${folder}&category=Education`);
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
            <div className="template-buttons">
              <a
                href={`/templates/Education/${template.folder}/index.html`}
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
              {/* ✅ New Publish Button */}
              <button
                className="download-button"
                onClick={() => handlePublish(template.folder)}
              >
                Publish Website
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EducationTemplates;
