// import React, {
//   useEffect,
//   useMemo,
//   useState,
//   useRef,
//   useCallback,
// } from "react";
// import { useNavigate } from "react-router-dom";

// function QuestionsPage({ duration = 60, candidateExamId }) {
//   const navigate = useNavigate();

//   const [questions, setQuestions] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // Source of truth for selections: Map<questionId, Set<choiceId>>
//   const selectedRef = useRef(new Map());

//   // Lightweight mirror for UI checked flags; not used for submission
//   const [uiVersion, setUiVersion] = useState(0);

//   // Timer
//   const [secondsLeft, setSecondsLeft] = useState(() =>
//     Math.max(0, Math.floor(duration * 60))
//   );
//   const timerRef = useRef(null);
//   const autoSubmitTriggeredRef = useRef(false);

//   // Submission state
//   const [submitting, setSubmitting] = useState(false);
//   const [submitted, setSubmitted] = useState(false);
//   const [submitError, setSubmitError] = useState("");
//   const [submitResult, setSubmitResult] = useState(null);
//   const [updateError, setUpdateError] = useState("");

//   // Fetch questions
//   useEffect(() => {
//     let isMounted = true;
//     async function fetchQuestions() {
//       setLoading(true);
//       setError("");
//       try {
//         const resp = await fetch(
//           `http://localhost:8080/${candidateExamId}/questions`,
//           {
//             method: "GET",
//             headers: { Accept: "application/json" },
//           }
//         );
//         if (!resp.ok)
//           throw new Error(`Request failed with status ${resp.status}`);
//         const data = await resp.json();
//         if (isMounted) {
//           const list = Array.isArray(data) ? data : [];
//           setQuestions(list);

//           // Initialize selectedRef keys for stability (empty sets)
//           const map = new Map();
//           for (const q of list) {
//             map.set(
//               q.questionId,
//               selectedRef.current.get(q.questionId) || new Set()
//             );
//           }
//           selectedRef.current = map;
//           setUiVersion((v) => v + 1);
//         }
//       } catch (e) {
//         if (isMounted) setError(e.message || "Failed to fetch questions");
//       } finally {
//         if (isMounted) setLoading(false);
//       }
//     }
//     fetchQuestions();
//     return () => {
//       isMounted = false;
//     };
//   }, [candidateExamId]);

//   // Grouping for display
//   const grouped = useMemo(() => {
//     const map = new Map();
//     for (const q of questions) {
//       const key = q.sectionName || "Uncategorized";
//       if (!map.has(key)) map.set(key, []);
//       map.get(key).push(q);
//     }
//     return map;
//   }, [questions]);

//   // Toggle choice for MCQ: enforce single selection per question
//   const toggleChoice = useCallback((questionId, choiceId) => {
//     const map = selectedRef.current;
//     const set = new Set([choiceId]);
//     map.set(questionId, set);
//     setUiVersion((v) => v + 1);
//   }, []);

//   // Helper: map selected choiceIds -> choice texts for a given question
//   function getSelectedChoiceTexts(question) {
//     const set = selectedRef.current.get(question.questionId);
//     if (!set || set.size === 0) return [];
//     const byId = new Map(
//       (question.choices || []).map((c) => [c.choiceId, c.choiceText])
//     );
//     const texts = [];
//     for (const id of set.values()) {
//       const text = byId.get(id);
//       if (typeof text === "string") texts.push(text);
//     }
//     return texts;
//   }

//   // Build payload from ref; include only questions with at least one selection (TEXTS)
//   const buildSubmissionPayload = useCallback(() => {
//     const answers = [];
//     for (const q of questions) {
//       const texts = getSelectedChoiceTexts(q);
//       if (texts.length > 0) {
//         answers.push({
//           questionId: q.questionId,
//           candidateAnswer: texts.join(", "),
//         });
//       }
//     }
//     return { answers };
//   }, [questions, uiVersion]);

