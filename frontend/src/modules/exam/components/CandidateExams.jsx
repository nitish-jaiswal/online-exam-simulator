import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import QuestionsPage from "./QuestionPage";

function CandidateExams() {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeExamId, setActiveExamId] = useState(null);

  const response = localStorage.getItem("token");
  const decoded = jwtDecode(response);
  const candidateId = decoded.candidateId;

  useEffect(() => {
    let isMounted = true;
    async function fetchExams() {
      setLoading(true);
      setError("");
      try {
        if (!candidateId) return;
        const resp = await fetch(`http://localhost:8080/${candidateId}/exam`);
        if (!resp.ok)
          throw new Error(`Request failed with status ${resp.status}`);
        const data = await resp.json();
        const examsArray = Array.isArray(data) ? data : [data];
        if (isMounted) setExams(examsArray);
      } catch (err) {
        if (isMounted) setError(err.message || "Failed to fetch exams");
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    fetchExams();
    return () => {
      isMounted = false;
    };
  }, [candidateId]);

  const canAttempt = (exam) => {
    const now = Date.now();
    const start = exam?.startTime ? new Date(exam.startTime).getTime() : null;
    const end = exam?.endTime ? new Date(exam.endTime).getTime() : null;
    if (start == null || end == null) return false;
    return now >= start && now <= end;
  };

  const getDurationMins = (exam) => {
    if (
      typeof exam?.totalTime === "number" &&
      Number.isFinite(exam.totalTime) &&
      exam.totalTime > 0
    ) {
      return exam.totalTime;
    }
    if (exam?.startTime && exam?.endTime) {
      const start = new Date(exam.startTime).getTime();
      const end = new Date(exam.endTime).getTime();
      if (Number.isFinite(start) && Number.isFinite(end) && end > start) {
        return Math.round((end - start) / (1000 * 60));
      }
    }
    return null;
  };

  if (loading) return <div className="text-gray-700 p-6">Loading exams...</div>;
  if (error) return <div className="text-red-600 p-6">Error: {error}</div>;

  const pendingExams = exams.filter(
    (exam) => (exam.status || "").toLowerCase() === "pending"
  );

  if (!pendingExams.length) {
    return <div className="text-gray-700 p-6">No pending exams found.</div>;
  }

  return (
    <div className="font-sans leading-relaxed w-full max-w-8xl mx-auto px-3 sm:px-6 py-4">
      <h2 className="text-3xl font-bold text-cyan-700 mb-4">Assigned Exams</h2>

      <ul className="bg-white rounded-lg shadow-sm divide-y divide-gray-100">
        {pendingExams.map((exam, idx) => {
          const examKey = exam.candidateExamId ?? idx;
          const withinWindow = canAttempt(exam);
          const duration = getDurationMins(exam);

          return (
            <li
              key={examKey}
              className="p-3 sm:p-4 bg-white border border-gray-200 rounded-lg shadow-[0_1px_6px_rgba(0,0,0,0.06)]"
            >
              <div className="grid grid-cols-1 xl:grid-cols-[1fr_auto] gap-3 items-center">
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-3">
                    <Link
                      to={`/exams/${exam.candidateExamId}/questions`}
                      className="no-underline"
                    >
                      <h3 className="text-xl font-semibold text-gray-900 hover:text-cyan-700 transition-colors truncate">
                        {exam.examName || "Untitled Exam"}
                      </h3>
                    </Link>
                  </div>

                  {/* Description */}
                  {exam.description && (
                    <p className="text-gray-700 text-sm mt-1 line-clamp-2">
                      {exam.description}
                    </p>
                  )}

                  {/* Compact meta: styled pills, slightly larger text */}
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                    {/* Status is implicitly Pending as we filter */}
                    {/* <span className="inline-flex items-center gap-1 bg-cyan-50 text-cyan-800 border border-cyan-200 px-2 py-1 rounded">
                      <span className="font-semibold">Status:</span>
                      <span className="font-medium">Pending</span>
                    </span> */}
                    <span className="inline-flex items-center gap-1 bg-cyan-50 text-cyan-800 border border-cyan-200 px-2 py-1 rounded">
                      <span className="font-semibold">Assignment:</span>
                      <span className="font-medium">
                        {exam.assignmentStatus || "Assigned"}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 bg-cyan-50 text-cyan-800 border border-cyan-200 px-2 py-1 rounded">
                      <span className="font-semibold">Start:</span>
                      <span className="font-medium">
                        {exam.startTime
                          ? new Date(exam.startTime).toLocaleString()
                          : "N/A"}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 bg-cyan-50 text-cyan-800 border border-cyan-200 px-2 py-1 rounded">
                      <span className="font-semibold">End:</span>
                      <span className="font-medium">
                        {exam.endTime
                          ? new Date(exam.endTime).toLocaleString()
                          : "N/A"}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 bg-cyan-50 text-cyan-800 border border-cyan-200 px-2 py-1 rounded">
                      <span className="font-semibold">Duration:</span>
                      <span className="font-medium">
                        {duration != null ? `${duration} mins` : "N/A"}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="flex xl:justify-end">
                            <button
            onClick={async () => {
              try {
                const resp = await fetch(`http://localhost:8080/${exam.candidateExamId}/exam`, {
                  method: "PUT",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    status: "Started",
                    startedAt: new Date().toISOString(),   // send timestamp
                  }),
                });
              
                if (!resp.ok) {
                  throw new Error(`Failed to update exam status: ${resp.status}`);
                }
              
                // Only set activeExamId if backend update succeeds
                setActiveExamId(exam.candidateExamId);
              } catch (err) {
                console.error("Error starting exam:", err);
                alert("Failed to start exam. Please try again.");
              }
            }}
            disabled={!withinWindow}
            className={`px-4 py-2 rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400
              ${
                withinWindow
                  ? "bg-cyan-600 hover:bg-cyan-700 text-white"
                  : "bg-cyan-600 text-white opacity-60 cursor-not-allowed blur-[0.5px]"
              }`}
            title={
              withinWindow
                ? "Start your exam"
                : "Enabled only during the scheduled time window"
            }
          >
            Attempt test
          </button>

                </div>
              </div>

              {/* Sections block added back */}
              {Array.isArray(exam.sections) && exam.sections.length > 0 && (
                <div className="mt-3">
                  <div className="text-lg font-semibold text-cyan-700 mb-2">
                    Sections
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {exam.sections.map((sec, sIdx) => (
                      <div
                        key={sIdx}
                        className="border border-gray-200 rounded-md p-3 bg-gray-50"
                      >
                        <div className="text-sm">
                          <span className="font-semibold text-gray-900">
                            Name:{" "}
                          </span>
                          <span className="text-gray-800">
                            {sec.sectionName || "N/A"}
                          </span>
                        </div>
                        <div className="text-sm mt-1">
                          <span className="font-semibold text-gray-900">
                            Questions:{" "}
                          </span>
                          <span className="text-gray-800">
                            {typeof sec.questionsCount === "number"
                              ? sec.questionsCount
                              : "N/A"}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeExamId === exam.candidateExamId && (
                <div className="mt-3">
                  <QuestionsPage
                    duration={duration}
                    candidateExamId={exam.candidateExamId}
                  />
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default CandidateExams;
