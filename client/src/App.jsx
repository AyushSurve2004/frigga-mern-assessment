
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/tasks";

const getErrorMessage = async (response, fallback) => {
  try {
    const data = await response.json();
    return data.message || fallback;
  } catch {
    return fallback;
  }
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    setError("");
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(await getErrorMessage(response, "Failed to fetch tasks"));
      }

      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
      setError(error.message);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (e) => {
    e.preventDefault();
    setError("");

    if (!task.trim()) return;

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: task }),
      });

      if (!response.ok) {
        throw new Error(await getErrorMessage(response, "Failed to add task"));
      }

      setTask("");
      fetchTasks();
    } catch (error) {
      console.error(error.message);
      setError(error.message);
    }
  };

  const toggleTask = async (id, completed) => {
    setError("");
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !completed }),
      });

      if (!response.ok) {
        throw new Error(await getErrorMessage(response, "Failed to update task"));
      }

      fetchTasks();
    } catch (error) {
      console.error(error.message);
      setError(error.message);
    }
  };

  const deleteTask = async (id) => {
    setError("");
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(await getErrorMessage(response, "Failed to delete task"));
      }

      fetchTasks();
    } catch (error) {
      console.error(error.message);
      setError(error.message);
    }
  };

  return (
    <div className="container">
      <h1>Task Manager</h1>
      <p>Manage your daily tasks easily.</p>

      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>

      {error && <p className="error">{error}</p>}

      <div className="task-list">
        {tasks.length === 0 ? (
          <p>No tasks added yet.</p>
        ) : (
          tasks.map((item) => (
            <div className="task-item" key={item._id}>
              <span className={item.completed ? "completed" : ""}>
                {item.title}
              </span>

              <button
                onClick={() => toggleTask(item._id, item.completed)}
              >
                {item.completed ? "Undo" : "Complete"}
              </button>

              <button onClick={() => deleteTask(item._id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
