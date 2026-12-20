# TaskFlow – Task Management System (React JS)

## Run locally
```bash
npm install
npm run dev
```
Open the link shown in the terminal (usually http://localhost:5173).

## Features
- Dashboard with live counts (total, completed, pending, deleted)
- Add, edit, delete tasks; set status (Pending/Completed) and priority (High/Medium/Low)
- Search (top bar) and filter by status / priority, with pagination
- About and Contact pages (Contact form has validation)
- Data saved in localStorage; light/dark mode; responsive layout

## Structure
- `src/context/TaskContext.jsx` – all task state + localStorage (useState, useEffect, Context)
- `src/components/` – Sidebar, Topbar, StatCard, TaskTable, TaskForm, Pagination
- `src/pages/` – Dashboard, AddTask, EditTask, MyTasks, About, Contact
- `src/App.jsx` – layout and React Router routes