//   // Timer and autosubmit
//   useEffect(() => {
//     if (submitted) return;
//     timerRef.current = setInterval(() => {
//       setSecondsLeft((prev) => {
//         if (prev <= 1) {
//           clearInterval(timerRef.current);
//           if (!autoSubmitTriggeredRef.current) {
//             autoSubmitTriggeredRef.current = true;
//             handleSubmit(true);
//           }
//           return 0;
//         }
//         return prev - 1;
//       });
//     }, 1000);
//     return () => {
//       if (timerRef.current) clearInterval(timerRef.current);
//     };
//   }, [submitted]);

//   function formatTime(s) {
//     const mm = Math.floor(s / 60);
//     const ss = s % 60;
//     const pad = (n) => (n < 10 ? `0${n}` : `${n}`);
//     return `${pad(mm)}:${pad(ss)}`;
//   }

//   async function handleSubmit(isAuto = false) {
//     if (submitting || submitted) return;

//     const payload = buildSubmissionPayload();

//     if (!payload.answers.length) {
//       if (isAuto) {
//         // proceed with empty if backend allows
//       } else {
//         setSubmitError(
//           "Please answer at least one question before submitting."
//         );
//         return;
//       }
//     }

//     setSubmitting(true);
//     setSubmitError("");
//     setUpdateError("");

//     try {
//       const candidate_exam_id = candidateExamId;

//       // 1) Submit answers
//       const submitUrl = `http://localhost:8080/${candidate_exam_id}/submit`;
//       const resp = await fetch(submitUrl, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Accept: "application/json",
//         },
//         body: JSON.stringify(payload),
//       });

//       if (!resp.ok) {
//         const text = await resp.text();
//         throw new Error(
//           `Submit failed (${resp.status}): ${text || "Unknown error"}`
//         );
//       }

//       let resultData = null;
//       const contentType = resp.headers.get("content-type") || "";
//       if (contentType.includes("application/json")) {
//         resultData = await resp.json();
//       } else {
//         const text = await resp.text();
//         try {
//           resultData = JSON.parse(text);
//         } catch {
//           resultData = { raw: text };
//         }
//       }
//       setSubmitResult(resultData);
//       setSubmitted(true);

//       // 2) Update status
//       const updateUrl = `http://localhost:8080/${candidate_exam_id}/exam`;
//       const updateResp = await fetch(updateUrl, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Accept: "application/json",
//         },
//         body: JSON.stringify({ status: "Completed" }),
//       });
//       if (!updateResp.ok) {
//         const text = await updateResp.text();
//         setUpdateError(
//           `Status update failed (${updateResp.status}): ${
//             text || "Unknown error"
//           }`
//         );
//       }
//     } catch (e) {
//       setSubmitError(e.message || "Failed to submit");
//     } finally {
//       setSubmitting(false);
//     }
//   }

//   if (loading) return <div>Loading questions...</div>;
//   if (error) return <div style={{ color: "red" }}>Error: {error}</div>;

//   if (submitted) {
//     const status = submitResult?.status ?? "—";
//     const message = submitResult?.message ?? "—";
//     const totalQuestionsAnswered =
//       submitResult?.totalQuestionsAnswered ??
//       submitResult?.total_questions_answered ??
//       "—";
//     return (
//       <div className="font-sans leading-relaxed ">
//         <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-5">
//           <h2 className="text-2xl font-bold text-cyan-700 mb-4">
//             Submission Summary
//           </h2>

//           <div className="space-y-3">
//             <div className="flex items-start gap-3">
//               <span className="inline-flex items-center px-2 py-0.5 rounded bg-gray-100 text-gray-800 text-sm font-semibold">
//                 Status
//               </span>
//               <span className="text-gray-900">{status}</span>
//             </div>

//             <div className="flex items-start gap-3">
//               <span className="inline-flex items-center px-2 py-0.5 rounded bg-gray-100 text-gray-800 text-sm font-semibold">
//                 Message
//               </span>
//               <span className="text-gray-900">{message}</span>
//             </div>

//             <div className="flex items-start gap-3">
//               <span className="inline-flex items-center px-2 py-0.5 rounded bg-gray-100 text-gray-800 text-sm font-semibold">
//                 Total Questions Answered
//               </span>
//               <span className="text-gray-900">{totalQuestionsAnswered}</span>
//             </div>

