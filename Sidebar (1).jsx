import { NavLink } from "react-router-dom";
import Icon from "./Icon.jsx";

const links = [
  { to: "/", label: "Dashboard", icon: "home", end: true },
  { to: "/add", label: "Add Task", icon: "plus" },
  { to: "/tasks", label: "My Tasks", icon: "list" },
  { to: "/about", label: "About", icon: "info" },
  { to: "/contact", label: "Contact", icon: "mail" },
];

export default function Sidebar({ open, onClose, theme, onToggleTheme }) {
  return (
    <>
      <div className={`scrim ${open ? "show" : ""}`} onClick={onClose} />
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="brand">
          <span className="brand-mark"><Icon name="tasks" size={20} /></span>
          TaskFlow
        </div>

        <nav>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} onClick={onClose} className="nav-link">
              <Icon name={l.icon} />
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-foot">
          <button className="theme-btn" onClick={onToggleTheme}>
            <Icon name={theme === "dark" ? "sun" : "moon"} />
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </button>
          <div className="user">
            <span className="avatar">U</span>
            <div>
              <strong>Your Name</strong>
              <small>Online</small>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
