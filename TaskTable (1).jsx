import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";

export default function TaskTable({ tasks, startIndex = 0, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return (
      <div className="empty">
        <p>No tasks found.</p>
        <Link className="btn" to="/add">Add a task</Link>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Task title</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((t, i) => (
            <tr key={t.id}>
              <td>{startIndex + i + 1}</td>
              <td>
                <span className="task-title">{t.title}</span>
                {t.dueDate && <small className="muted">Due {t.dueDate}</small>}
              </td>
              <td>
                <button
                  className={`badge status-${t.status.toLowerCase()}`}
                  onClick={() => onToggle(t.id)}
                  title="Click to switch status"
                >
                  {t.status}
                </button>
              </td>
              <td><span className={`badge priority-${t.priority.toLowerCase()}`}>{t.priority}</span></td>
              <td>
                <div className="actions">
                  <Link className="act edit" to={`/edit/${t.id}`} aria-label={`Edit ${t.title}`}>
                    <Icon name="edit" size={15} />
                  </Link>
                  <button className="act del" onClick={() => onDelete(t.id)} aria-label={`Delete ${t.title}`}>
                    <Icon name="trash" size={15} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
