import { useEffect, useState } from "react";
import Select from "react-select";
import ExamCandidateAssignment from "./ExamCandidateAssignment";

export default function ExamCreation({ onExamCreated }) {
  const [sections, setSections] = useState([]);
  const [loadingSections, setLoadingSections] = useState(false);
  const [sectionsError, setSectionsError] = useState(null);

  const [form, setForm] = useState({
    exam_name: "",
    description: "",
    start_time: "",
    end_time: "",
    section_ids: [],
    questions_count: "",
  });

  const [createdExam, setCreatedExam] = useState(null); // store created exam to get examId
  const [assignOpen, setAssignOpen] = useState(false);

  const baseUrl = import.meta.env.VITE_BASE_URL || "";

  useEffect(() => {
    const ac = new AbortController();
    let active = true;

    async function loadSections() {
      setLoadingSections(true);
      setSectionsError(null);
      setSections([]);
      const url = `${baseUrl.replace(/\/$/, "")}/sections`;
      try {
        const res = await fetch(url, {
          signal: ac.signal,
          headers: { Accept: "application/json" },
        });

        if (!res.ok) {
          const text = await res.text().catch(() => "");
          throw new Error(`Request failed ${res.status} ${res.statusText} ${text}`);
        }

        const data = await res.json();
        if (!active) return;
        const list = Array.isArray(data) ? data : Array.isArray(data.data) ? data.data : [];
        setSections(list);
      } catch (err) {
        if (err.name === "AbortError") return;
        console.error("[ExamCreation] error fetching sections:", err);
        if (!active) return;
        setSectionsError(err.message || "Failed to fetch sections");
      } finally {
        if (active) setLoadingSections(false);
      }
    }

    loadSections();
    return () => {
      active = false;
      ac.abort();
    };
  }, [baseUrl]);

  const sectionOptions = sections.map((s) => ({
    value: s.sectionId ?? s.id,
    label: s.sectionName ?? s.name,
  }));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      exam_name: form.exam_name,
      description: form.description,
      start_time: form.start_time,
      end_time: form.end_time,
      section_ids: form.section_ids,
      questions_count: Number(form.questions_count),
    };

    try {
      const res = await fetch(`${baseUrl.replace(/\/$/, "")}/api/v1/exam`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        throw new Error(`Create exam failed ${res.status} ${res.statusText} ${txt}`);
      }

      const data = await res.json();
      const examId = data?.examId ?? data?.id ?? data?.exam_id ?? null;
      setCreatedExam(data || { examId });
      onExamCreated?.(data);
      setForm({
        exam_name: "",
        description: "",
        start_time: "",
        end_time: "",
        section_ids: [],
        questions_count: "",
      });
    } catch (err) {
      console.error(err);
      alert("Failed to create exam: " + (err.message || ""));
    }
  };

  const getExamId = () => {
    if (!createdExam) return null;
    return createdExam?.examId ?? createdExam?.id ?? createdExam?.exam_id ?? null;
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-2xl">
      <h2 className="text-xl font-semibold text-blue-600 mb-4">Create New Exam</h2>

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
            name="start_time"
            value={form.start_time}
            onChange={handleChange}
            className="p-2 border rounded-lg"
            required
            onFocus={(e) => (e.target.type = "datetime-local")}
            onBlur={(e) => {
              if (!e.target.value) e.target.type = "text";
            }}
            type={form.start_time ? "datetime-local" : "text"}
            placeholder="Start Time"
          />
          <input
            name="end_time"
            value={form.end_time}
            onChange={handleChange}
            className="p-2 border rounded-lg"
            required
            onFocus={(e) => (e.target.type = "datetime-local")}
            onBlur={(e) => {
              if (!e.target.value) e.target.type = "text";
            }}
            type={form.end_time ? "datetime-local" : "text"}
            placeholder="End Time"
          />
        </div>

        <label className="block">
          <span className="block mb-2">Select Sections (multiple)</span>

          <Select
            isMulti
            options={sectionOptions}
            value={sectionOptions.filter((option) =>
              form.section_ids.includes(option.value)
            )}
            onChange={(selectedOptions) => {
              const ids = selectedOptions ? selectedOptions.map((o) => o.value) : [];
              setForm((p) => ({ ...p, section_ids: ids }));
            }}
            className="w-full"
            classNamePrefix="select"
            placeholder={loadingSections ? "Loading sections..." : "Select sections..."}
            isLoading={loadingSections}
            isDisabled={loadingSections || !!sectionsError || sectionOptions.length === 0}
            noOptionsMessage={() =>
              loadingSections ? "Loading..." : sectionsError ? "Failed to load" : "No sections"
            }
            required
          />

          {sectionsError && (
            <p className="text-sm text-red-600 mt-2">Could not load sections: {sectionsError}</p>
          )}
        </label>

        <input
          type="number"
          name="questions_count"
          value={form.questions_count}
          onChange={handleChange}
          placeholder="Questions per Section"
          className="w-full p-2 border rounded-lg"
          required
          min={1}
        />

        <div className="flex gap-3">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Create Exam
          </button>

          <button
            type="button"
            onClick={() => setAssignOpen(true)}
            className={`px-4 py-2 rounded-lg ${
              !getExamId()
                ? "bg-gray-200 text-gray-600 cursor-not-allowed"
                : "bg-green-600 text-white hover:bg-green-700"
            }`}
          >
            Assign Candidate
          </button>
        </div>
      </form>
      {assignOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setAssignOpen(false)}
          />
          <div className="relative bg-white rounded-lg shadow-lg max-w-xl w-full p-4 z-10">
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-lg font-semibold">Assign Candidate to Exam</h4>
              <button onClick={() => setAssignOpen(false)} className="text-xl leading-none">✕</button>
            </div>

            <ExamCandidateAssignment
              examId={getExamId()}
              onAssigned={() => {
                setAssignOpen(false);
              }}
              onClose={() => setAssignOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
