import { useCallback, useEffect, useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import {
  createStudent,
  fetchStudents,
  removeStudentById,
  updateStudentById
} from "./services/studentService";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const refreshList = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const records = await fetchStudents();
      setStudents(records);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshList();
  }, [refreshList]);

  async function runMutation(action, successText) {
    setError("");
    setNotice("");
    try {
      await action();
      setNotice(successText);
      await refreshList();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function handleCreate(payload) {
    setBusy(true);
    try {
      return await runMutation(() => createStudent(payload), "Student added");
    } finally {
      setBusy(false);
    }
  }

  function handleUpdate(id, updates) {
    return runMutation(() => updateStudentById(id, updates), "Student updated");
  }

  function handleDelete(id) {
    return runMutation(() => removeStudentById(id), "Student deleted");
  }

  return (
    <main className="page-shell">
      <header className="page-header">
        <h1>Student Management System</h1>
        <p className="subtitle">MERN Stack &bull; FSD Workshop-I (ELCE)</p>
      </header>

      <StudentForm onCreate={handleCreate} busy={busy} />

      {notice && <p className="banner banner-ok">{notice}</p>}
      {error && <p className="banner banner-err">{error}</p>}

      <StudentList
        students={students}
        loading={loading}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
      />
    </main>
  );
}

export default App;
