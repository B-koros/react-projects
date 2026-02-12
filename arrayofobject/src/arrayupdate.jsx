import React, { useState } from "react";
function MyComponent() {
  const [cars, setCars] = useState([]);
  const [carYear, setCarYear] = useState(new Date().getFullYear());
  const [carMake, setCarMake] = useState("");
  const [carModel, setCarModel] = useState("");

  function handleAddCars() {
    const newCar = { year: carYear, make: carMake, model: carModel };
    setCars((c) => [...c, newCar]);
    setCarYear(new Date().getFullYear());
    setCarMake("");
    setCarModel("");
  }
  function handleRemoveCar(index) {
    setCars((c) => c.filter((_, i) => i !== index));
  }
  function handleYearChange(event) {
    setCarYear(event.target.value);
  }
  function handleMakechange(event) {
    setCarMake(event.target.value);
  }
  function handleModelChange(event) {
    setCarModel(event.target.value);
  }
  return (
    <div>
      <h2>List of car Objects</h2>
      <ul>
        {cars.map((car, index) => (
          <li key={index} onClick={() => handleRemoveCar(index)}>
            {car.year}
            {car.make} {car.model}{" "}
          </li>
        ))}
      </ul>
      <input type="number" value={carYear} onChange={handleYearChange} />
      <br></br>
      <input
        type="text"
        value={carMake}
        onChange={handleMakechange}
        placeholder="Enter car make"
      />
      <br></br>
      <input
        type="text"
        value={carModel}
        onChange={handleModelChange}
        placeholder="Enter the model "
      />
      <br></br>
      <button onClick={handleAddCars}>Add Car</button>
    </div>
  );
}
export default MyComponent;
