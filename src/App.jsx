import React, { useState } from "react";

function RandomUI() {
  const [boxes, setBoxes] = useState([]);

  // Function to generate random color
  const getRandomColor = () => {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  // Function to add a new random box
  const addBox = () => {
    const newBox = {
      id: Date.now(),
      color: getRandomColor(),
      size: Math.floor(Math.random() * 100) + 50, // random size between 50–150px
    };
    setBoxes([...boxes, newBox]);
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>🎨 Random Dynamic UI</h2>
      <button
        onClick={addBox}
        style={{
          padding: "10px 20px",
          marginBottom: "20px",
          cursor: "pointer",
          backgroundColor: "#333",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
        }}
      >
        Add Random Box
      </button>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          justifyContent: "center",
        }}
      >
        {boxes.map((box) => (
          <div
            key={box.id}
            style={{
              width: box.size,
              height: box.size,
              backgroundColor: box.color,
              borderRadius: "8px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
            }}
          ></div>
        ))}
      </div>
    </div>
  );
}

export default RandomUI;
