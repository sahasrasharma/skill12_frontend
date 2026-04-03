import React, { useEffect, useState } from "react";
import axios from "axios";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";

function App() {
  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);

  const fetchStudents = async () => {
    const response = await axios.get("http://localhost:8080/students");
    setStudents(response.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const deleteStudent = async (id) => {
    await axios.delete(`http://localhost:8080/students/${id}`);
    fetchStudents();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Student Management System</h1>

      <AddStudent
        fetchStudents={fetchStudents}
        editStudent={editStudent}
        clearEdit={() => setEditStudent(null)}
      />

      <br />

      <StudentList
        students={students}
        onDelete={deleteStudent}
        onEdit={setEditStudent}
      />
    </div>
  );
}

export default App;