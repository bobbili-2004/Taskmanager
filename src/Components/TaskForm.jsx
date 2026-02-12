import { useState } from "react";

export default function TaskForm({ setTasks }) {
  const [text, setText] = useState("");

  const addTask = (e) => {
    e.preventDefault();
    setTasks((prev) => [
      ...prev,
      { id: Date.now(), text, completed: false },
    ]);
    setText("");
  };

  return (
    <form onSubmit={addTask}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add task..."
        required
      />
      <button>Add</button>
    </form>
  );
}
