export default function TaskItem({ task, setTasks }) {
  return (
    <div className={`task ${task.completed ? "done" : ""}`}>
      <span
        onClick={() =>
          setTasks((prev) =>
            prev.map((t) =>
              t.id === task.id ? { ...t, completed: !t.completed } : t
            )
          )
        }
      >
        {task.text}
      </span>

      <button
        onClick={() =>
          setTasks((prev) => prev.filter((t) => t.id !== task.id))
        }
      >
        Delete
      </button>
    </div>
  );
}
