import React, { useState } from "react";

function MyComponent() {
  const [car, setCar] = useState({
    year: 2024,
    Make: "Ford",
    Model: "Mustang",
  });

  function handleYear(event) {
    setCar((c) => ({
      ...c,
      year: Number(event.target.value),
    }));
  }

  function handleMake(event) {
    setCar((c) => ({
      ...c,
      Make: event.target.value,
    }));
  }

  function handleModel(event) {
    setCar((c) => ({
      ...c,
      Model: event.target.value,
    }));
  }

  return (
    <div>
      <p>
        Your favourite car is: {car.year} {car.Make} {car.Model}
      </p>

      <input type="number" value={car.year} onChange={handleYear} />
      <br />

      <input type="text" value={car.Make} onChange={handleMake} />
      <br />

      <input type="text" value={car.Model} onChange={handleModel} />
    </div>
  );
}

export default MyComponent;
