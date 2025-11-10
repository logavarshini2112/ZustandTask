import React from "react";
import { useStore } from "./store";

export default function Display({ goToStorage }) {
  const users = useStore((state) => state.users);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Display Page</h2>

      {users.length === 0 ? (
        <p>No users added yet.</p>
      ) : (
        <ul>
          {users.map((user, index) => (
            <li key={index}>
              <strong>Name:</strong> {user.name} |{" "}
              <strong>Email:</strong> {user.email}
            </li>
          ))}
        </ul>
      )}

      <button onClick={goToStorage}>Back to Storage</button>
    </div>
  );
}
