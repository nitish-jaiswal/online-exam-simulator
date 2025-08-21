import { useEffect, useState } from "react";
import axios from "axios";

export default function SectionSelector({ onNext }) {
  const [sections, setSections] = useState([]);
  const [newSection, setNewSection] = useState("");
  const [selected, setSelected] = useState("");

  useEffect(() => {
    axios.get("http://localhost:8080/sections").then(res => setSections(res.data));
  }, []);

  const handleCreate = async () => {
    const res = await axios.post("http://localhost:8080/sections", {
      sectionName: newSection,
      description: ""
    });
    onNext(res.data.sectionId);
  };

  const handleNext = () => {
    if (selected) onNext(selected);
  };

  return (
    <div className="space-y-4">
      <select
        className="border p-2 w-full"
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
      >
        <option value="">Select Section</option>
        {sections.map(s => (
          <option key={s.sectionId} value={s.sectionId}>
            {s.sectionName}
          </option>
        ))}
      </select>

      <div className="flex gap-2">
        <input
          className="border p-2 flex-1"
          placeholder="New Section Name"
          value={newSection}
          onChange={(e) => setNewSection(e.target.value)}
        />
        <button
          onClick={handleCreate}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Create
        </button>
      </div>

      <button
        onClick={handleNext}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Next
      </button>
    </div>
  );
}
