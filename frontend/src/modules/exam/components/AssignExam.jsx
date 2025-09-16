import React, { useEffect, useMemo, useState } from "react";

function AssignExam({ examId: examIdProp }) {
  const [allCandidates, setAllCandidates] = useState([]); // cached in-memory
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [examIdInput, setExamIdInput] = useState(examIdProp ?? "");
  const [query, setQuery] = useState("");
  const [selectedCandidateId, setSelectedCandidateId] = useState(null);

  const [assigning, setAssigning] = useState(false);
  const [assignError, setAssignError] = useState("");
  const [assignSuccess, setAssignSuccess] = useState("");

  // Fetch candidates once and keep them in memory (not displayed by default)
  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setLoadError("");
      //
      try {
        const resp = await fetch("http://localhost:8080/api/v1/candidates", {
          method: "GET",
          headers: { Accept: "application/json" },
        });
        if (!resp.ok)
          throw new Error(`Failed to fetch candidates: ${resp.status}`);
        const data = await resp.json();
        const list = Array.isArray(data?.candidates) ? data.candidates : [];
        if (active) {
          setAllCandidates(list);
        }
      } catch (e) {
        if (active) setLoadError(e.message || "Failed to load candidates");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  // Filter candidates by name or email on every keystroke (not auto-showing the full list)
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allCandidates.filter((c) => {
      const name = `${c.firstName || ""} ${c.lastName || ""}`
        .trim()
        .toLowerCase();
      const email = (c.email || "").toLowerCase();
      // Optional: filter out inactive/blocked
      const isEligible = (c.status || "").toLowerCase() === "active";
      return isEligible && (name.includes(q) || email.includes(q));
    });
  }, [query, allCandidates]);

  async function handleAssign(e) {
    e.preventDefault();
    setAssignError("");
    setAssignSuccess("");

    const chosenExamId = Number(examIdProp ?? examIdInput);
    if (!Number.isFinite(chosenExamId) || chosenExamId <= 0) {
      setAssignError("Please provide a valid examId.");
      return;
    }
    if (!selectedCandidateId) {
      setAssignError("Please select a candidate.");
      return;
    }

    try {
      setAssigning(true);
      const resp = await fetch("http://localhost:8081/api/v1/exams/assign", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          candidateId: selectedCandidateId,
          examId: chosenExamId,
        }),
      });
      if (!resp.ok) {
        const text = await resp.text();
        throw new Error(
          `Assign failed (${resp.status}): ${text || "Unknown error"}`
        );
      }
      setAssignSuccess(`Assigned exam to candidate successfully.`);
      // Optionally clear selection
      // setSelectedCandidateId(null);
    } catch (e) {
      setAssignError(e.message || "Failed to assign exam");
    } finally {
      setAssigning(false);
    }
  }

  return (
    <div className="font-sans leading-relaxed max-w-3xl mx-auto">
      <h2 className="text-xl font-bold text-cyan-700">
        Assign Exam to Candidate
      </h2>

      {loading && (
        <div className="text-gray-600 mt-2">Loading candidates...</div>
      )}
      {loadError && <div className="text-red-600 mt-2">{loadError}</div>}

      <form onSubmit={handleAssign} className="mt-3 space-y-5">
        {/* Exam ID */}
        <div>
          <label className="block font-medium text-gray-700">
            Exam ID
            <input
              type="number"
              value={examIdProp ?? examIdInput}
              onChange={(e) => setExamIdInput(e.target.value)}
              disabled={
                typeof examIdProp !== "undefined" && examIdProp !== null
              }
              className="mt-1 block w-60 px-3 py-2 border rounded-md focus:ring-2 focus:ring-cyan-400 disabled:bg-gray-100"
            />
          </label>
          {typeof examIdProp !== "undefined" && examIdProp !== null && (
            <div className="text-xs text-gray-600 mt-1">
              Provided by the previous Create Exam step.
            </div>
          )}
        </div>

        {/* Search */}
        <div>
          <label className="block font-medium text-gray-700">
            Search candidate by name or email
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setAssignSuccess("");
                setAssignError("");
              }}
              placeholder="e.g. Alice or alice@example.com"
              className="mt-1 block w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-cyan-400"
            />
          </label>
          <div className="text-xs text-gray-600 mt-1">
            Only matching candidates are shown; full list is not displayed.
          </div>
        </div>

        {/* Results list */}
        {query.trim() && (
          <div className="border rounded-lg p-4 bg-gray-50">
            <div className="mb-2 font-semibold">
              Matching Candidates ({filtered.length})
            </div>
            {filtered.length === 0 ? (
              <div className="text-gray-700">
                No matching active candidates.
              </div>
            ) : (
              <ul className="list-none p-0 m-0">
                {filtered.map((c) => (
                  <li
                    key={c.candidateId}
                    className="flex items-center justify-between py-2 gap-3 border-b border-dashed last:border-0"
                  >
                    <div>
                      <div className="font-semibold">
                        {c.firstName} {c.lastName}{" "}
                        {c.status ? `(${c.status})` : ""}
                      </div>
                      <div className="text-sm text-gray-600">{c.email}</div>
                      <div className="text-xs text-gray-500">
                        Phone: {c.phoneNumber || "—"}
                      </div>
                    </div>
                    <div>
                      <label className="cursor-pointer inline-flex items-center">
                        <input
                          type="radio"
                          name="selectedCandidate"
                          value={c.candidateId}
                          checked={selectedCandidateId === c.candidateId}
                          onChange={() => setSelectedCandidateId(c.candidateId)}
                          className="mr-2"
                        />
                        <span className="text-gray-800">Select</span>
                      </label>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Status messages */}
        {assignError && <div className="text-red-600 -mt-2">{assignError}</div>}
        {assignSuccess && (
          <div className="text-green-600 -mt-2">{assignSuccess}</div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={assigning || loading}
          className="bg-cyan-600 hover:bg-cyan-700 text-white font-medium px-5 py-2 rounded-md disabled:opacity-60 transition-colors"
        >
          {assigning ? "Assigning…" : "Assign Exam"}
        </button>
      </form>
    </div>
  );
}

export default AssignExam;
