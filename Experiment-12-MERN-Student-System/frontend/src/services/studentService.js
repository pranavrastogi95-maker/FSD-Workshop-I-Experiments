const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000").replace(/\/$/, "");

async function requestJson(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(body.error || `Request failed (${response.status})`);
  }
  return body;
}

export function fetchStudents() {
  return requestJson("/api/students");
}

export function createStudent(student) {
  return requestJson("/api/students", {
    method: "POST",
    body: JSON.stringify(student)
  });
}

export function updateStudentById(id, updates) {
  return requestJson(`/api/students/${id}`, {
    method: "PUT",
    body: JSON.stringify(updates)
  });
}

export function removeStudentById(id) {
  return requestJson(`/api/students/${id}`, {
    method: "DELETE"
  });
}
