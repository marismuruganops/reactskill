import { useState } from "react";
import "./TodoList.css";

export default function TodoList() {
  const [tasks, setTasks] = useState(["Buy milk", "Study React", "Exercise"]);
  const [newTask, setNewTask] = useState("");

  // Add new task
  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, newTask]);
    setNewTask("");
  };

  // Remove task by index
  const removeTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  // Handle Enter key
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };

  return (
    <div className="todo-container">
      <div className="todo-box">
        <h2>📝 My Tasks</h2>

        {/* Input + Button */}
        <div className="input-section">
          <input
            type="text"
            placeholder="Add a new task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <button onClick={addTask}>Add</button>
        </div>

        {/* Task List */}
        {tasks.length === 0 ? (
          <p>No tasks for today</p>
        ) : (
          <ul>
            {tasks.map((task, index) => (
              <li key={index}>
                <span>{task}</span>
                <button
                  className="remove-btn"
                  onClick={() => removeTask(index)}
                >
                  ❌
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
