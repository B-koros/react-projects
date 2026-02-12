//USEEFFECT => useEffect(function ,[dependancies])
//1.useEffect(()=>{}) runs after rerendering
//2.useEffect(()=>{},[]) Runs only on mount
//useEffect ((),[value]) Runs on mount + when the value changes

import React, { useState, useEffect } from "react";
function Component() {
  const [count, setCount] = useState(0);
  const [color, setColor] = useState("Green");
  useEffect(() => {
    document.title = `Count:${count} ${color}`; //as long as the count increases
    // the title is updated all along
  }, [count, color]); //when you add the color then the title will change the color with count
  function addCount() {
    setCount((c) => c + 1);
  }
  function subtractCount() {
    setCount((c) => c - 1);
  }
  function changeColor() {
    setColor((c) => (c === "green" ? "red" : "green"));
  }
  return (
    <>
      <h2 style={{ color: color }}>Count:{count}</h2>
      <button onClick={addCount}>Add</button>
      <button onClick={subtractCount}>Subtract</button>
      <br />
      <button onClick={changeColor}>Change Color</button>
    </>
  );
}
export default Component;
