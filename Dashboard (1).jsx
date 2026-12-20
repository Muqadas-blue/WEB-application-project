import { Link } from "react-router-dom";
import { useTasks } from "../context/TaskContext.jsx";
import StatCard from "../components/StatCard.jsx";
import TaskTable from "../components/TaskTable.jsx";

export default function Dashboard() {
  const { tasks, stats, toggleStatus, deleteTask } = useTasks();

  const handleDelete = (id) => {
    if (window.confirm("Delete this task?")) deleteTask(id);
  };

  return (
    <>
      <section className="hero">
        <div>
          <h1>Stay productive</h1>
          <p>Organize your tasks and get more done.</p>
          <Link className="btn light" to="/add">Add new task</Link>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span /><span /><span />
        </div>
      </section>

      <section className="stats">
        <StatCard icon="tasks" label="Total tasks" value={stats.total} tone="blue" />
        <StatCard icon="check" label="Completed" value={stats.completed} tone="green" />
        <StatCard icon="clock" label="Pending" value={stats.pending} tone="amber" />
        <StatCard icon="trash" label="Deleted" value={stats.deleted} tone="red" />
      </section>

      <section className="card">
        <div className="section-head">
          <h2>Recent tasks</h2>
          <Link className="btn small" to="/tasks">View all</Link>
        </div>
        <TaskTable tasks={tasks.slice(0, 4)} onToggle={toggleStatus} onDelete={handleDelete} />
      </section>
    </>
  );
}
