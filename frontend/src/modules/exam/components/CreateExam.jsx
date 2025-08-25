import React, { useEffect, useMemo, useState } from "react";
import AssignExam from "./AssignExam";
import { Link } from "react-router-dom";

function CreateExam() {
  const [loadingSections, setLoadingSections] = useState(true);
  const [sectionsError, setSectionsError] = useState("");
  const [sections, setSections] = useState([]);

  const [examName, setExamName] = useState("");
  const [description, setDescription] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [selectedSectionIds, setSelectedSectionIds] = useState([]);
  const [questionsCountBySection, setQuestionsCountBySection] = useState({});

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [createdExamId, setCreatedExamId] = useState(null);

  // Fetch sections list
  useEffect(() => {
    let active = true;
    async function load() {
      setLoadingSections(true);
      setSectionsError("");
      try {
        const resp = await fetch("http://localhost:8080/sections", {
          method: "GET",
          headers: { Accept: "application/json" },
        });
        if (!resp.ok)
          throw new Error(`Failed to fetch sections: ${resp.status}`);
        const data = await resp.json();
        if (active) setSections(Array.isArray(data) ? data : []);
      } catch (e) {
        if (active) setSectionsError(e.message || "Failed to load sections");
      } finally {
        if (active) setLoadingSections(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  // Compute totalTime (in minutes) from start and end
  const totalTime = useMemo(() => {
    if (!startTime || !endTime) return null;
    const start = new Date(startTime);
    const end = new Date(endTime);
    const diffMs = end - start;
    if (Number.isNaN(diffMs) || diffMs <= 0) return null;
    return Math.round(diffMs / (1000 * 60));
  }, [startTime, endTime]);

  function handleSectionsChange(e) {
    const opts = Array.from(e.target.selectedOptions);
    const ids = opts.map((o) => Number(o.value));
    setSelectedSectionIds(ids);
    setQuestionsCountBySection((prev) => {
      const next = {};
      for (const id of ids) next[id] = prev[id] ?? 1;
      return next;
    });
  }

  function handleQuestionsCountChange(sectionId, value) {
    const num = Number(value);
    setQuestionsCountBySection((prev) => ({
      ...prev,
      [sectionId]: Number.isFinite(num) && num > 0 ? Math.floor(num) : "",
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitError("");
    setCreatedExamId(null);

    if (!examName.trim()) {
      setSubmitError("Exam name is required.");
      return;
    }
    if (!startTime || !endTime || !totalTime) {
      setSubmitError(
        "Please provide valid start and end times (end after start)."
      );
      return;
    }
    if (!selectedSectionIds.length) {
      setSubmitError("Select at least one section.");
      return;
    }
    for (const id of selectedSectionIds) {
      const qc = questionsCountBySection[id];
      if (!Number.isFinite(qc) || qc <= 0) {
        setSubmitError(
          "Provide a valid questions count for each selected section."
        );
        return;
      }
    }

    const payload = {
      examName: examName.trim(),
      description: description.trim(),
      totalTime,
      startTime,
      endTime,
      sections: selectedSectionIds.map((id) => ({
        sectionId: id,
        questionsCount: Number(questionsCountBySection[id]),
      })),
    };

    try {
      setSubmitting(true);
      const resp = await fetch("http://localhost:8080/exam/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (!resp.ok) {
        const text = await resp.text();
        throw new Error(
          `Create failed (${resp.status}): ${text || "Unknown error"}`
        );
      }

      let examId = null;
      const contentType = resp.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        const data = await resp.json();
        examId = typeof data === "number" ? data : data?.examId ?? null;
      } else {
        const text = await resp.text();
        const parsed = Number(text.trim());
        examId = Number.isFinite(parsed) ? parsed : null;
      }
      if (!examId && examId !== 0)
        throw new Error("Server did not return a valid examId.");
      setCreatedExamId(examId);
    } catch (e) {
      setSubmitError(e.message || "Failed to create exam");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-6 font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Create form card */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold text-cyan-700 mb-6">Create Exam</h2>

          {loadingSections && (
            <div className="text-gray-600">Loading sections...</div>
          )}
          {sectionsError && <div className="text-red-600">{sectionsError}</div>}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Exam Name */}
            <div>
              <label className="block font-medium text-gray-700">
                Exam Name
                <input
                  type="text"
                  value={examName}
                  onChange={(e) => setExamName(e.target.value)}
                  placeholder="Basic Aptitude Exam"
                  className="mt-1 block w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-cyan-400"
                />
              </label>
            </div>

            {/* Description */}
            <div>
              <label className="block font-medium text-gray-700">
                Description
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="An exam to test Aptitude skills."
                  rows={3}
                  className="mt-1 block w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-cyan-400"
                />
              </label>
            </div>

            {/* Timings */}
            <div className="flex flex-wrap gap-4">
              <label className="flex-1 min-w-[240px] font-medium text-gray-700">
                Start Time
                <input
                  type="datetime-local"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-cyan-400"
                />
              </label>

              <label className="flex-1 min-w-[240px] font-medium text-gray-700">
                End Time
                <input
                  type="datetime-local"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-cyan-400"
                />
              </label>

              <div className="flex-1 min-w-[160px]">
                <div className="font-medium text-gray-700">
                  Total Time (mins)
                </div>
                <div className="mt-1 px-3 py-2 border rounded-md bg-gray-50">
                  {totalTime ?? "—"}
                </div>
              </div>
            </div>

            {/* Sections Multi-select */}
            <div>
              <label className="block font-medium text-gray-700">
                Sections (hold Ctrl/Cmd or Shift to multi-select)
                <select
                  multiple
                  value={selectedSectionIds.map(String)}
                  onChange={handleSectionsChange}
                  size={Math.min(8, Math.max(4, sections.length))}
                  className="mt-1 block w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-cyan-400"
                >
                  {sections.map((s) => (
                    <option key={s.sectionId} value={String(s.sectionId)}>
                      {s.sectionName} — {s.description}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {/* Questions per Section */}
            {selectedSectionIds.length > 0 && (
              <div className="border rounded-lg p-4 bg-gray-50">
                <h3 className="font-semibold text-cyan-700 mb-2">
                  Questions per Selected Section
                </h3>
                {selectedSectionIds.map((id) => {
                  const sec = sections.find((s) => s.sectionId === id);
                  return (
                    <div
                      key={id}
                      className="flex items-center gap-4 py-2 border-b border-dashed last:border-0"
                    >
                      <div className="min-w-[220px] font-medium text-gray-800">
                        {sec ? `${sec.sectionName}` : `Section ${id}`}
                      </div>
                      <label className="font-medium text-gray-700 flex items-center gap-2">
                        Questions Count
                        <input
                          type="number"
                          min={1}
                          step={1}
                          value={questionsCountBySection[id] ?? ""}
                          onChange={(e) =>
                            handleQuestionsCountChange(id, e.target.value)
                          }
                          className="px-3 py-1 border rounded-md w-28 focus:ring-2 focus:ring-cyan-400"
                        />
                      </label>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Error */}
            {submitError && <div className="text-red-600">{submitError}</div>}

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting}
              className="bg-cyan-600 hover:bg-cyan-700 text-white font-medium px-5 py-2 rounded-md disabled:opacity-60 transition-colors"
            >
              {submitting ? "Creating…" : "Create Exam"}
            </button>
          </form>
        </div>

        {/* Right: Assign panel (visible after creation) */}
        <div
          className={`${createdExamId != null ? "block" : "hidden"} lg:block`}
        >
          <div className="bg-white rounded-lg shadow p-6 lg:sticky lg:top-6">
            <h3 className="text-lg font-semibold text-cyan-700 mb-4">
              Assign Candidates
            </h3>
            {createdExamId == null ? (
              <p className="text-gray-600">
                Create an exam to begin assigning candidates.
              </p>
            ) : (
              <AssignExam examId={createdExamId} />
            )}
          </div>
        </div>
        <div>
          {" "}
          <Link
            to="/exam/assign"
            className="inline-flex items-center gap-2 rounded-md bg-cyan-600 px-4 py-2 text-white font-semibold shadow-sm hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2"
          >
            {" "}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
              aria-hidden="true"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4.5v15m7.5-7.5h-15"
              />{" "}
            </svg>{" "}
            Assign{" "}
          </Link>{" "}
        </div>
      </div>
    </div>
  );
}

export default CreateExam;
