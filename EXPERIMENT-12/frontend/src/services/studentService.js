const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL ||
    "http://localhost:5000").replace(/\/$/, "");

async function request(path, options = {}) {
  const response = await fetch(
    `${API_BASE_URL}${path}`,
    {
      headers: {
        "Content-Type": "application/json",
        ...options.headers
      },
      ...options
    }
  );

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.message || "Request failed"
    );
  }

  return data;
}

// Get Students
export const getStudents = () =>
  request("/api/students");

// Add Student
export const addStudent = (student) =>
  request("/api/students", {
    method: "POST",
    body: JSON.stringify(student)
  });

// Delete Student
export const deleteStudent = (id) =>
  request(`/api/students/${id}`, {
    method: "DELETE"
  });