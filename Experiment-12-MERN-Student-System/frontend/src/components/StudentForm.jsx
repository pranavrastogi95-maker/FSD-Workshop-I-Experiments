import { useState } from "react";

const INITIAL_FORM = { rollNo: "", name: "", age: "", branch: "" };

function StudentForm({ onCreate, busy }) {
  const [formState, setFormState] = useState(INITIAL_FORM);

  function handleChange(field) {
    return (event) => {
      setFormState((prev) => ({ ...prev, [field]: event.target.value }));
    };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const ok = await onCreate({
      rollNo: formState.rollNo.trim(),
      name: formState.name.trim(),
      age: Number(formState.age),
      branch: formState.branch.trim()
    });
    if (ok) {
      setFormState(INITIAL_FORM);
    }
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Roll No (e.g. ELCE201)"
        value={formState.rollNo}
        onChange={handleChange("rollNo")}
        required
      />
      <input
        type="text"
        placeholder="Full Name"
        value={formState.name}
        onChange={handleChange("name")}
        required
      />
      <input
        type="number"
        placeholder="Age"
        min="1"
        value={formState.age}
        onChange={handleChange("age")}
        required
      />
      <input
        type="text"
        placeholder="Branch (e.g. ELCE)"
        value={formState.branch}
        onChange={handleChange("branch")}
        required
      />
      <button type="submit" disabled={busy}>
        {busy ? "Saving..." : "Add Student"}
      </button>
    </form>
  );
}

export default StudentForm;
