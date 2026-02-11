import React, { useState } from "react";

function ColorPicker() {
  const [color, setColor] = useState("#ffffff");
  return (
    <>
      <div className="Color-picker">
        <h1>Color picker</h1>
        <div className="color-Display" style={{ backgroundColor: color }}>
          <p>Select Color:{color}</p>
        </div>
        <label> Select a color</label>
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />
      </div>
    </>
  );
}
export default ColorPicker;
