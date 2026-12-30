import { useState } from "react";

function StudentList({ students, loading, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState({ age: "", branch: "" });

  function beginEdit(student) {
    setEditingId(student._id);
    setDraft({ age: String(student.age), branch: student.branch });
  }

  async function commitEdit(id) {
    const ok = await onUpdate(id, {
      age: Number(draft.age),
      branch: draft.branch.trim()
    });
    if (ok) {
      setEditingId(null);
    }
  }

  if (loading) {
    return <p className="empty-state">Loading student records...</p>;
  }

  if (students.length === 0) {
    return <p className="empty-state">No student records yet. Add one above.</p>;
  }

  return (
    <section className="list-section">
      <h2>Enrolled Students ({students.length})</h2>
      <ul className="student-list">
        {students.map((student) => {
          const isEditing = editingId === student._id;
          return (
            <li key={student._id} className="student-row">
              <div className="student-details">
                <span className="roll-badge">{student.rollNo}</span>
                <span className="student-name">{student.name}</span>
                {isEditing ? (
                  <span className="inline-fields">
                    <input
                      type="number"
                      min="1"
                      value={draft.age}
                      onChange={(e) => setDraft((d) => ({ ...d, age: e.target.value }))}
                    />
                    <input
                      type="text"
                      value={draft.branch}
                      onChange={(e) => setDraft((d) => ({ ...d, branch: e.target.value }))}
                    />
                  </span>
                ) : (
                  <span className="student-meta">
                    Age {student.age} &bull; {student.branch}
                  </span>
                )}
              </div>
              <div className="row-actions">
                {isEditing ? (
                  <>
                    <button type="button" className="btn-save" onClick={() => commitEdit(student._id)}>
                      Save
                    </button>
                    <button type="button" className="btn-cancel" onClick={() => setEditingId(null)}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <button type="button" className="btn-edit" onClick={() => beginEdit(student)}>
                    Edit
                  </button>
                )}
                <button type="button" className="btn-delete" onClick={() => onDelete(student._id)}>
                  Delete
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default StudentList;
