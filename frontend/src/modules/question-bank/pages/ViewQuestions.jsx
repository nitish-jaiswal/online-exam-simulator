import { useEffect, useState } from "react";
import axios from "axios";
import QuestionCard from "../components/QuestionCard";
import ControlsBar from "../components/ControlsBar";

export default function ViewQuestions() {
  const [questions, setQuestions] = useState([]);
  const [sections, setSections] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("asc");
  const [selectedSections, setSelectedSections] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const fetchData = async () => {
    try {
      const sectionsRes = await axios.get("http://localhost:8080/sections");
      const sectionsData = sectionsRes.data;
      setSections(sectionsData);

      const all = [];
      for (let s of sectionsData) {
        const qsRes = await axios.get(
          `http://localhost:8080/questions/section/${s.sectionId}`
        );
        const qs = qsRes.data;
        for (let q of qs) {
          const choicesRes = await axios.get(
            `http://localhost:8080/choices/question/${q.questionId}`
          );
          const choices = choicesRes.data;
          all.push({ ...q, section: s.sectionName, choices });
        }
      }
      setQuestions(all);
    } catch (err) {
      console.error("Error fetching questions:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this question?")) return;
    await axios.delete(`http://localhost:8080/questions/${id}`);
    setQuestions(questions.filter((q) => q.questionId !== id));
  };

  const handleEdit = async (q) => {
    const newText = prompt("Edit question text:", q.questionText);
    if (!newText) return;
    const updated = {
      questionText: newText,
      marks: q.marks,
      questionType: q.questionType,
    };
    await axios.put(`http://localhost:8080/questions/${q.questionId}`, updated);
    fetchData();
  };

  // Filtering + Sorting
  const filtered = questions
    .filter((q) =>
      q.questionText.toLowerCase().includes(search.toLowerCase())
    )
    .filter((q) =>
      selectedSections.length === 0 ? true : selectedSections.includes(q.section)
    )
    .sort((a, b) =>
      sortBy === "asc"
        ? a.questionText.localeCompare(b.questionText)
        : b.questionText.localeCompare(a.questionText)
    );

  const totalPages = Math.ceil(filtered.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginated = filtered.slice(startIndex, startIndex + pageSize);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Question Bank</h1>

      <ControlsBar
        search={search}
        setSearch={setSearch}
        sortBy={sortBy}
        setSortBy={setSortBy}
        sections={sections}
        selectedSections={selectedSections}
        setSelectedSections={setSelectedSections}
      />

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {paginated.map((q) => (
          <QuestionCard
            key={q.questionId}
            question={q}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>

      <div className="flex justify-center mt-6 gap-2">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>

        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-3 py-1 border rounded ${
              currentPage === i + 1 ? "bg-blue-500 text-white" : ""
            }`}
          >
            {i + 1}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
