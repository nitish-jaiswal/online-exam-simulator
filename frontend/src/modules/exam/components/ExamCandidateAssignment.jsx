import { useEffect, useState } from "react";

export default function ExamCandidateAssignment({ examId, onAssigned, onClose }) {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [selected, setSelected] = useState(null);

  const baseUrl = import.meta.env.VITE_BASE_URL || "";
  useEffect(() => {
    const ac = new AbortController();
    let active = true;

    async function loadCandidates() {
      setLoading(true);
      setError(null);
      try {
        const url = `${baseUrl}/api/v1/candidates`;
        console.log("[ExamCandidateAssignment] fetching:", url);
        const res = await fetch(url, {
          signal: ac.signal,
          headers: { Accept: "application/json" },
        });

        if (!res.ok) {
          const txt = await res.text().catch(() => "");
          throw new Error(`Request failed ${res.status} ${res.statusText} ${txt}`);
        }

        const data = await res.json();
        if (!active) return;

        // support both flat array or { data: [...] }
        const list = Array.isArray(data) ? data : Array.isArray(data.data) ? data.data : [];
        setCandidates(list);
      } catch (err) {
        if (err.name === "AbortError") return;
        console.error("[ExamCandidateAssignment] error:", err);
        if (!active) return;
        setError(err.message || "Failed to fetch candidates");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadCandidates();
    return () => {
      active = false;
      ac.abort();
    };
  }, [baseUrl]);

  useEffect(() => {
    const q = search.trim().toLowerCase();
    if (!q) {
      setFiltered(candidates);
      return;
    }
    setFiltered(
      candidates.filter(
        (c) =>
          (c.name && c.name.toLowerCase().includes(q)) ||
          (c.email && c.email.toLowerCase().includes(q))
      )
    );
  }, [search, candidates]);

  const assignCandidate = async () => {
    if (!selected || !examId) return;
    try {
      const url = `${baseUrl.replace(/\/$/, "")}/api/v1/exam/candidate`;
      const body = {
        candidate_id: selected.candidateId ?? selected.id ?? selected.candidate_id,
        exam_id: examId,
      };
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        throw new Error(`Assign failed ${res.status} ${res.statusText} ${txt}`);
      }

      onAssigned?.();
      alert("Candidate assigned!");
      setSelected(null);
      setSearch("");
      onClose?.();
    } catch (err) {
      console.error("[ExamCandidateAssignment] assign error:", err);
      alert("Failed to assign candidate: " + (err.message || ""));
    }
  };

  return (
    <div className="p-4">
      <h3 className="text-lg font-medium mb-2">Assign Candidate</h3>

      {loading && <p className="text-sm text-gray-600">Loading candidates...</p>}
      {error && <p className="text-sm text-red-600">Error: {error}</p>}

      <input
        type="text"
        placeholder="Search by name or email"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-2 border rounded-lg mb-3"
      />

      <div className="border rounded-lg max-h-48 overflow-y-auto">
        {(!filtered || filtered.length === 0) && !loading ? (
          <p className="p-2 text-sm text-gray-500">No candidates found</p>
        ) : (
          <ul>
            {filtered.map((c) => {
              const id = c.candidateId ?? c.id ?? c.candidate_id;
              const label = `${c.name ?? "No name"} (${c.email ?? "no email"})`;
              return (
                <li
                  key={id}
                  className={`p-2 cursor-pointer flex justify-between items-center ${
                    selected?.candidateId === c.candidateId ||
                    selected?.id === c.id ||
                    selected?.candidate_id === c.candidate_id
                      ? "bg-blue-50"
                      : "hover:bg-gray-50"
                  }`}
                  onClick={() => setSelected(c)}
                >
                  <span>{label}</span>
                  {selected &&
                  (selected.candidateId === c.candidateId ||
                    selected.id === c.id ||
                    selected.candidate_id === c.candidate_id) ? (
                    <span className="text-sm text-blue-600">Selected</span>
                  ) : null}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="mt-3 flex gap-2">
        <button
          onClick={assignCandidate}
          disabled={!selected || !examId}
          className={`flex-1 py-2 rounded-lg ${
            !selected || !examId
              ? "bg-gray-300 text-gray-700 cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          Assign Candidate
        </button>

        <button
          onClick={() => onClose?.()}
          className="py-2 px-4 rounded-lg border"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

