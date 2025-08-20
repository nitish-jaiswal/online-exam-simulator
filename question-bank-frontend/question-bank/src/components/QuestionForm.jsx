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
      correctAnswer:"XX",
      questionType: "MCQ"
    });
    onNext(res.data.questionId);
  };

  return (
    <div className="space-y-4">
      <textarea
        className="border p-2 w-full"
        placeholder="Enter Question Text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        onClick={handleSubmit}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Next
      </button>
    </div>
  );
}
