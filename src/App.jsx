import { useReducer, useRef, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import React from "react";

export const Task = ({ task }) => {
  return (
    <div>
      <p style={{ color: task.complete ? "green" : "red" }}>{task.label}</p>
      <p>{task.completed}</p>
    </div>
  );
};

const todoReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TODO":
      return {
        ...state,
        tasks: [
          ...state.tasks,
          { id: state.nextId, label: action.label, complete: false },
        ],
        nextId: state.nextId++,
      };
    case "TOGGLE_TODO":
      return {
        ...state,
        tasks: state.tasks.map((todo) =>
          todo.id === action.id ? { ...todo, complete: !todo.complete } : todo
        ),
      };
    case "DELETE_TODO":
      return {
        ...state,
        tasks: state.tasks.filter((todo) => todo.id !== action.id),
      };
    default:
      throw new Error("Action non reconnue");
  }
};

const initialState = {
  tasks: [],
  nextId: 1,
};

function App() {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input.trim() === "") return;
    dispatch({ type: "ADD_TODO", label: input });
    setInput("");
  };

  return (
    <>
      <h1>Todo App</h1>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Nouvelle tâche"
      />
      <button onClick={handleAdd}>Ajouter</button>

      <div>
        {state.tasks.map((todo) => (
          <div key={todo.id}>
            <Task task={todo} />
            <button
              onClick={() => dispatch({ type: "TOGGLE_TODO", id: todo.id })}
            >
              {!todo.complete ? "Compléter" : "Annuler"}
            </button>
            <button
              onClick={() => dispatch({ type: "DELETE_TODO", id: todo.id })}
            >
              Supprimer
            </button>
          </div>
        ))}
      </div>
      {state.tasks.filter((t) => !t.complete).length}
    </>
  );
}

export default App;
