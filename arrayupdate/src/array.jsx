import React, { useState } from "react";

function FoodList() {
  const [foods, setFood] = useState(["Apple", "Orange", "Banana"]);
  const [newFood, setNewFood] = useState("");

  function handleAddFood() {
    if (newFood.trim() === "") return;

    setFood((f) => [...f, newFood]);
    setNewFood("");
  }

  function handleRemoveFood(index) {
    setFood((f) => f.filter((_, i) => i !== index));
  }

  return (
    <div>
      <h1>List of Food</h1>

      <ul>
        {foods.map((food, index) => (
          <li key={index} onClick={() => handleRemoveFood(index)}>
            {food}
          </li>
        ))}
      </ul>

      <input
        type="text"
        value={newFood}
        onChange={(e) => setNewFood(e.target.value)}
        placeholder="Enter food name"
      />

      <button onClick={handleAddFood}>Add Food</button>
    </div>
  );
}

export default FoodList;
