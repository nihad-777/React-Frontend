import React from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

function Dashboard() {
  return (
  <div>

    <Navbar />

    <div className="dashboard">

      <h1>Student Management System</h1>
      <h2>Dashboard</h2>

      <div className="dashboard-buttons">

        <Link to="/add">
          <button>Add Student</button>
        </Link>

        <Link to="/students">
          <button>View Students</button>
        </Link>

      </div>

    </div>

  </div>
);
}

export default Dashboard;