import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import AddTask from "./pages/AddTask.jsx";
import EditTask from "./pages/EditTask.jsx";
import MyTasks from "./pages/MyTasks.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("taskflow.theme") || "light");
  const location = useLocation();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("taskflow.theme", theme);
  }, [theme]);

  useEffect(() => setMenuOpen(false), [location.pathname]);

  return (
    <div className="layout">
      <Sidebar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        theme={theme}
        onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")}
      />
      <div className="main">
        <Topbar onMenu={() => setMenuOpen(true)} />
        <main className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add" element={<AddTask />} />
            <Route path="/tasks" element={<MyTasks />} />
            <Route path="/edit/:id" element={<EditTask />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<div className="card empty"><p>Page not found.</p></div>} />
          </Routes>
        </main>
        <footer className="footer">
          <span>© {new Date().getFullYear()} TaskFlow. All rights reserved.</span>
        </footer>
      </div>
    </div>
  );
}
