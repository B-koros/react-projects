import React, { useState } from "react";
import styles from "./todo-list.module.css";

function ToDoList() {
  const [tasks, setTask] = useState([]);
  const [newTask, setNewTask] = useState("");
  function hanndleInputChange(event) {
    setNewTask(event.target.value);
  }
  function addTask() {
    if (newTask.trim() !== "") {
      setTask((t) => [...t, newTask]);
      setNewTask("");
    }
  }
  function deleteTask(index) {
    const updatedTask = tasks.filter((_, i) => i !== index);
    setTask(updatedTask);
  }
  function moveTaskUp(index) {
    if (index > 0) {
      const updatedTask = [...tasks];

      [updatedTask[index - 1], updatedTask[index]] = [
        updatedTask[index],
        updatedTask[index - 1],
      ];

      setTask(updatedTask);
    }
  }

  function moveTaskDown(index) {
    if (index < tasks.length - 1) {
      const updatedTask = [...tasks];
      [updatedTask[index], updatedTask[index + 1]] = [
        updatedTask[index + 1],
        updatedTask[index],
      ];
      setTask(updatedTask);
    }
  }
  return (
    <div className={styles.Content}>
      <h1>To-Do-List</h1>
      <div className={styles.Container}>
        <input
          type="text"
          placeholder="Enter Task"
          value={newTask}
          onChange={hanndleInputChange}
        />
        <button className={styles.Addbtn} onClick={addTask}>
          Add
        </button>
      </div>
      <ol>
        {tasks.map((task, index) => (
          <li key={index}>
            <span>{task}</span>
            <button
              className={styles.deletebtn}
              onClick={() => deleteTask(index)}
            >
              {" "}
              Delete
            </button>
            <button
              className={styles.moveupbtn}
              onClick={() => moveTaskUp(index)}
            >
              {" "}
              Move 🔼
            </button>
            <button
              className={styles.movedownbtn}
              onClick={() => moveTaskDown(index)}
            >
              {" "}
              Move 🔽
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default ToDoList;
