

// export default DragDrop;
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import React, { useState, useRef } from 'react';
import './DragDrop.css';

const DragDrop = () => {
  const [components, setComponents] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const canvasRef = useRef(null);

  // Function to delete the selected component
  const deleteSelectedComponent = () => {
    if (selectedIndex !== null) {
      const updated = [...components];
      updated.splice(selectedIndex, 1);  // Remove the selected component
      setComponents(updated);  // Update the state
      setSelectedIndex(null);  // Clear the selected component
    }
  };

  const downloadCode = () => {
    const zip = new JSZip();

    const styleToString = (styles) =>
      Object.entries(styles || {})
        .map(([key, value]) => `${key}: ${value};`)
        .join(' ');

    const renderComponent = (comp) => {
      const style = styleToString(comp.styles);

      switch (comp.type) {
        case 'h1':
        case 'h2':
        case 'p':
        case 'div':
          return `<${comp.type} style="${style}">${comp.content || comp.type}</${comp.type}>`;

        case 'img':
          return `<img src="${comp.src || 'https://via.placeholder.com/150'}" style="${style}" alt="image" />`;

        case 'button':
          return `<button style="${style}">${comp.content || 'Click Me'}</button>`;

        case 'input':
          return `<input type="text" placeholder="${comp.content || 'Input'}" style="${style}" />`;

        case 'textarea':
          return `<textarea style="${style}">${comp.content || ''}</textarea>`;

        case 'select':
          return `<select style="${style}">
                    <option>${comp.content || 'Option 1'}</option>
                    <option>Option 2</option>
                  </select>`;

        case 'checkbox':
        case 'radio':
          return `<label style="${style}"><input type="${comp.type}" /> ${comp.content || comp.type}</label>`;

        case 'form':
          return `<form style="${style}">
                    <input type="text" placeholder="Form Input" />
                    <button type="submit">Submit</button>
                  </form>`;

        case 'a':
          return `<a href="#" style="${style}">${comp.content || 'Link'}</a>`;

        default:
          return `<!-- Unknown type: ${comp.type} -->`;
      }
    };

    const htmlBody = components.map(renderComponent).join('\n');

    const htmlContent = `<!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Generated Template</title>
      <link rel="stylesheet" href="style.css">
    </head>
    <body>
      ${htmlBody}
      <script src="script.js"></script>
    </body>
    </html>`;

    const cssContent = `/* Custom styles */\nbody { font-family: Arial, sans-serif; padding: 20px; }`;
    const jsContent = `// JavaScript\nconsole.log("Template loaded!");`;

    zip.file("index.html", htmlContent);
    zip.file("style.css", cssContent);
    zip.file("script.js", jsContent);

    zip.generateAsync({ type: 'blob' }).then((content) => {
      saveAs(content, "website-template.zip");
    });
  };
  const onDrop = (e) => {
        e.preventDefault();
        const type = e.dataTransfer.getData('component');
        const newComponent = {
          id: Date.now(),
          type,
          styles: {
            position: 'absolute',
            top: e.clientY - canvasRef.current.offsetTop + 'px',
            left: e.clientX - canvasRef.current.offsetLeft + 'px',
            width: '150px',
            height: 'auto',
          },
          content: '',
          src: type === 'img' ? '' : undefined,
        };
        setComponents([...components, newComponent]);
      };
    
      const onDragStart = (e, type) => {
        e.dataTransfer.setData('component', type);
      };
    
      // const handleStyleChange = (e) => {
      //   if (selectedIndex === null) return;
      //   const { name, value } = e.target;
      //   const updated = [...components];
      //   updated[selectedIndex].styles[name] = value;
      //   setComponents(updated);
      // };
      const handleStyleChange = (e) => {
        if (selectedIndex === null) return;
        const { name, value } = e.target;
        const updated = [...components];
        
        // Ensure fontSize is applied as 'px' or in other valid units
        if (name === 'fontSize') {
          updated[selectedIndex].styles[name] = `${value}px`;
        } else {
          updated[selectedIndex].styles[name] = value;
        }
      
        setComponents(updated);
      };
    
      const handleContentChange = (e) => {
        if (selectedIndex === null) return;
        const updated = [...components];
        updated[selectedIndex].content = e.target.value;
        setComponents(updated);
      };
    
      const handleImageUpload = (e) => {
        if (selectedIndex === null) return;
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onloadend = () => {
          const updated = [...components];
          updated[selectedIndex].src = reader.result;
          setComponents(updated);
        };
        if (file) {
          reader.readAsDataURL(file);
        }
      };
    
      const handleMouseDown = (e, index) => {
        const comp = components[index];
        const offsetX = e.clientX - parseInt(comp.styles.left);
        const offsetY = e.clientY - parseInt(comp.styles.top);
    
        const handleMouseMove = (e) => {
          const updated = [...components];
          updated[index].styles.left = `${e.clientX - offsetX}px`;
          updated[index].styles.top = `${e.clientY - offsetY}px`;
          setComponents(updated);
        };
    
        const handleMouseUp = () => {
          window.removeEventListener('mousemove', handleMouseMove);
          window.removeEventListener('mouseup', handleMouseUp);
        };
    
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
      };
    
      const handleResize = (e, index) => {
        e.stopPropagation();
        const startX = e.clientX;
        const startY = e.clientY;
        const comp = components[index];
        const startWidth = parseInt(comp.styles.width || 150);
        const startHeight = parseInt(comp.styles.height || 100);
    
        const handleMouseMove = (e) => {
          const updated = [...components];
          updated[index].styles.width = `${startWidth + (e.clientX - startX)}px`;
          updated[index].styles.height = `${startHeight + (e.clientY - startY)}px`;
          setComponents(updated);
        };
    
        const handleMouseUp = () => {
          window.removeEventListener('mousemove', handleMouseMove);
          window.removeEventListener('mouseup', handleMouseUp);
        };
    
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
      };
      const componentCategories = {
        Basic: [
          { type: 'h1', label: 'Heading 1' },
          { type: 'p', label: 'Paragraph' },
          { type: 'img', label: 'Image' },
          { type: 'button', label: 'Button' },
          { type: 'div', label: 'Div Block' }
        ],
        Form: [
          { type: 'input', label: 'Input' },
          { type: 'textarea', label: 'Textarea' },
          { type: 'select', label: 'Dropdown' },
          { type: 'checkbox', label: 'Checkbox' },
          { type: 'radio', label: 'Radio Button' },
          { type: 'form', label: 'Form' }
        ],
        Other: [
          { type: 'a', label: 'Link' }
        ]
      };
      // Define the function inside the DragDrop component
    
    
    // };const deleteSelectedComponent = () => {
    //   if (selectedIndex !== null) {
    //     const updated = [...components];
    //     updated.splice(selectedIndex, 1);  // Remove the selected component
    //     setComponents(updated);  // Update the state with the new array
    //     setSelectedIndex(null);  // Clear the selection
    //   }
    //const handlePublish = () => {
    //   const htmlContent = generateHTML();
    //   const cssContent = generateCSS();
    
    //   const fullHTML = `
    //     <!DOCTYPE html>
    //     <html lang="en">
    //     <head>
    //       <meta charset="UTF-8" />
    //       <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    //       <title>Published Website</title>
    //       <style>${cssContent}</style>
    //     </head>
    //     <body>${htmlContent}</body>
    //     </html>
    //   `;
    
    //   const newWindow = window.open('', '_blank');
    //   if (newWindow) {
    //     newWindow.document.open();
    //     newWindow.document.write(fullHTML);
    //     newWindow.document.close();
    //   } else {
    //     alert("Popup blocked! Please allow popups for this site.");
    //   }
    // };
    
    
      const generateComponent = (type, content, src) => {
        switch (type) {
          case 'h1': return <h1>{content || 'Heading 1'}</h1>;
          case 'h2': return <h2>{content || 'Heading 2'}</h2>;
          case 'p': return <p>{content || 'Paragraph'}</p>;
          case 'img': return <img src={src || 'https://via.placeholder.com/150'} alt="uploaded" style={{ maxWidth: '100%' }} />;
          case 'button': return <button>{content || 'Click Me'}</button>;
          case 'input': return <input type="text" placeholder={content || 'Input'} />;
          case 'textarea': return <textarea placeholder={content || 'Textarea'}></textarea>;
          case 'select': return (
            <select>
              <option>{content || 'Option 1'}</option>
              <option>Option 2</option>
            </select>
          );
          case 'checkbox': return <label><input type="checkbox" /> {content || 'Checkbox'}</label>;
          case 'radio': return <label><input type="radio" name="radio" /> {content || 'Radio'}</label>;
          case 'a': return <a href="#" onClick={(e) => e.preventDefault()}>{content || 'Link'}</a>;
          case 'form': return (
            <form>
              <input type="text" placeholder="Form Input" />
              <button type="submit">Submit</button>
            </form>
          );
          case 'div': return <div style={{ border: '1px dashed #ccc', padding: '10px' }}>{content || 'Empty Div'}</div>;
          default: return null;
        }
      };
      // const generateComponent = (type, content, src) => {
      //   const style = { ...components[selectedIndex]?.styles }; // Apply styles from selected component
      //   switch (type) {
      //     case 'h1': return <h1 style={style}>{content || 'Heading 1'}</h1>;
      //     case 'h2': return <h2 style={style}>{content || 'Heading 2'}</h2>;
      //     case 'p': return <p style={style}>{content || 'Paragraph'}</p>;
      //     case 'img': return <img src={src || 'https://via.placeholder.com/150'} alt="uploaded" style={{ ...style, maxWidth: '100%' }} />;
      //     case 'button': return <button style={style}>{content || 'Click Me'}</button>;
      //     case 'input': return <input type="text" placeholder={content || 'Input'} style={style} />;
      //     case 'textarea': return <textarea placeholder={content || 'Textarea'} style={style}></textarea>;
      //     case 'select': return (
      //       <select style={style}>
      //         <option>{content || 'Option 1'}</option>
      //         <option>Option 2</option>
      //       </select>
      //     );
      //     case 'checkbox': return <label><input type="checkbox" /> {content || 'Checkbox'}</label>;
      //     case 'radio': return <label><input type="radio" name="radio" /> {content || 'Radio'}</label>;
      //     case 'a': return <a href="#" onClick={(e) => e.preventDefault()} style={style}>{content || 'Link'}</a>;
      //     case 'form': return (
      //       <form style={style}>
      //         <input type="text" placeholder="Form Input" />
      //         <button type="submit">Submit</button>
      //       </form>
      //     );
      //     case 'div': return <div style={{ ...style, border: '1px dashed #ccc', padding: '10px' }}>{content || 'Empty Div'}</div>;
      //     default: return null;
      //   }
      // };

  // Add the rest of your component logic here...

  return (
    <div className="builder-container">
      {/* Left Customization Panel */}
      <div className="builder-panel left">
        <h3>Customization</h3>
        {selectedIndex !== null && (
          <div>
            <label>Content</label>
            <input
              type="text"
              name="content"
              onChange={handleContentChange}
              value={components[selectedIndex].content}
              placeholder="Enter text or content"
            />
            <label>Color</label>
            <input type="color" name="color" onChange={handleStyleChange} />
            <label>Font Size</label>
            <input type="number" name="fontSize" onChange={handleStyleChange} placeholder="e.g. 18" />
            <label>Width</label>
            <input type="text" name="width" onChange={handleStyleChange} placeholder="e.g. 100px or 50%" />
            <label>Height</label>
            <input type="text" name="height" onChange={handleStyleChange} placeholder="e.g. auto" />
            
            {components[selectedIndex].type === 'img' && (
              <>
                <label>Upload Image</label>
                <input type="file" accept="image/*" onChange={handleImageUpload} />
              </>
            )}

            <div style={{ marginTop: '20px' }}>
              <button onClick={downloadCode} style={{ padding: '10px 20px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '5px' }}>
                Download Template Code
              </button>
            </div>
            {/* <button onClick={handlePublish} style={{ marginLeft: '10px' }}>
             Publish Website
             </button>
             <div style={{ marginTop: '20px' }}>
  <button onClick={handleDownloadCode}>Download Code</button>
  <button onClick={handlePublish} style={{ marginLeft: '10px' }}>
    Publish Website
  </button>
</div> */}


            <div style={{ marginTop: '10px' }}>
              <button
                onClick={deleteSelectedComponent}
                style={{
                  padding: '10px 20px',
                  background: '#dc3545',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '5px',
                }}
              >
                Delete Component
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Center Canvas */}
      <div
        className="builder-canvas"
        ref={canvasRef}
        onDragOver={(e) => e.preventDefault()}
        onDrop={onDrop}
      >
        {components.map((comp, index) => {
          const element = generateComponent(comp.type, comp.content, comp.src);
          return (
            <div
              key={comp.id}
              className="canvas-element"
              style={{
                ...comp.styles,
                cursor: 'move',
                position: 'absolute',
                border: selectedIndex === index ? '2px dashed blue' : '1px solid #aaa',
              }}
              onMouseDown={(e) => handleMouseDown(e, index)}
              onClick={() => setSelectedIndex(index)}
            >
              {element}
              <div
                className="resize-handle"
                onMouseDown={(e) => handleResize(e, index)}
              />
            </div>
          );
        })}
      </div>

      {/* Right Component Sidebar */}
      <div className="builder-panel right">
        <h3>Components</h3>
        {Object.entries(componentCategories).map(([category, comps]) => (
          <div key={category} className="category">
            <h4>{category}</h4>
            {comps.map(({ type, label }) => (
              <div
                key={type}
                className="component"
                draggable
                onDragStart={(e) => onDragStart(e, type)}
              >
                {label}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DragDrop;