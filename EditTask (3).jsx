import { Link, useNavigate, useParams } from "react-router-dom";
import { useTasks } from "../context/TaskContext.jsx";
import TaskForm from "../components/TaskForm.jsx";

export default function EditTask() {
  const { id } = useParams();
  const { tasks, updateTask } = useTasks();
  const navigate = useNavigate();
  const task = tasks.find((t) => t.id === Number(id));

  if (!task) {
    return (
      <div className="card empty">
        <p>This task no longer exists.</p>
        <Link className="btn" to="/tasks">Back to My Tasks</Link>
      </div>
    );
  }

  return (
    <>
      <h1 className="page-title">Edit task</h1>
      <TaskForm
        initial={task}
        submitLabel="Save changes"
        onSubmit={(data) => {
          updateTask(task.id, data);
          navigate("/tasks");
        }}
        onCancel={() => navigate("/tasks")}
      />
    </>
  );
}
