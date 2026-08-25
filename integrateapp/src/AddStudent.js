import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

function AddStudent() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [semester, setSemester] = useState("");

  function addStudent() {

    fetch("http://localhost/Student_backend/AddStudent.php", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        name: name,
        email: email,
        course: course,
        semester: semester
      })

    })

    .then(response => response.json())

    .then(data => {

      alert(data.message);

      if (data.success) {
        setName("");
        setEmail("");
        setCourse("");
        setSemester("");
      }

    })

    .catch(error => {
      console.log(error);
      alert("Cannot connect to backend");
    });

  }

  return (
    <div>

      <Navbar />

      <div className="container">

        <h1>Add Student</h1>

        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />

        <input
          type="number"
          placeholder="Semester"
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
        />

        <br /><br />

        <button onClick={addStudent}>
          Add Student
        </button>

        <br /><br />

        <Link to="/dashboard">
          Back to Dashboard
        </Link>

      </div>

    </div>
  );
}

export default AddStudent;