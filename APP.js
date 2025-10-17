import React, { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleAdd = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, task]);
      setTask("");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>📝 To-Do List</h2>
      
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter your task"
        style={{ padding: "8px", width: "250px" }}
      />
      <button
        onClick={handleAdd}
        style={{ padding: "8px 15px", marginLeft: "10px" }}
      >
        Add
      </button>

      <ul style={{ listStyle: "none", marginTop: "20px" }}>
        {tasks.map((t, index) => (
          <li
            key={index}
            style={{
              background: "#f2f2f2",
              margin: "5px auto",
              padding: "10px",
              width: "300px",
              borderRadius: "5px",
            }}
          >
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;