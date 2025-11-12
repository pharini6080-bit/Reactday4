import React from "react";

export default function Deleted({ deleted }) {
  return (
 <div className="page-container">
  <h2>Deleted Tasks</h2>
  {deleted.length === 0 ? (
  <p>No deleted tasks yet.</p>
  ) : (
  <ul>
  {deleted.map((t) => (
  <li key={t.id}>{t.text}</li>
  ))}
  </ul>
  )}
  </div>
  );
}
