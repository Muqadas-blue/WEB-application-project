import { useNavigate } from "react-router-dom";
import { useTasks } from "../context/TaskContext.jsx";
import TaskForm from "../components/TaskForm.jsx";

export default function AddTask() {
  const { addTask } = useTasks();
  const navigate = useNavigate();

  return (
    <>
      <h1 className="page-title">Add task</h1>
      <TaskForm
        submitLabel="Add task"
        onSubmit={(data) => {
          addTask(data);
          navigate("/tasks");
        }}
        onCancel={() => navigate(-1)}
      />
    </>
  );
}
