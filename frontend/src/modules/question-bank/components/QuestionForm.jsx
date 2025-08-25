import { useState } from "react";
import axios from "axios";

export default function QuestionForm({ sectionId, onNext }) {
  const [text, setText] = useState("");

  const handleSubmit = async () => {
    const res = await axios.post("http://localhost:8080/questions", {
      section: {
        sectionId: sectionId,
      },
      questionText: text,
      marks: 1,
      questionType: "MCQ",
    });
    onNext(res.data.questionId);
  };

  return (
    <div className="space-y-6 bg-white p-6 rounded-lg shadow-md">
      {/* Question textarea */}
      <textarea
        className="border border-cyan-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-cyan-400 focus:outline-none resize-none h-32"
        placeholder="Enter your question here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      {/* Next button */}
      <button
        onClick={handleSubmit}
        className="w-full bg-cyan-600 text-white py-3 rounded-lg shadow hover:bg-cyan-700 transition"
      >
        Next →
      </button>
    </div>
  );
}
