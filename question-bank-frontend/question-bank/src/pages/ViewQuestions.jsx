import { useEffect, useState } from "react";
import axios from "axios";

export default function ViewQuestions() {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const sectionsRes = await axios.get("http://localhost:8080/sections");
        const sections = sectionsRes.data;
        const all = [];

        for (let s of sections) {
          // ✅ FIX: get questions for a section
          const qsRes = await axios.get(
            `http://localhost:8080/questions/section/${s.sectionId}`
          );
          const qs = qsRes.data;

          for (let q of qs) {
            // ✅ FIX: get choices for a question
            const choicesRes = await axios.get(
              `http://localhost:8080/choices/question/${q.questionId}`
            );
            const choices = choicesRes.data;

            all.push({ ...q, section: s.sectionName, choices });
          }
        }

        setQuestions(all);
      } catch (err) {
        console.error("Error fetching questions:", err);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">View Questions</h1>
      <div className="space-y-6">
        {questions.map((q) => (
          <div key={q.questionId} className="border p-4 rounded">
            <h2 className="font-semibold">{q.questionText}</h2>
            <p className="text-sm text-gray-600">Section: {q.section}</p>
            <ul className="list-disc ml-6">
              {q.choices.map((c) => (
                <li
                  key={c.choiceId}
                  className={c.isCorrect ? "text-green-600 font-bold" : ""}
                >
                  {c.choiceText}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
