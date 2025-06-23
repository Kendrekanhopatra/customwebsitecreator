import React, { useState } from "react";

const DragDropEditor = () => {
  const [elements, setElements] = useState([]);

  const addElement = (type) => {
    setElements([...elements, { type, id: elements.length }]);
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold">Drag & Drop Editor</h2>
      <div className="flex space-x-4 mt-4">
        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg" onClick={() => addElement("text")}>Add Text</button>
        <button className="bg-green-500 text-white px-4 py-2 rounded-lg" onClick={() => addElement("image")}>Add Image</button>
      </div>
      <div className="border mt-6 p-6 min-h-[300px] bg-gray-100">
        {elements.map((el) => (
          <div key={el.id} className="p-2 border m-2">{el.type === "text" ? "Text Block" : "Image Block"}</div>
        ))}
      </div>
    </div>
  );
};

export default DragDropEditor;
