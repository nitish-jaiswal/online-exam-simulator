import React, { useEffect, useMemo, useState } from "react";
import AssignExam from "./AssignExam";

function CreateExam() {
  const [loadingSections, setLoadingSections] = useState(true);
  const [sectionsError, setSectionsError] = useState("");
  const [sections, setSections] = useState([]); // [{sectionId, sectionName, description}]

  const [examName, setExamName] = useState("");
  const [description, setDescription] = useState("");
  const [startTime, setStartTime] = useState(""); // "YYYY-MM-DDTHH:mm"
  const [endTime, setEndTime] = useState(""); // "YYYY-MM-DDTHH:mm"
  const [selectedSectionIds, setSelectedSectionIds] = useState([]); // number[]
  const [questionsCountBySection, setQuestionsCountBySection] = useState({}); // { [sectionId]: number }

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

  // Update selected sections from multi-select
  function handleSectionsChange(e) {
    const opts = Array.from(e.target.selectedOptions);
    const ids = opts.map((o) => Number(o.value));
    setSelectedSectionIds(ids);
    // prune questionsCount entries for unselected sections
    setQuestionsCountBySection((prev) => {
      const next = {};
      for (const id of ids) {
        next[id] = prev[id] ?? 1; // default to 1 if not set
      }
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

    // Basic validation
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
    // Ensure questionsCount provided for each section
    for (const id of selectedSectionIds) {
      const qc = questionsCountBySection[id];
      if (!Number.isFinite(qc) || qc <= 0) {
        setSubmitError(
          "Provide a valid questions count for each selected section."
        );
        return;
      }
    }

    // Build payload per spec (totalTime from start/end)
    const payload = {
      examName: examName.trim(),
      description: description.trim(),
      totalTime, // derived
      startTime, // already in ISO-local format from input type="datetime-local"
      endTime,
      sections: selectedSectionIds.map((id) => ({
        sectionId: id,
        questionsCount: Number(questionsCountBySection[id]),
      })),
    };

    try {
      setSubmitting(true);
      const resp = await fetch("http://localhost:8081/exam/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (!resp.ok) {
        // If server returns plain text (e.g., error), try to read it
        const text = await resp.text();
        throw new Error(
          `Create failed (${resp.status}): ${text || "Unknown error"}`
        );
      }

      // The API returns only the examId (plain number). Try json first, then text fallback.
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

      if (!examId && examId !== 0) {
        throw new Error("Server did not return a valid examId.");
      }

      setCreatedExamId(examId);
    } catch (e) {
      setSubmitError(e.message || "Failed to create exam");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      style={{
        fontFamily: "sans-serif",
        lineHeight: 1.5,
        maxWidth: 820,
        margin: "0 auto",
      }}
    >
      <h2>Create Exam</h2>

      {loadingSections && <div>Loading sections...</div>}
      {sectionsError && <div style={{ color: "red" }}>{sectionsError}</div>}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label>
            Exam Name
            <input
              type="text"
              value={examName}
              onChange={(e) => setExamName(e.target.value)}
              placeholder="Basic Aptitude Exam"
              style={{
                display: "block",
                width: "100%",
                padding: 8,
                marginTop: 4,
              }}
            />
          </label>
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>
            Description
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="An exam to test Aptitude skills."
              rows={3}
              style={{
                display: "block",
                width: "100%",
                padding: 8,
                marginTop: 4,
              }}
            />
          </label>
        </div>

        <div
          style={{
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
            marginBottom: 12,
          }}
        >
          <label style={{ flex: "1 1 240px" }}>
            Start Time
            <input
              type="datetime-local"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              style={{
                display: "block",
                width: "100%",
                padding: 8,
                marginTop: 4,
              }}
            />
          </label>

          <label style={{ flex: "1 1 240px" }}>
            End Time
            <input
              type="datetime-local"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              style={{
                display: "block",
                width: "100%",
                padding: 8,
                marginTop: 4,
              }}
            />
          </label>

          <div style={{ flex: "1 1 160px" }}>
            <div>Total Time (mins)</div>
            <div
              style={{
                border: "1px solid #ccc",
                borderRadius: 4,
                padding: 8,
                marginTop: 4,
                background: "#f8f8f8",
              }}
              title="Derived from start and end time"
            >
              {totalTime ?? "—"}
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>
            Sections (to select multiple use Ctrl/Cmd or Shift)
            <select
              multiple
              value={selectedSectionIds.map(String)}
              onChange={handleSectionsChange}
              size={Math.min(8, Math.max(4, sections.length))}
              style={{
                display: "block",
                width: "100%",
                padding: 8,
                marginTop: 4,
              }}
            >
              {sections.map((s) => (
                <option key={s.sectionId} value={String(s.sectionId)}>
                  {s.sectionName} — {s.description}
                </option>
              ))}
            </select>
          </label>
        </div>

        {selectedSectionIds.length > 0 && (
          <div
            style={{
              border: "1px solid #ddd",
              borderRadius: 8,
              padding: 12,
              marginBottom: 12,
              background: "#fafafa",
            }}
          >
            <h3 style={{ marginTop: 0 }}>Questions per Selected Section</h3>
            {selectedSectionIds.map((id) => {
              const sec = sections.find((s) => s.sectionId === id);
              return (
                <div
                  key={id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "8px 0",
                    borderBottom: "1px dashed #eee",
                  }}
                >
                  <div style={{ minWidth: 220 }}>
                    {sec ? `${sec.sectionName}` : `Section ${id}`}
                  </div>
                  <label>
                    Questions Count
                    <input
                      type="number"
                      min={1}
                      step={1}
                      value={questionsCountBySection[id] ?? ""}
                      onChange={(e) =>
                        handleQuestionsCountChange(id, e.target.value)
                      }
                      style={{ marginLeft: 8, width: 120, padding: 6 }}
                    />
                  </label>
                </div>
              );
            })}
          </div>
        )}

        {submitError && (
          <div style={{ color: "red", marginBottom: 12 }}>{submitError}</div>
        )}

        <button type="submit" disabled={submitting}>
          {submitting ? "Creating…" : "Create Exam"}
        </button>
      </form>

      {createdExamId != null && (
        <div
          style={{
            marginTop: 16,
            borderTop: "1px solid #eee",
            paddingTop: 12,
          }}
        >
          <div>
            <strong>Exam created with ID:</strong> {createdExamId}
          </div>
          <div style={{ marginTop: 24 }}>
            <AssignExam examId={createdExamId} />
          </div>
        </div>
      )}
    </div>
  );
}

export default CreateExam;
