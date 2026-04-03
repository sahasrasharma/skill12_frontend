import React, { useEffect, useState } from "react";
import axios from "axios";

function AddStudent({ fetchStudents, editStudent, clearEdit }) {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: "",
  });

  useEffect(() => {
    if (editStudent) {
      setStudent(editStudent);
    }
  }, [editStudent]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (editStudent) {
      await axios.put(
        `http://localhost:8080/students/${editStudent.id}`,
        student
      );
      clearEdit();
    } else {
      await axios.post("http://localhost:8080/students", student);
    }

    setStudent({ name: "", email: "", course: "" });
    fetchStudents();
  };

  return (
    <div>
      <h2>{editStudent ? "Update Student" : "Add Student"}</h2>

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={student.name}
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={student.email}
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="text"
        name="course"
        placeholder="Enter Course"
        value={student.course}
        onChange={handleChange}
      />
      <br /><br />

      <button onClick={handleSubmit}>
        {editStudent ? "Update" : "Add"}
      </button>
    </div>
  );
}

export default AddStudent;