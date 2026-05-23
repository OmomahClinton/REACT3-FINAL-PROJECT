import React, { useState, useEffect } from "react";
import TaskList from "./TaskList.jsx";
import TaskItem from "./TaskItem.jsx";
import "./App.css"; // Optional styling file

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");

  // 1. Load tasks from localStorage when the app boots up
  useEffect(() => {
    const savedTasks = localStorage.getItem("genesis_tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // 2. Automatically save tasks to localStorage whenever the task array changes
  useEffect(() => {
    localStorage.setItem("genesis_tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Handle adding a new task
  const handleAddTask = (e) => {
    e.preventDefault();
    if (!taskInput.trim()) return;

    const newTask = {
      id: Date.now(), // Unique ID based on time timestamp
      text: taskInput,
    };

    setTasks([...tasks, newTask]);
    setTaskInput(""); // Clear field
  };

  // Handle deleting a task
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Handle editing/updating task text
  const handleEditTask = (id, newText) => {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, text: newText } : task))
    );
  };

  return (
    <div className="app-container">
      <div className="task-card">
        <h2>Genesis Task Manager</h2>
        
        <form onSubmit={handleAddTask} className="task-form">
          <input
            type="text"
            placeholder="What needs to be done?"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
          />
          <button type="submit">Add Task</button>
        </form>

        <TaskList 
          tasks={tasks} 
          onDelete={handleDeleteTask} 
          onEdit={handleEditTask} 
        />
      </div>
    </div>
  );
}
