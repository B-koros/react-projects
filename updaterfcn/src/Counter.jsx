//updater function =>is a functionpasssed  as an argument to  setState() usualy ex(setYear(y =>y+1))
//Allow for safe update based  on the previous  state used with multiple  state update and asynchronous  function  Good practice to use updater function

import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  function increment() {
    setCount((c) => c + 2);
    setCount((c) => c + 2);
  }
  function decrement() {
    setCount((c) => c - 2);
    setCount((c) => c - 2);
  }
  function reset() {
    setCount(0);
  }
  return (
    <>
      <p>Counter Program</p>
      <div>
        <h1>{count}</h1>
        <button onClick={increment}>Increment</button>
        <button onClick={reset}>reset</button>
        <button onClick={decrement}>Decrement</button>
      </div>
    </>
  );
}
export default Counter;
