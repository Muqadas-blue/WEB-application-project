export default function About() {
  return (
    <>
      <h1 className="page-title">About TaskFlow</h1>
      <section className="card prose">
        <p>
          TaskFlow is a small task manager built with React. You can add tasks, set a priority and a
          status, edit them later, and delete them when they are no longer needed.
        </p>
        <h2>What it does</h2>
        <ul>
          <li>Dashboard with live counts for total, completed, pending and deleted tasks.</li>
          <li>Search by title, and filter by status or priority.</li>
          <li>Your tasks are saved in this browser, so they are still here after a refresh.</li>
        </ul>
        <h2>Built with</h2>
        <p>React, React Router, Context API, localStorage and plain CSS.</p>
      </section>
    </>
  );
}
