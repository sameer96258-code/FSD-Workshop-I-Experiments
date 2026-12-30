import { useEffect, useState } from "react";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000"
).replace(/\/$/, "");

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}

export default function App() {
  const [students, setStudents] = useState([]);
  const [rollNo, setRollNo] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [branch, setBranch] = useState("");
  const [error, setError] = useState("");

  const loadStudents = async () => {
    try {
      const data = await request("/api/students");
      setStudents(Array.isArray(data) ? data : data.students || []);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleAddStudent = async (e) => {
    e.preventDefault();
    try {
      await request("/api/students", {
        method: "POST",
        body: JSON.stringify({
          rollNo: rollNo.trim(),
          name: name.trim(),
          age: Number(age),
          branch: branch.trim(),
        }),
      });
      setRollNo("");
      setName("");
      setAge("");
      setBranch("");
      loadStudents();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await request(`/api/students/${id}`, { method: "DELETE" });
      loadStudents();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ maxWidth: "700px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>Student Management System</h2>

      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      <form
        onSubmit={handleAddStudent}
        style={{ display: "flex", gap: "8px", marginBottom: "20px", flexWrap: "wrap" }}
      >
        <input
          type="text"
          placeholder="Roll No"
          value={rollNo}
          onChange={(e) => setRollNo(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Branch (e.g. CSE)"
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
          required
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {students.map((student) => (
          <li key={student._id} style={{ marginBottom: "10px" }}>
            <strong>{student.rollNo}</strong> - {student.name} (Age: {student.age}, Branch:{" "}
            {student.branch}){" "}
            <button onClick={() => handleDelete(student._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
