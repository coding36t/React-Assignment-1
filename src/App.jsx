
import "./App.css";
import { useState } from "react";

const App = () => {
  const [students, setStudents] = useState([
    { name: "Muhazzib", batch: 22, isActive: true, id: 34235 },
    { name: "Bilal", batch: 23, isActive: false, id: 14323 },
    { name: "umar", batch: 22, isActive: true, id: 15333 },
  ]);

  const toggleStatus = (id) => {
    setStudents((previousStudents) => {
      return previousStudents.map((student) => {
        return student.id === id
          ? { ...student, isActive: !student.isActive }
          : student;
      });
    });
  };

  return (
    <div>
      <h1>Students</h1>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Batch</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {students.map(({ name, batch, id, isActive }) => (
            <tr key={id}>
              <td>{name}</td>
              <td>{batch}</td>
              <td>
                <button
                  onClick={() => toggleStatus(id)}
                  style={{
                    backgroundColor: isActive ? "green" : "red",
                    color: "white",
                    border: "none",
                    padding: "8px 15px",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  {isActive ? "Active" : "Deactive"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;
