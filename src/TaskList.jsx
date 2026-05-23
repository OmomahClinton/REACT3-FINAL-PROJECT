import React from "react";
import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onDelete, onEdit }) {
  if (tasks.length === 0) {
    return <p className="empty-message">No tasks remaining. Enjoy your day!</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem 
          key={task.id} 
          task={task} 
          onDelete={onDelete} 
          onEdit={onEdit} 
        />
      ))}
    </ul>
  );
}