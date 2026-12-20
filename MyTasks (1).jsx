import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useTasks } from "../context/TaskContext.jsx";
import TaskTable from "../components/TaskTable.jsx";
import Pagination from "../components/Pagination.jsx";

const PER_PAGE = 5;

export default function MyTasks() {
  const { tasks, toggleStatus, deleteTask } = useTasks();
  const [params] = useSearchParams();
  const query = (params.get("q") || "").toLowerCase();

  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () =>
      tasks.filter(
        (t) =>
          (t.title.toLowerCase().includes(query) || t.description.toLowerCase().includes(query)) &&
          (status === "All" || t.status === status) &&
          (priority === "All" || t.priority === priority)
      ),
    [tasks, query, status, priority]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));

  // Go back to page 1 when filters change, and clamp the page after deletes.
  useEffect(() => setPage(1), [query, status, priority]);
  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const start = (page - 1) * PER_PAGE;
  const visible = filtered.slice(start, start + PER_PAGE);

  const handleDelete = (id) => {
    if (window.confirm("Delete this task?")) deleteTask(id);
  };

  return (
    <>
      <div className="section-head">
        <h1 className="page-title">My tasks</h1>
        <Link className="btn small" to="/add">+ Add task</Link>
      </div>

      <section className="card">
        <div className="filters">
          <label>
            Status
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option>All</option>
              <option>Pending</option>
              <option>Completed</option>
            </select>
          </label>
          <label>
            Priority
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option>All</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </label>
          {query && <p className="muted">Showing results for “{params.get("q")}”</p>}
        </div>

        <TaskTable tasks={visible} startIndex={start} onToggle={toggleStatus} onDelete={handleDelete} />
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </section>
    </>
  );
}
