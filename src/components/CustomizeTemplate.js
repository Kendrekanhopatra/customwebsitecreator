import React, { useEffect, useRef, useState } from "react";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { useParams, useLocation } from "react-router-dom";
import "./customize.css";

const elements = [
  { type: "h1", label: "Heading" },
  { type: "p", label: "Paragraph" },
  { type: "button", label: "Button" },
  { type: "img", label: "Image" },
  { type: "div", label: "Div Block" },
  { type: "input", label: "Input Field" },
];

const CustomizeTemplate = () => {
  const iframeRef = useRef(null);
  const [templatePath, setTemplatePath] = useState("");
  const { folder } = useParams();
  const location = useLocation();
  const [selectedElement, setSelectedElement] = useState(null);
  const [customHTML, setCustomHTML] = useState("");

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const category = queryParams.get("category");
    if (folder && category) {
      setTemplatePath(`/templates/${category}/${folder}/index.html`);
    }
  }, [folder, location.search]);

  const enableEditing = () => {
    const iframeDoc = iframeRef.current.contentDocument;
    if (!iframeDoc) return;

    iframeDoc.body.contentEditable = true;
    iframeDoc.designMode = "on";

    iframeDoc.querySelectorAll("img").forEach((img) => {
      img.addEventListener("click", () => {
        const input = document.createElement("input");
        input.type = "file";
        input.accept = "image/*";
        input.onchange = (e) => {
          const file = e.target.files[0];
          const reader = new FileReader();
          reader.onload = () => {
            img.src = reader.result;
          };
          reader.readAsDataURL(file);
        };
        input.click();
      });
    });

    iframeDoc.body.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      setSelectedElement(e.target);
    });

    // Make elements draggable inside iframe
    iframeDoc.querySelectorAll("*").forEach(el => {
      el.draggable = true;
      el.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("dragged-id", e.target.outerHTML);
        e.dataTransfer.effectAllowed = "move";
        setSelectedElement(e.target);
      });
    });

    iframeDoc.body.addEventListener("dragover", (e) => {
      e.preventDefault();
    });

    iframeDoc.body.addEventListener("drop", (e) => {
      e.preventDefault();
      const draggedHTML = e.dataTransfer.getData("dragged-id");
      if (draggedHTML) {
        const temp = document.createElement("div");
        temp.innerHTML = draggedHTML;
        e.target.appendChild(temp.firstChild);
      }
    });
  };

  const handleDownload = async () => {
    const iframeDoc = iframeRef.current.contentDocument;
    const html = iframeDoc.documentElement.outerHTML;

    const zip = new JSZip();
    zip.file("index.html", html);
    zip.file("style.css", "body { font-family: sans-serif; }\n/* Add more custom styles */");
    zip.file("script.js", "// Custom JS can go here\n");

    const content = await zip.generateAsync({ type: "blob" });
    saveAs(content, "customized-template.zip");
  };

  const handleDragStart = (e, type) => {
    e.dataTransfer.setData("element-type", type);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const iframeDoc = iframeRef.current.contentDocument;
    const type = e.dataTransfer.getData("element-type");
    let newElement;

    switch (type) {
      case "h1":
        newElement = iframeDoc.createElement("h1");
        newElement.textContent = "New Heading";
        break;
      case "p":
        newElement = iframeDoc.createElement("p");
        newElement.textContent = "New paragraph.";
        break;
      case "button":
        newElement = iframeDoc.createElement("button");
        newElement.textContent = "Click Me";
        break;
      case "img":
        newElement = iframeDoc.createElement("img");
        newElement.src = "https://via.placeholder.com/150";
        newElement.style.maxWidth = "100px";
        break;
      case "div":
        newElement = iframeDoc.createElement("div");
        newElement.textContent = "Div block";
        newElement.style.border = "1px solid gray";
        break;
      case "input":
        newElement = iframeDoc.createElement("input");
        newElement.placeholder = "Enter something...";
        break;
      default:
        break;
    }

    if (newElement) {
      newElement.style.margin = "10px";
      iframeDoc.body.appendChild(newElement);
    }
  };

  const handleStyleChange = (e) => {
    if (selectedElement) {
      const { name, value } = e.target;
      selectedElement.style[name] = value;
    }
  };

  const handleDelete = () => {
    if (selectedElement) {
      selectedElement.remove();
      setSelectedElement(null);
    }
  };

  const insertCustomElement = () => {
    const iframeDoc = iframeRef.current.contentDocument;
    iframeDoc.body.insertAdjacentHTML("beforeend", customHTML);
    setCustomHTML("");
  };

  return (
    <div className="customize-layout">
      <div className="sidebar left-panel">
        <h3>Components</h3>
        {elements.map((el) => (
          <div
            key={el.type}
            className="draggable-item"
            draggable
            onDragStart={(e) => handleDragStart(e, el.type)}
          >
            {el.label}
          </div>
        ))}
        <button onClick={enableEditing} className="action-btn">Enable Editing</button>
        <button onClick={handleDownload} className="action-btn">Download</button>
      </div>

      <div className="editor-preview" onDragOver={(e) => e.preventDefault()} onDrop={handleDrop}>
        {templatePath && (
          <iframe ref={iframeRef} src={templatePath} title="Live Editor" className="template-iframe" />
        )}
      </div>

      <div className="sidebar right-panel">
        <h3>Style Editor</h3>
        {selectedElement && (
          <>
            <label>Color: <input type="color" name="color" onChange={handleStyleChange} /></label>
            <label>Font Size: <input type="text" name="fontSize" placeholder="e.g. 20px" onChange={handleStyleChange} /></label>
            <label>Background: <input type="color" name="backgroundColor" onChange={handleStyleChange} /></label>
            <label>Padding: <input type="text" name="padding" placeholder="e.g. 10px" onChange={handleStyleChange} /></label>
            <label>Margin: <input type="text" name="margin" placeholder="e.g. 10px" onChange={handleStyleChange} /></label>
            <label>Border: <input type="text" name="border" placeholder="e.g. 1px solid black" onChange={handleStyleChange} /></label>
            <button className="delete-btn" onClick={handleDelete}>Delete Selected</button>
          </>
        )}

        <div className="custom-code">
          <h4>Insert Custom HTML</h4>
          <textarea
            rows={5}
            value={customHTML}
            onChange={(e) => setCustomHTML(e.target.value)}
            placeholder="<div>Custom Block</div>"
          />
          <button onClick={insertCustomElement} className="action-btn">Insert Element</button>
        </div>
      </div>
    </div>
  );
};

export default CustomizeTemplate;
