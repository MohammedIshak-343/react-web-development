import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [participants, setParticipants] = useState([]);
  const [message, setMessage] = useState("");

  const register = () => {
    if (name === "" || email === "") {
      setMessage("Please fill all fields.");
      return;
    }

    const exists = participants.find((p) => p.email === email);

    if (exists) {
      setMessage("Email already registered!");
      return;
    }

    setParticipants([...participants, { name, email }]);
    setMessage("Registration Successful!");
    setName("");
    setEmail("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Workshop Registration</h2>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <button onClick={register}>Register</button>

      <p>{message}</p>

      <h3>Participants</h3>
      <ul>
        {participants.map((p, index) => (
          <li key={index}>
            {p.name} - {p.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;