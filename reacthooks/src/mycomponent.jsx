import React, { useState } from "react";

function MyComponent() {
  const [name, setName] = useState("Guest");
  const [age, setAge] = useState(0);
  const [isEmployed, setisEmployed] = useState(false);
  const updateName = () => {
    setName("Brian");
  };
  const incrementAge = () => {
    setAge(age + 1);
  };
  const toggleEmployStatus = () => {
    setisEmployed(!isEmployed);
  };
  return (
    <div>
      <p>Name:{name}</p>
      <button onClick={updateName}> setName</button>

      <p>Age:{age}</p>
      <button onClick={incrementAge}> Increment Age</button>

      <p>Is Employed:{isEmployed ? "Yes" : "NO"}</p>
      <button onClick={toggleEmployStatus}> Toggle occupation status</button>
    </div>
  );
}
export default MyComponent;
