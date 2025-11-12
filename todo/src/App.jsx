import React, { useState } from "react";
import Login from "./Components/Login";
import Todo from "./Components/Todo";
import Completed from "./Components/Completed";
import Deleted from "./Components/Deleted";
import "./App.css";

export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("todo");
  const [tasks, setTasks] = useState([]);
  const [deleted, setDeleted] = useState([]);

  if (!user) {
    return <Login setUser={setUser} />;
  }

  return (
    <div className="app-container">
      <nav className="navbar">
        <button onClick={() => setPage("todo")}>To-Do</button>
        <button onClick={() => setPage("completed")}>Completed</button>
        <button onClick={() => setPage("deleted")}>Deleted</button>
        <button onClick={() => setUser(null)}>Logout</button>
      </nav>

      {page === "todo" && (
        <Todo tasks={tasks} setTasks={setTasks} setDeleted={setDeleted} />
      )}
      {page === "completed" && <Completed tasks={tasks} />}
      {page === "deleted" && <Deleted deleted={deleted} />}
    </div>
  );
}
