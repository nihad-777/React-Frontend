import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  function checkLogin() {

    fetch("http://localhost/Student_backend/Login.php", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        email: email,
        password: password
      })

    })

    .then(response => response.json())

    .then(data => {

      alert(data.message);

      if (data.success) {
        localStorage.setItem("isLoggedIn", "true");
        navigate("/dashboard");
      }

    })

    .catch(error => {
      console.log(error);
      alert("Cannot connect to backend");
    });

  }

  return (
    <div className="container">

      <h2>Login Form</h2>

      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={checkLogin}>
        Login
      </button>

      <p>
        Don't have an account?{" "}
        <Link to="/register">Register</Link>
      </p>

    </div>
  );
}

export default Login;