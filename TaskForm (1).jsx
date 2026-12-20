import { useState } from "react";

const empty = { title: "", description: "", status: "Pending", priority: "Medium", dueDate: "" };

export default function TaskForm({ initial, submitLabel, onSubmit, onCancel }) {
  const [form, setForm] = useState({ ...empty, ...initial });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.title.trim().length < 3) {
      setError("Title must be at least 3 characters.");
      return;
    }
    setError("");
    onSubmit({ ...form, title: form.title.trim(), description: form.description.trim() });
  };

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <label>
        Task title
        <input name="title" value={form.title} onChange={handleChange} placeholder="e.g. Finish React project" />
        {error && <span className="error">{error}</span>}
      </label>

      <label>
        Description
        <textarea name="description" rows="3" value={form.description} onChange={handleChange} placeholder="Optional details" />
      </label>

      <div className="row">
        <label>
          Status
          <select name="status" value={form.status} onChange={handleChange}>
            <option>Pending</option>
            <option>Completed</option>
          </select>
        </label>
        <label>
          Priority
          <select name="priority" value={form.priority} onChange={handleChange}>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </label>
        <label>
          Due date
          <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />
        </label>
      </div>

      <div className="form-actions">
        <button type="button" className="btn ghost" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn">{submitLabel}</button>
      </div>
    </form>
  );
}
