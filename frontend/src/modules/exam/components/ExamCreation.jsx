import { useEffect, useState } from "react";

export default function ExamCreation({ onExamCreated }) {
  const [sections, setSections] = useState([]);
  const [form, setForm] = useState({
    exam_name: "",
    description: "",
    start_time: "",
    end_time: "",
    section_id: "",
    questions_count: "",
  });
  const baseUrl = import.meta.env.VITE_BASE_URL;

  useEffect(() => {
    fetch(`${baseUrl}/sections`)
      .then((res) => res.json())
      .then((data) => setSections(data))
      .catch(() => setSections([]));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/v1/exam", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      const data = await res.json();
      onExamCreated(data);
      setForm({
        exam_name: "",
        description: "",
        start_time: "",
        end_time: "",
        section_id: "",
        questions_count: "",
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-2xl">
      <h2 className="text-xl font-semibold text-blue-600 mb-4">
        Create New Exam
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="exam_name"
          value={form.exam_name}
          onChange={handleChange}
          placeholder="Exam Title"
          className="w-full p-2 border rounded-lg"
          required
        />

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full p-2 border rounded-lg"
        />

        <div className="grid grid-cols-2 gap-4">
          <input
            type="datetime-local"
            name="start_time"
            value={form.start_time}
            onChange={handleChange}
            className="p-2 border rounded-lg"
            required
          />
          <input
            type="datetime-local"
            name="end_time"
            value={form.end_time}
            onChange={handleChange}
            className="p-2 border rounded-lg"
            required
          />
        </div>

        <select
          name="section_id"
          value={form.section_id}
          onChange={handleChange}
          className="w-full p-2 border rounded-lg"
          required
        >
          <option value="">Select Section</option>
          {sections.map((s) => (
            <option key={s.sectionId} value={s.sectionId}>
              {s.sectionName}
            </option>
          ))}
        </select>

        <input
          type="number"
          name="questions_count"
          value={form.questions_count}
          onChange={handleChange}
          placeholder="Questions per Section"
          className="w-full p-2 border rounded-lg"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Create Exam
        </button>
      </form>
    </div>
  );
}
