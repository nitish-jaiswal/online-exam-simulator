import { useState } from "react";
import axios from "axios";

export default function ChoicesForm({ questionId, onDone }) {
  const [choices, setChoices] = useState(["", "", "", ""]);
  const [correct, setCorrect] = useState(0);

  const handleSubmit = async () => {
    const payload = choices.map((text, i) => ({
      choiceText: text,
      isCorrect: i === correct,
    }));

    try {
      await axios.post(`http://localhost:8080/choices?questionId=${questionId}`, payload, {
        headers: { "Content-Type": "application/json" }
      });
      onDone();

      setChoices(["", "", "", ""]);
      setCorrect(0);
    } catch (error) {
      console.error("Error submitting choices:", error);
      alert("Failed to submit choices!");
    }
  };

  return (
    <div className="space-y-4">
      {choices.map((c, i) => (
        <div key={i} className="flex items-center gap-2">
          <input
            className="border p-2 flex-1"
            placeholder={`Option ${String.fromCharCode(65 + i)}`}
            value={c}
            onChange={(e) =>
              setChoices((prev) => {
                const copy = [...prev];
                copy[i] = e.target.value;
                return copy;
              })
            }
          />
          <input
            type="radio"
            name="correct"
            checked={correct === i}
            onChange={() => setCorrect(i)}
          />
          Correct
        </div>
      ))}

      <button
        onClick={handleSubmit}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Submit
      </button>
    </div>
  );
}
