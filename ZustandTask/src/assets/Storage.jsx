import React, { useState } from "react";
import { useStore } from "./store";

export default function Storage({ goToDisplay }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const addUser = useStore((state) => state.addUser);

  const handleAdd = () => {
    if (name.trim() === "" || email.trim() === "") {
      alert("Enter both name and email!");
      return;
    }
    addUser(name, email);
    setName("");
    setEmail("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Sign In</h2>
      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <br />
      <button onClick={handleAdd}>Add</button>
      <button onClick={goToDisplay} style={{ marginLeft: "10px" }}>
        Go to Display
      </button>
    </div>
  );
}
