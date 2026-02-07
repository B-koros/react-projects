import styles from "./counter.module.css";
import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const increment = () => {
    setCount(count + 1);
  };
  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };
  return (
    <div className={styles.counter}>
      <p className={styles.display}>{count}</p>
      <button className={styles.increment} onClick={increment}>
        Increment
      </button>
      <button className={styles.reset} onClick={reset}>
        Reset
      </button>
      <button className={styles.decrement} onClick={decrement}>
        Decrement
      </button>
    </div>
  );
}
export default Counter;