//             {updateError && (
//               <div className="flex items-start gap-2 rounded-md border border-orange-200 bg-orange-50 p-3 text-sm text-orange-700">
//                 <svg
//                   className="h-5 w-5 flex-shrink-0"
//                   viewBox="0 0 20 20"
//                   fill="currentColor"
//                   aria-hidden="true"
//                 >
//                   <path
//                     fillRule="evenodd"
//                     d="M8.257 3.099c.765-1.36 2.72-1.36 3.485 0l6.518 11.594c.75 1.334-.213 2.996-1.742 2.996H3.48c-1.53 0-2.492-1.662-1.742-2.996L8.257 3.1zM11 14a1 1 0 10-2 0 1 1 0 002 0zm-1-2a1 1 0 01-1-1V8a1 1 0 112 0v3a1 1 0 01-1 1z"
//                     clipRule="evenodd"
//                   />
//                 </svg>
//                 <span>{updateError}</span>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="font-sans leading-relaxed pb-24">
//       {/* Sticky Timer Header */}
//       <div className="sticky top-0 z-10 bg-white border-b border-gray-200">
//         <div className="max-w-5xl mx-auto w-full px-4 py-3">
//           <div className="flex items-center justify-between gap-4">
//             <h2 className="text-lg font-semibold text-gray-900">
//               Exam In Progress
//             </h2>
//             <div className="flex items-center gap-2">
//               <span className="text-sm text-gray-600">Time Left</span>
//               <span className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-50 text-cyan-700 font-semibold">
//                 {formatTime(secondsLeft)}
//               </span>
//             </div>
//           </div>

//           {/* Progress bar */}
//           <div className="mt-3 h-2 w-full bg-gray-100 rounded-full overflow-hidden">
//             <div
//               className="h-full bg-cyan-500 transition-[width] duration-1000 ease-linear"
//               style={{
//                 width: `${
//                   duration > 0
//                     ? Math.max(
//                         0,
//                         Math.min(100, (secondsLeft / (duration * 60)) * 100)
//                       )
//                     : 0
//                 }%`,
//               }}
//             />
//           </div>
//         </div>
//       </div>

//       {/* Invisible render bump to ensure UI updates on selection changes */}
//       <div className="hidden">{uiVersion}</div>

//       {/* Sections and Questions */}
//       <div className="max-w-5xl mx-auto w-full px-4 pt-4 space-y-4">
//         {[...grouped.entries()].map(([sectionName, qs]) => (
//           <div
//             key={sectionName}
//             className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm"
//           >
//             <h3 className="text-xl font-semibold text-cyan-700 mb-3">
//               {sectionName}
//             </h3>

//             {qs.map((q) => (
//               <div
//                 key={q.questionId}
//                 className="mb-3 last:mb-0 border border-gray-100 rounded-md p-3"
//               >
//                 <div className="mb-2">
//                   <span className="font-semibold text-gray-900">
//                     Q{q.questionId}:
//                   </span>{" "}
//                   <span className="text-gray-800">{q.questionText}</span>
//                 </div>

//                 <div>
//                   {Array.isArray(q.choices) && q.choices.length > 0 ? (
//                     <ul className="list-none p-0 m-0 space-y-2">
//                       {q.choices.map((ch) => {
//                         const set =
//                           selectedRef.current.get(q.questionId) || new Set();
//                         const isChecked = set.has(ch.choiceId);
//                         return (
//                           <li key={ch.choiceId}>
//                             <label className="inline-flex items-center gap-2 cursor-pointer">
//                               <input
//                                 type="radio"
//                                 name={`q_${q.questionId}`}
//                                 checked={isChecked}
//                                 onChange={() =>
//                                   toggleChoice(q.questionId, ch.choiceId)
//                                 }
//                                 className="h-4 w-4 text-cyan-600 border-gray-300 focus:ring-cyan-400"
//                               />
//                               <span className="text-gray-800">
//                                 {ch.choiceText}
//                               </span>
//                             </label>
//                           </li>
//                         );
//                       })}
//                     </ul>
//                   ) : (
//                     <div className="text-sm text-gray-600">
//                       No choices provided
//                     </div>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         ))}

//         {/* Submit Error */}
//         {submitError && <div className="text-red-600">{submitError}</div>}
//       </div>

