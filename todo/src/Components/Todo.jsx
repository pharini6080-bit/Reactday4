import React, { useState } from "react";

export default function Todo({ tasks, setTasks, setDeleted }) {
  const [task, setTask] = useState("");

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), text: task, completed: false }]);
    setTask("");
  };

  const toggleComplete = (id) => {
    setTasks(
    tasks.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    )
    );
  };

  const deleteTask = (id) => {
    const deletedTask = tasks.find((t) => t.id === id);
    setDeleted((prev) => [...prev, deletedTask]);
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div className="todo-container">
    <h2>My Tasks</h2>
    <div className="input-area">
      <input
        type="text" placeholder="Enter task" value={task} onChange={(e) => setTask(e.target.value)}
    />
    <button onClick={addTask}>Add</button>
  </div>

  <ul>
  {tasks.map((t) => (
  <li key={t.id}>
  <span
    onClick={() => toggleComplete(t.id)}
    style={{
    textDecoration: t.completed ? "line-through" : "none",
    color: t.completed ? "gray" : "black",
    }}
    >
    {t.text}
    </span ><button onClick={() => deleteTask(t.id)}>Delete</button>
    </li>
    ))}
    </ul>
    </div>
  );
}
