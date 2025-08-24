import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import QuestionsPage from "./QuestionPage";

function CandidateExams() {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeExamId, setActiveExamId] = useState(null);
  const response = localStorage.getItem("token");
  const decoded = jwtDecode(response);
  console.log("Candidate ID:", decoded.candidateId);
  const candidateId = decoded.candidateId;
  console.log(
    "Candidate ID from URL param: in CAndidateExams.jsx",
    candidateId
  );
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

  if (loading) return <div>Loading exams...</div>;
  if (error) return <div style={{ color: "red" }}>Error: {error}</div>;
  if (!exams.length) return <div>No exams found.</div>;

  return (
    <div style={{ fontFamily: "sans-serif", lineHeight: 1.5 }}>
      <h2>Assigned Exams</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {exams.map((exam, idx) => {
          const examKey = exam.candidateExamId ?? idx;
          return (
            <li
              key={examKey}
              style={{
                border: "1px solid #ddd",
                borderRadius: 8,
                padding: 16,
                marginBottom: 12,
              }}
            >
              {/* Added: link to questions page */}
              <Link
                to={`/exams/${exam.candidateExamId}/questions`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <h3 style={{ marginTop: 0 }}>
                  {exam.examName || "Untitled Exam"}
                </h3>
              </Link>

              {exam.description && <p>{exam.description}</p>}
              <div>
                <strong>Status:</strong> {exam.status || "N/A"}
              </div>
              <div>
                <strong>Assignment:</strong> {exam.assignmentStatus || "N/A"}
              </div>
              <div>
                <strong>Start:</strong>{" "}
                {exam.startTime
                  ? new Date(exam.startTime).toLocaleString()
                  : "N/A"}
              </div>
              <div>
                <strong>End:</strong>{" "}
                {exam.endTime ? new Date(exam.endTime).toLocaleString() : "N/A"}
              </div>
              {typeof exam.candidateExamId !== "undefined" && (
                <div>
                  <strong>Candidate Exam ID:</strong> {exam.candidateExamId}
                </div>
              )}
              {/* Sections list (do not display sectionId) */}
              {Array.isArray(exam.sections) && exam.sections.length > 0 && (
                <div style={{ marginTop: 12 }}>
                  <strong>Sections:</strong>
                  <ul>
                    {exam.sections.map((sec, sIdx) => (
                      <li key={sIdx}>
                        <div>
                          <span
                            style={{ display: "inline-block", minWidth: 110 }}
                          >
                            Name:
                          </span>
                          {sec.sectionName || "N/A"}
                        </div>
                        <div>
                          <span
                            style={{ display: "inline-block", minWidth: 110 }}
                          >
                            Questions:
                          </span>
                          {typeof sec.questionsCount === "number"
                            ? sec.questionsCount
                            : "N/A"}
                        </div>
                        {/* Note: sectionId intentionally not displayed */}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <button
                onClick={() =>
                  setActiveExamId((prev) =>
                    prev === exam.candidateExamId ? null : exam.candidateExamId
                  )
                }
              >
                Attempt test
              </button>
              {activeExamId === exam.candidateExamId && (
                <div style={{ marginTop: 12 }}>
                  <QuestionsPage candidateExamId={exam.candidateExamId} />
                </div>
              )}
              {/* Added: secondary CTA to open exam */}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default CandidateExams;
