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
      const submitUrl = `http://localhost:8082/${candidate_exam_id}/submit`;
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
