import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function ViewStudents() {

  const [students, setStudents] = useState([]);

  const navigate = useNavigate();


  // VIEW STUDENTS
  useEffect(() => {

    fetch("http://localhost/Student_backend/ViewStudents.php")

    .then(response => response.json())

    .then(data => {
      setStudents(data);
    })

    .catch(error => {
      console.log(error);
    });

  }, []);


  // EDIT STUDENT
  function editStudent(student) {

    navigate("/edit", {
      state: student
    });

  }


  // DELETE STUDENT
  function deleteStudent(id) {

    if (window.confirm(
      "Are you sure you want to delete this student?"
    )) {

      fetch(
        "http://localhost/Student_backend/DeleteStudent.php",
        {

          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            id: id
          })

        }
      )

      .then(response => response.json())

      .then(data => {

        alert(data.message);

        if (data.success) {

          setStudents(
            students.filter(
              student => student.id != id
            )
          );

        }

      })

      .catch(error => {

        console.log(error);

        alert("Cannot connect to backend");

      });

    }

  }


  return (
    <div>

      <Navbar />

      <div className="table-container">

        <h1>Student List</h1>

        <table>

          <thead>

            <tr>

              <th>ID</th>

              <th>Name</th>

              <th>Email</th>

              <th>Course</th>

              <th>Semester</th>

              <th>Action</th>

            </tr>

          </thead>


          <tbody>

            {students.map((student) => (

              <tr key={student.id}>

                <td>{student.id}</td>

                <td>{student.name}</td>

                <td>{student.email}</td>

                <td>{student.course}</td>

                <td>{student.semester}</td>

                <td>

                  <button
                    className="edit-btn"
                    onClick={() =>
                      editStudent(student)
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteStudent(student.id)
                    }
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

        <br /><br />

        <Link to="/dashboard">
          Back to Dashboard
        </Link>

      </div>

    </div>
  );
}

export default ViewStudents;