import TaskItem from "./TaskItem";

export default function TaskList({
  tasks,
  setTasks,
  filter,
  setFilter,
  search,
  setSearch,
}) {
  const filtered = tasks
    .filter((task) =>
      filter === "all"
        ? true
        : filter === "completed"
        ? task.completed
        : !task.completed
    )
    .filter((task) =>
      task.text.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <>
      <div className="controls">
        <select onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
        </select>

        <input
          placeholder="Search..."
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filtered.map((task) => (
        <TaskItem key={task.id} task={task} setTasks={setTasks} />
      ))}
    </>
  );
}
