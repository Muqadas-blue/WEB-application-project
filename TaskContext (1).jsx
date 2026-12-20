import { createContext, useContext, useEffect, useState } from "react";

const TaskContext = createContext(null);

const TASKS_KEY = "taskflow.tasks";
const DELETED_KEY = "taskflow.deleted";

const seedTasks = [
  { id: 1, title: "Complete React project", description: "Finish all pages and CRUD.", status: "Pending", priority: "High", dueDate: "" },
  { id: 2, title: "Study for HAT", description: "Revise data structures notes.", status: "Completed", priority: "Medium", dueDate: "" },
  { id: 3, title: "Design portfolio", description: "Pick 3 projects to show.", status: "Pending", priority: "Low", dueDate: "" },
  { id: 4, title: "Read a book", description: "", status: "Completed", priority: "Low", dueDate: "" },
  { id: 5, title: "Push code to GitHub", description: "Commit often, push before Monday.", status: "Pending", priority: "High", dueDate: "" },
];

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(() => load(TASKS_KEY, seedTasks));
  const [deletedCount, setDeletedCount] = useState(() => load(DELETED_KEY, 0));

  useEffect(() => {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem(DELETED_KEY, JSON.stringify(deletedCount));
  }, [deletedCount]);

  const addTask = (data) =>
    setTasks((prev) => [{ ...data, id: Date.now() }, ...prev]);

  const updateTask = (id, data) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...data } : t)));

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    setDeletedCount((c) => c + 1);
  };

  const toggleStatus = (id) =>
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === "Completed" ? "Pending" : "Completed" } : t
      )
    );

  // Dashboard numbers are derived from the task list, so they always stay in sync.
  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.status === "Completed").length,
    pending: tasks.filter((t) => t.status === "Pending").length,
    deleted: deletedCount,
  };

  return (
    <TaskContext.Provider value={{ tasks, stats, addTask, updateTask, deleteTask, toggleStatus }}>
      {children}
    </TaskContext.Provider>
  );
}

export const useTasks = () => useContext(TaskContext);
