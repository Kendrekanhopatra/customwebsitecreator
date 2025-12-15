import React from "react";
import { useParams } from "react-router-dom";

const TemplateViewer = () => {
  const { category, templateName } = useParams();

  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <iframe
        src={`/templates/${category}/${templateName}/index.html`}
        title={`${templateName} Template`}
        style={{ width: "100%", height: "100%", border: "none" }}
      />
    </div>
  );
};

export default TemplateViewer;
