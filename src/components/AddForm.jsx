import "./addForm.css";
import { useState } from "react";
export default function AddForm({ data, setData }) {
  const [name, setName] = useState("");
  const [gender, setGender] = useState("Male");

  function saveData(e) {
    e.preventDefault();
    const person = {
      id: Math.floor(Math.random() * 1000),
      name: name,
      gender: gender,
    };
    setData([...data, person]);
    setName("");
    setGender("Male");
  }
  return (
    <section className="container">
      <form onSubmit={saveData}>
        <label>ชื่อประชากร</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <select value={gender} onChange={(e) => setGender(e.target.value)}>
          <option>Male</option>
          <option>Female</option>
        </select>
        <button
          type="submit"
          className="btn-save"
          disabled={name.trim() === "" ? true : false}
        >
          Add
        </button>
      </form>
    </section>
  );
}
