import { useEffect, useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/tasks");
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.log("Fetch error:", error);
    }
  };

  const handleSubmit = async () => {
    if (!task.trim()) return;
    try {
      const response = await fetch("http://localhost:5000/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: task }),
      });
      const newTask = await response.json();
      setTasks((prev) => [...prev, newTask]);
      setTask("");
    } catch (error) {
      console.log("Submit error:", error);
    }
  };

  const handleToggle = async (id, completed) => {
    try {
      const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !completed }),  // flip it
      });
      const updatedTask = await response.json();
      setTasks((prev) =>
        prev.map((t) => (t._id === id ? updatedTask : t))  // swap in updated
      );
    } catch (error) {
      console.log("Update error:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: "DELETE",
      });
      setTasks((prev) => prev.filter((t) => t._id !== id));  // remove from state
    } catch (error) {
      console.log("Delete error:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div>
      <h1>Task List</h1>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={handleSubmit}>Add Task</button>

      <div>
        {tasks.map((item) => (
          <div key={item._id}>
            <span
              onClick={() => handleToggle(item._id, item.completed)}
              style={{
                textDecoration: item.completed ? "line-through" : "none",
                cursor: "pointer",
                marginRight: "10px",
              }}
            >
              {item.title}
            </span>
            <button onClick={() => handleDelete(item._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;