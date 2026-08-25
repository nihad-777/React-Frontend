import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function EditStudent() {

  const location = useLocation();
  const navigate = useNavigate();

  const student = location.state;

  const [name, setName] = useState(
    student ? student.name : ""
  );

  const [email, setEmail] = useState(
    student ? student.email : ""
  );

  const [course, setCourse] = useState(
    student ? student.course : ""
  );

  const [semester, setSemester] = useState(
    student ? student.semester : ""
  );


  // If no student was selected
  if (!student) {

    return (
      <div>

        <Navbar />

        <div className="container">

          <h2>No Student Selected</h2>

          <button
            onClick={() => navigate("/students")}
          >
            Back to Student List
          </button>

        </div>

      </div>
    );

  }


  // UPDATE STUDENT
  function updateStudent() {

    fetch(
      "http://localhost/Student_backend/UpdateStudent.php",
      {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({

          id: student.id,

          name: name,

          email: email,

          course: course,

          semester: semester

        })

      }
    )

    .then(response => response.json())

    .then(data => {

      alert(data.message);

      if (data.success) {

        navigate("/students");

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

        <h1>Edit Student</h1>


        <label>Name</label>

        <input
          type="text"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />


        <label>Email</label>

        <input
          type="email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />


        <label>Course</label>

        <input
          type="text"
          value={course}
          onChange={(e) =>
            setCourse(e.target.value)
          }
        />


        <label>Semester</label>

        <input
          type="number"
          value={semester}
          onChange={(e) =>
            setSemester(e.target.value)
          }
        />


        <br /><br />


        <button onClick={updateStudent}>
          Update Student
        </button>


        <button
          className="delete-btn"
          onClick={() =>
            navigate("/students")
          }
        >
          Cancel
        </button>

      </div>

    </div>
  );
}

export default EditStudent;