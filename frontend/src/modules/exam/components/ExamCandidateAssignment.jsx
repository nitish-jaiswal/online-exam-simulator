import { useEffect, useState } from "react";

export default function ExamCandidateAssignment({ examId }) {
  const [candidates, setCandidates] = useState([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [selected, setSelected] = useState(null);
  const baseUrl = import.meta.env.VITE_BASE_URL;

  useEffect(() => {
    fetch(`/${baseUrl}api/v1/candidates`)
      .then((res) => res.json())
      .then((data) => setCandidates(data));
  }, []);

  useEffect(() => {
    setFiltered(
      candidates.filter(
        (c) =>
          c.name?.toLowerCase().includes(search.toLowerCase()) ||
          c.email?.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, candidates]);

  const assignCandidate = async () => {
    if (!selected) return;
    await fetch(`${baseUrl}/api/v1/exam/candidate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ candidate_id: selected.candidateId, exam_id: examId }),
    });
    alert("Candidate Assigned!");
    setSelected(null);
    setSearch("");
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow-md rounded-2xl mt-6">
      <h2 className="text-xl font-semibold text-blue-600 mb-4">
        Assign Candidate to Exam
      </h2>

      <input
        type="text"
        placeholder="Search by name or email"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-2 border rounded-lg mb-3"
      />

      {search && (
        <ul className="border rounded-lg divide-y max-h-40 overflow-y-auto">
          {filtered.map((c) => (
            <li
              key={c.candidateId}
              className={`p-2 cursor-pointer ${
                selected?.candidateId === c.candidateId
                  ? "bg-blue-100"
                  : "hover:bg-blue-50"
              }`}
              onClick={() => setSelected(c)}
            >
              {c.name} ({c.email})
            </li>
          ))}
        </ul>
      )}

      <button
        onClick={assignCandidate}
        disabled={!selected}
        className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Assign Candidate
      </button>
    </div>
  );
}