//       {/* Bottom Submit Bar */}
//       <div className="fixed bottom-0 inset-x-0 bg-white border-t border-gray-200">
//         <div className="max-w-5xl mx-auto w-full px-4 py-3">
//           <button
//             onClick={() => handleSubmit(false)}
//             disabled={submitting}
//             className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-semibold px-5 py-2.5 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400 disabled:opacity-60"
//           >
//             {submitting ? "Submitting…" : "Submit"}
//           </button>
//           {updateError && (
//             <div className="text-orange-600 text-sm mt-2">{updateError}</div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default QuestionsPage;
import React, {
  useEffect,
  useMemo,
  useState,
  useRef,
  useCallback,
} from "react";
import { useNavigate } from "react-router-dom";

function QuestionsPage({ duration = 60, candidateExamId }) {
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Source of truth for selections: Map<questionId, Set<choiceId>>
  const selectedRef = useRef(new Map());

  // Lightweight mirror for UI checked flags; not used for submission
  const [uiVersion, setUiVersion] = useState(0);

  // Timer
  const [secondsLeft, setSecondsLeft] = useState(() =>
    Math.max(0, Math.floor(duration * 60))
  );
  const timerRef = useRef(null);
  const autoSubmitTriggeredRef = useRef(false);

  // Submission state
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitResult, setSubmitResult] = useState(null);
  const [updateError, setUpdateError] = useState("");

  // Fetch questions
  useEffect(() => {
    let isMounted = true;
    async function fetchQuestions() {
      setLoading(true);
      setError("");
      try {
        const resp = await fetch(
          `http://localhost:8080/${candidateExamId}/questions`,
          {
            method: "GET",
            headers: { Accept: "application/json" },
          }
        );
        if (!resp.ok)
          throw new Error(`Request failed with status ${resp.status}`);
        const data = await resp.json();
        if (isMounted) {
          const list = Array.isArray(data) ? data : [];
          setQuestions(list);

          // Initialize selectedRef keys for stability (empty sets)
          const map = new Map();
          for (const q of list) {
            map.set(
              q.questionId,
              selectedRef.current.get(q.questionId) || new Set()
            );
          }
          selectedRef.current = map;
          setUiVersion((v) => v + 1);
        }
      } catch (e) {
        if (isMounted) setError(e.message || "Failed to fetch questions");
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    fetchQuestions();
    return () => {
      isMounted = false;
    };
  }, [candidateExamId]);

  // Grouping for display
  const grouped = useMemo(() => {
    const map = new Map();
    for (const q of questions) {
      const key = q.sectionName || "Uncategorized";
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(q);
    }
    return map;
  }, [questions]);

  // Toggle choice using ref (stable across re-renders)
  const toggleChoice = useCallback((questionId, choiceId) => {
    const map = selectedRef.current;
    if (!map.has(questionId)) map.set(questionId, new Set());
    const set = new Set(map.get(questionId));
    if (set.has(choiceId)) set.delete(choiceId);
    else set.add(choiceId);
    map.set(questionId, set);
    setUiVersion((v) => v + 1);
  }, []);

  // Helper: map selected choiceIds -> choice texts for a given question
  function getSelectedChoiceTexts(question) {
    const set = selectedRef.current.get(question.questionId);
    if (!set || set.size === 0) return [];
    const byId = new Map(
      (question.choices || []).map((c) => [c.choiceId, c.choiceText])
    );
    const texts = [];
    for (const id of set.values()) {
      const text = byId.get(id);
      if (typeof text === "string") texts.push(text);
    }
    return texts;
  }

  // Build payload from ref; include only questions with at least one selection (TEXTS)
  const buildSubmissionPayload = useCallback(() => {
    const answers = [];
    for (const q of questions) {
      const texts = getSelectedChoiceTexts(q);
      if (texts.length > 0) {
        answers.push({
          questionId: q.questionId,
          // Join multiple selected texts; change delimiter if backend expects a different format
          candidateAnswer: texts.join(", "),
        });
      }
    }
    return { answers };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questions, uiVersion]); // depend on uiVersion so latest ref selections are reflected

  // Timer and autosubmit
  useEffect(() => {
    if (submitted) return;
    timerRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          if (!autoSubmitTriggeredRef.current) {
            autoSubmitTriggeredRef.current = true;
            handleSubmit(true);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [submitted]);

  function formatTime(s) {
    const mm = Math.floor(s / 60);
    const ss = s % 60;
    const pad = (n) => (n < 10 ? `0${n}` : `${n}`);
    return `${pad(mm)}:${pad(ss)}`;
  }

  async function handleSubmit(isAuto = false) {
    if (submitting || submitted) return;

    const payload = buildSubmissionPayload();

    if (!payload.answers.length) {
      if (isAuto) {
        // proceed with empty to close out exam if backend allows; or you can add a placeholder like:
        // payload.answers = questions.map(q => ({ questionId: q.questionId, candidateAnswer: "" }));
      } else {
        setSubmitError(
          "Please answer at least one question before submitting."
        );
        return;
      }
    }

    setSubmitting(true);
    setSubmitError("");
    setUpdateError("");

    try {
      const candidate_exam_id = candidateExamId;

      // 1) Submit answers (NOTE: using the port and path per your previous spec)
      const submitUrl = `http://localhost:8081/${candidate_exam_id}/submit`;
      const resp = await fetch(submitUrl, {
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
          `Submit failed (${resp.status}): ${text || "Unknown error"}`
        );
      }

      let resultData = null;
      const contentType = resp.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        resultData = await resp.json();
      } else {
        const text = await resp.text();
        try {
          resultData = JSON.parse(text);
        } catch {
          resultData = { raw: text };
        }
      }
      setSubmitResult(resultData);
      setSubmitted(true);

      // 2) Update status
      const updateUrl = `http://localhost:8080/${candidate_exam_id}/exam`;
      const updateResp = await fetch(updateUrl, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ status: "Completed" }),
      });
      if (!updateResp.ok) {
        const text = await updateResp.text();
        setUpdateError(
          `Status update failed (${updateResp.status}): ${
            text || "Unknown error"
          }`
        );
      }
    } catch (e) {
      setSubmitError(e.message || "Failed to submit");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <div>Loading questions...</div>;
  if (error) return <div style={{ color: "red" }}>Error: {error}</div>;

  if (submitted) {
    const status = submitResult?.status ?? "—";
    const message = submitResult?.message ?? "—";
    const totalQuestionsAnswered =
      submitResult?.totalQuestionsAnswered ??
      submitResult?.total_questions_answered ??
      "—";
    return (
      <div style={{ fontFamily: "sans-serif", lineHeight: 1.5 }}>
        <h2>Submission Summary</h2>
        <div style={{ margin: "8px 0" }}>
          <strong>Status:</strong> {status}
        </div>
        <div style={{ margin: "8px 0" }}>
          <strong>Message:</strong> {message}
        </div>
        <div style={{ margin: "8px 0" }}>
          <strong>Total Questions Answered:</strong> {totalQuestionsAnswered}
        </div>
        {updateError && (
          <div style={{ color: "darkorange", marginTop: 8 }}>{updateError}</div>
        )}
        <div style={{ marginTop: 16 }}>
          <button onClick={() => navigate(-1)}>Back</button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{ fontFamily: "sans-serif", lineHeight: 1.5, paddingBottom: 40 }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          background: "#fff",
          borderBottom: "1px solid #eee",
          padding: "10px 0",
          marginBottom: 12,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          zIndex: 1,
        }}
      >
        <button onClick={() => navigate(-1)}>Back</button>
        <div>
          <strong>Time Left:</strong> {formatTime(secondsLeft)}
        </div>
        <button onClick={() => handleSubmit(false)} disabled={submitting}>
          {submitting ? "Submitting…" : "Submit"}
        </button>
      </div>

      {/* uiVersion is read to re-render on selection changes */}
      <div style={{ display: "none" }}>{uiVersion}</div>

      {[...grouped.entries()].map(([sectionName, qs]) => (
        <div
          key={sectionName}
          style={{
            border: "1px solid #ddd",
            borderRadius: 8,
            padding: 16,
            marginBottom: 16,
          }}
        >
          <h3 style={{ marginTop: 0 }}>{sectionName}</h3>
          {qs.map((q) => (
            <div
              key={q.questionId}
              style={{
                padding: 12,
                border: "1px solid #eee",
                borderRadius: 6,
                marginBottom: 12,
              }}
            >
              <div style={{ marginBottom: 8 }}>
                <strong>Q{q.questionId}:</strong> {q.questionText}
              </div>
              <div>
                {Array.isArray(q.choices) && q.choices.length > 0 ? (
                  <ul style={{ listStyle: "none", paddingLeft: 0 }}>
                    {q.choices.map((ch) => {
                      const set =
                        selectedRef.current.get(q.questionId) || new Set();
                      const isChecked = set.has(ch.choiceId);
                      return (
                        <li key={ch.choiceId} style={{ marginBottom: 6 }}>
                          <label style={{ cursor: "pointer" }}>
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() =>
                                toggleChoice(q.questionId, ch.choiceId)
                              }
                              style={{ marginRight: 8 }}
                            />
                            {ch.choiceText}
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <div>No choices provided</div>
                )}
              </div>
            </div>
          ))}
        </div>
      ))}

      {submitError && (
        <div style={{ color: "red", marginTop: 8 }}>{submitError}</div>
      )}
    </div>
  );
}

export default QuestionsPage;

// import React, {
//   useEffect,
//   useMemo,
//   useState,
//   useRef,
//   useCallback,
// } from "react";
// import { useParams, useNavigate } from "react-router-dom";

// function QuestionsPage({ duration = 60, candidateExamId }) {
//   // const { candidateExamId } = useParams();
//   const navigate = useNavigate();

//   // TODO: replace with real candidateId when wiring up auth/context
//   // const candidate_exam_id = 1; // reminder: hard-coded candidateId for now

//   const [questions, setQuestions] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // Source of truth for selections: Map<questionId, Set<choiceId>>
//   const selectedRef = useRef(new Map());

//   // Lightweight mirror for UI checked flags; not used for submission
//   const [uiVersion, setUiVersion] = useState(0); // bump to force re-render when toggling choices

//   // Timer
//   const [secondsLeft, setSecondsLeft] = useState(() =>
//     Math.max(0, Math.floor(duration * 60))
//   );
//   const timerRef = useRef(null);
//   const autoSubmitTriggeredRef = useRef(false);

//   // Submission state
//   const [submitting, setSubmitting] = useState(false);
//   const [submitted, setSubmitted] = useState(false);
//   const [submitError, setSubmitError] = useState("");
//   const [submitResult, setSubmitResult] = useState(null);
//   const [updateError, setUpdateError] = useState("");

//   // Fetch questions
//   useEffect(() => {
//     let isMounted = true;
//     async function fetchQuestions() {
//       setLoading(true);
//       setError("");
//       try {
//         const resp = await fetch(
//           `http://localhost:8080/${candidateExamId}/questions`,
//           {
//             method: "GET",
//             headers: { Accept: "application/json" },
//           }
//         );
//         if (!resp.ok)
//           throw new Error(`Request failed with status ${resp.status}`);
//         const data = await resp.json();
//         console.log("Fetched questions response:", resp);
//         console.log("Fetched questions data:", data);
//         if (isMounted) {
//           const list = Array.isArray(data) ? data : [];
//           setQuestions(list);

//           // Initialize selectedRef keys for stability (empty sets)
//           const map = new Map();
//           for (const q of list) {
//             map.set(
//               q.questionId,
//               selectedRef.current.get(q.questionId) || new Set()
//             );
//           }
//           selectedRef.current = map;
//           // trigger a render for checkboxes to reflect possible carried selections
//           setUiVersion((v) => v + 1);
//         }
//       } catch (e) {
//         if (isMounted) setError(e.message || "Failed to fetch questions");
//       } finally {
//         if (isMounted) setLoading(false);
//       }
//     }
//     fetchQuestions();
//     return () => {
//       isMounted = false;
//     };
//   }, []);

//   // Grouping for display
//   const grouped = useMemo(() => {
//     const map = new Map();
//     for (const q of questions) {
//       const key = q.sectionName || "Uncategorized";
//       if (!map.has(key)) map.set(key, []);
//       map.get(key).push(q);
//     }
//     return map;
//   }, [questions]);

//   // Toggle choice using ref (stable across re-renders)
//   const toggleChoice = useCallback((questionId, choiceId) => {
//     const map = selectedRef.current;
//     if (!map.has(questionId)) map.set(questionId, new Set());
//     const set = new Set(map.get(questionId));
//     if (set.has(choiceId)) set.delete(choiceId);
//     else set.add(choiceId);
//     map.set(questionId, set);
//     // bump ui version to re-render checkboxes
//     setUiVersion((v) => v + 1);
//   }, []);

//   // Build payload from ref; include only questions with at least one selection
//   const buildSubmissionPayload = useCallback(() => {
//     const answers = [];
//     for (const q of questions) {
//       const set = selectedRef.current.get(q.questionId);
//       if (set && set.size > 0) {
//         answers.push({
//           questionId: q.questionId,
//           candidateAnswer: Array.from(set.values()).join(","), // adjust if backend needs text
//         });
//       }
//     }
//     return { answers };
//   }, [questions]);

//   // Timer and autosubmit
//   useEffect(() => {
//     if (submitted) return;
//     timerRef.current = setInterval(() => {
//       setSecondsLeft((prev) => {
//         if (prev <= 1) {
//           clearInterval(timerRef.current);
//           if (!autoSubmitTriggeredRef.current) {
//             autoSubmitTriggeredRef.current = true;
//             handleSubmit(true);
//           }
//           return 0;
//         }
//         return prev - 1;
//       });
//     }, 1000);
//     return () => {
//       if (timerRef.current) clearInterval(timerRef.current);
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [submitted]);

//   function formatTime(s) {
//     const mm = Math.floor(s / 60);
//     const ss = s % 60;
//     const pad = (n) => (n < 10 ? `0${n}` : `${n}`);
//     return `${pad(mm)}:${pad(ss)}`;
//   }

//   async function handleSubmit(isAuto = false) {
//     if (submitting || submitted) return;

//     const payload = buildSubmissionPayload();

//     // Prevent empty payload submissions; if autosubmit with empty answers, treat as valid empty only if backend allows.
//     if (!payload.answers.length) {
//       // If backend requires at least one answer, show error or still submit per your policy
//       if (isAuto) {
//         // Submit empty answers to let backend mark unanswered if that’s acceptable; otherwise, skip and show message.
//         // Here we will still submit empty to finish the exam per timer.
//       } else {
//         setSubmitError(
//           "Please answer at least one question before submitting."
//         );
//         return;
//       }
//     }

//     setSubmitting(true);
//     setSubmitError("");
//     setUpdateError("");

//     try {
//       const candidate_exam_id = candidateExamId;

//       // 1) Submit answers
//       const submitUrl = `http://localhost:8082/${candidate_exam_id}/submit`;
//       console.log("Submitting to URL:", submitUrl);
//       console.log("Submission payload:", payload);
//       const resp = await fetch(submitUrl, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Accept: "application/json",
//         },
//         body: JSON.stringify(payload),
//       });

//       if (!resp.ok) {
//         const text = await resp.text();
//         throw new Error(
//           `Submit failed (${resp.status}): ${text || "Unknown error"}`
//         );
//       }

//       let resultData = null;
//       const contentType = resp.headers.get("content-type") || "";
//       if (contentType.includes("application/json")) {
//         resultData = await resp.json();
//       } else {
//         const text = await resp.text();
//         try {
//           resultData = JSON.parse(text);
//         } catch {
//           resultData = { raw: text };
//         }
//       }
//       setSubmitResult(resultData);
//       setSubmitted(true);

//       // 2) Update status
//       const updateUrl = `http://localhost:8080/${candidate_exam_id}/exam`;
//       const updateResp = await fetch(updateUrl, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Accept: "application/json",
//         },
//         body: JSON.stringify({ status: "Completed" }),
//       });
//       console.log("Status update response:", updateResp);
//       if (!updateResp.ok) {
//         const text = await updateResp.text();
//         setUpdateError(
//           `Status update failed (${updateResp.status}): ${
//             text || "Unknown error"
//           }`
//         );
//       }
//     } catch (e) {
//       setSubmitError(e.message || "Failed to submit");
//     } finally {
//       setSubmitting(false);
//     }
//   }

//   if (loading) return <div>Loading questions...</div>;
//   if (error) return <div style={{ color: "red" }}>Error: {error}</div>;

//   if (submitted) {
//     const status = submitResult?.status ?? "—";
//     const message = submitResult?.message ?? "—";
//     const totalQuestionsAnswered =
//       submitResult?.totalQuestionsAnswered ??
//       submitResult?.total_questions_answered ??
//       "—";
//     return (
//       <div style={{ fontFamily: "sans-serif", lineHeight: 1.5 }}>
//         <h2>Submission Summary</h2>
//         <div style={{ margin: "8px 0" }}>
//           <strong>Status:</strong> {status}
//         </div>
//         <div style={{ margin: "8px 0" }}>
//           <strong>Message:</strong> {message}
//         </div>
//         <div style={{ margin: "8px 0" }}>
//           <strong>Total Questions Answered:</strong> {totalQuestionsAnswered}
//         </div>
//         {updateError && (
//           <div style={{ color: "darkorange", marginTop: 8 }}>{updateError}</div>
//         )}
//         <div style={{ marginTop: 16 }}>
//           <button onClick={() => navigate(-1)}>Back</button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div
//       style={{ fontFamily: "sans-serif", lineHeight: 1.5, paddingBottom: 40 }}
//     >
//       <div
//         style={{
//           position: "sticky",
//           top: 0,
//           background: "#fff",
//           borderBottom: "1px solid #eee",
//           padding: "10px 0",
//           marginBottom: 12,
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "space-between",
//           gap: 12,
//           zIndex: 1,
//         }}
//       >
//         <button onClick={() => navigate(-1)}>Back</button>
//         <div>
//           <strong>Time Left:</strong> {formatTime(secondsLeft)}
//         </div>
//         <button onClick={() => handleSubmit(false)} disabled={submitting}>
//           {submitting ? "Submitting…" : "Submit"}
//         </button>
//       </div>

//       {/* uiVersion is read to re-render on selection changes */}
//       <div style={{ display: "none" }}>{uiVersion}</div>

//       {[...grouped.entries()].map(([sectionName, qs]) => (
//         <div
//           key={sectionName}
//           style={{
//             border: "1px solid #ddd",
//             borderRadius: 8,
//             padding: 16,
//             marginBottom: 16,
//           }}
//         >
//           <h3 style={{ marginTop: 0 }}>{sectionName}</h3>
//           {qs.map((q) => (
//             <div
//               key={q.questionId}
//               style={{
//                 padding: 12,
//                 border: "1px solid #eee",
//                 borderRadius: 6,
//                 marginBottom: 12,
//               }}
//             >
//               <div style={{ marginBottom: 8 }}>
//                 <strong>Q{q.questionId}:</strong> {q.questionText}
//               </div>
//               <div>
//                 {Array.isArray(q.choices) && q.choices.length > 0 ? (
//                   <ul style={{ listStyle: "none", paddingLeft: 0 }}>
//                     {q.choices.map((ch) => {
//                       const set =
//                         selectedRef.current.get(q.questionId) || new Set();
//                       const isChecked = set.has(ch.choiceId);
//                       return (
//                         <li key={ch.choiceId} style={{ marginBottom: 6 }}>
//                           <label style={{ cursor: "pointer" }}>
//                             <input
//                               type="checkbox"
//                               checked={isChecked}
//                               onChange={() =>
//                                 toggleChoice(q.questionId, ch.choiceId)
//                               }
//                               style={{ marginRight: 8 }}
//                             />
//                             {ch.choiceText}
//                           </label>
//                         </li>
//                       );
//                     })}
//                   </ul>
//                 ) : (
//                   <div>No choices provided</div>
//                 )}
//               </div>
//             </div>
//           ))}
//         </div>
//       ))}

//       {submitError && (
//         <div style={{ color: "red", marginTop: 8 }}>{submitError}</div>
//       )}
//     </div>
//   );
// }

// export default QuestionsPage;
