import React, { useState } from "react";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function checkLogin() {
    if (username === "admin" && password === "123") {
      alert("Login Successful");
    } else {
      alert("Invalid Username or Password");
    }
  }

  return (
    <div>
      <h2>Login Form</h2>

      <input
        type="text"
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={checkLogin}>Login</button>
    </div>
  );
}

export default Login;