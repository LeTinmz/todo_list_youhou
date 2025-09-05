import React from "react";

export const Task = ({ task }) => {
  return (
    <div>
      <p style={{ color: task.complete ? "green" : "red" }}>{task.label}</p>
      <p>{task.completed}</p>
    </div>
  );
};
