import React, { useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

export function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  async function load() {
    const res = await fetch(`${API_BASE}/api/todos`);
    setTodos(await res.json());
  }

  useEffect(() => { load(); }, []);

  async function addTodo() {
    await fetch(`${API_BASE}/api/todos`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title }) });
    setTitle("");
    load();
  }

  async function toggle(todo) {
    await fetch(`${API_BASE}/api/todos/${todo._id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title: todo.title, done: !todo.done }) });
    load();
  }

  return (
    <div style={{ fontFamily: "system-ui", padding: 24 }}>
      <h1>Enterprise CI/CD Pipeline for MERN</h1>
      <p>Backend: {API_BASE}</p>
      <div>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Add todo" />
        <button onClick={addTodo}>Add</button>
      </div>
      <ul>
        {todos.map((t) => (
          <li key={t._id}>
            <label>
              <input type="checkbox" checked={t.done} onChange={() => toggle(t)} /> {t.title}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
