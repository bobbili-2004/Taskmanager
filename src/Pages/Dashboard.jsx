import { useState, useEffect } from "react";
import Navbar from "../Components/Navbar";
import TaskForm from "../Components/TaskForm";
import TaskList from "../Components/TaskList";

export default function Dashboard() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <>
      <Navbar />
      <div className="container">
        <TaskForm setTasks={setTasks} />
        <TaskList
          tasks={tasks}
          setTasks={setTasks}
          filter={filter}
          setFilter={setFilter}
          search={search}
          setSearch={setSearch}
        />
      </div>
    </>
  );
}
