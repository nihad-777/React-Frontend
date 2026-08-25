import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  }

  return (
    <nav className="navbar">

      <h2>Student Management</h2>

      <div>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/add">Add Student</Link>
        <Link to="/students">View Students</Link>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>
      </div>

    </nav>
  );
}

export default Navbar;