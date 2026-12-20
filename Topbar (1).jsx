import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import Icon from "./Icon.jsx";

export default function Topbar({ onMenu }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const q = location.pathname === "/tasks" ? params.get("q") || "" : "";

  // Typing in the global search jumps to My Tasks with ?q=... in the URL.
  const handleChange = (e) => {
    const value = e.target.value;
    navigate(value ? `/tasks?q=${encodeURIComponent(value)}` : "/tasks", { replace: true });
  };

  return (
    <header className="topbar">
      <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Open menu">
        <Icon name="menu" />
      </button>
      <label className="search">
        <Icon name="search" />
        <input type="search" placeholder="Search tasks..." value={q} onChange={handleChange} />
      </label>
    </header>
  );
}
