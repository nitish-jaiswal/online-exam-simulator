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
  const pageSize = 12;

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
    setQuestions((prev) => prev.filter((q) => q.questionId !== id));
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

  const filtered = questions
    .filter((q) => q.questionText.toLowerCase().includes(search.toLowerCase()))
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
    <div className="p-8 bg-cyan-50 overflow-x-hidden">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-6 text-cyan-700">📚 Question Bank</h1>

      {/* Controls */}
      <ControlsBar
        search={search}
        setSearch={setSearch}
        sortBy={sortBy}
        setSortBy={setSortBy}
        sections={sections}
        selectedSections={selectedSections}
        setSelectedSections={setSelectedSections}
      />

      {/* Questions grid: max 4 cols, natural row height */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {paginated.map((q) => (
          <QuestionCard
            key={q.questionId}
            question={q}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>

      
      {/* Pagination */}
      <div className="flex justify-center mt-8 gap-2 flex-wrap">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
          className="px-4 py-2 border border-cyan-300 rounded-lg shadow-sm bg-white text-cyan-700 hover:bg-cyan-100 disabled:opacity-50 transition"
        >
          ⬅ Prev
        </button>

        {(() => {
          const pages = [];
          const maxPagesToShow = 5;
        
          if (totalPages <= maxPagesToShow) {
            // show all pages if small
            for (let i = 1; i <= totalPages; i++) {
              pages.push(i);
            }
          } else {
            // Always show first page
            pages.push(1);
          
            // Left dots
            if (currentPage > 3) {
              pages.push("...");
            }
          
            // Pages around current
            const start = Math.max(2, currentPage - 1);
            const end = Math.min(totalPages - 1, currentPage + 1);
            for (let i = start; i <= end; i++) {
              pages.push(i);
            }
          
            // Right dots
            if (currentPage < totalPages - 2) {
              pages.push("...");
            }
          
            // Always show last page
            pages.push(totalPages);
          }
        
          return pages.map((p, i) =>
            p === "..." ? (
              <span key={i} className="px-3 py-2 text-gray-500 select-none">
                ...
              </span>
            ) : (
              <button
                key={p}
                onClick={() => setCurrentPage(p)}
                className={`px-4 py-2 border rounded-lg shadow-sm transition ${
                  currentPage === p
                    ? "bg-cyan-600 text-white border-cyan-600"
                    : "bg-white border-cyan-300 text-cyan-700 hover:bg-cyan-100"
                }`}
              >
                {p}
              </button>
            )
          );
        })()}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
          className="px-4 py-2 border border-cyan-300 rounded-lg shadow-sm bg-white text-cyan-700 hover:bg-cyan-100 disabled:opacity-50 transition"
        >
          Next ➝
        </button>
      </div>

    </div>
  );
}
