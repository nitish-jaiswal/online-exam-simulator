import { useEffect, useState } from "react";
import axios from "axios";

export default function SectionForm({ onNext }) {
  const [sections, setSections] = useState([]);
  const [newSection, setNewSection] = useState("");
  const [selected, setSelected] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:8080/sections")
      .then((res) => setSections(res.data));
  }, []);

  const handleCreate = async () => {
    const res = await axios.post("http://localhost:8080/sections", {
      sectionName: newSection,
      description: "",
    });
    onNext(res.data.sectionId);
  };

  const handleNext = () => {
    if (selected) onNext(selected);
  };

  return (
    <div className="space-y-6 bg-white p-6 rounded-lg shadow-md">
      {/* Section select */}
      <select
        className="border border-cyan-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-cyan-400 focus:outline-none"
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
      >
        <option value="">Select Section</option>
        {sections.map((s) => (
          <option key={s.sectionId} value={s.sectionId}>
            {s.sectionName}
          </option>
        ))}
      </select>

      {/* Create new section */}
      <div className="flex gap-2">
        <input
          className="border border-cyan-300 p-3 flex-1 rounded-lg focus:ring-2 focus:ring-cyan-400 focus:outline-none"
          placeholder="New Section Name"
          value={newSection}
          onChange={(e) => setNewSection(e.target.value)}
        />
        <button
          onClick={handleCreate}
          className="bg-cyan-500 text-white px-5 py-2 rounded-lg shadow hover:bg-cyan-600 transition"
        >
          Create
        </button>
      </div>

      {/* Next button */}
      <button
        onClick={handleNext}
        className="w-full bg-cyan-600 text-white py-3 rounded-lg shadow hover:bg-cyan-700 transition"
      >
        Next →
      </button>
    </div>
  );
}
