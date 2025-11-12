import React from "react";

export default function Completed({ tasks }) {
  const completed = tasks.filter((t) => t.completed);
  return (
  <div className="page-container">
  <h2>Completed Tasks </h2>
  {completed.length === 0 ? (
  <p>No completed tasks yet.</p>
  ) : (
  <ul>
  {completed.map((t) => (
  <li key={t.id}>{t.text}</li>
  ))}
  </ul>
  )}
 </div>
  );
}
