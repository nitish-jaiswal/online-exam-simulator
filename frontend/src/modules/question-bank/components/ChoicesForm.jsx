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
      await axios.post(
        `http://localhost:8080/choices?questionId=${questionId}`,
        payload,
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      onDone();

      setChoices(["", "", "", ""]);
      setCorrect(0);
    } catch (error) {
      console.error("Error submitting choices:", error);
      alert("Failed to submit choices!");
    }
  };

  return (
    <div className="space-y-5 bg-white p-6 rounded-lg shadow-md">
      {choices.map((c, i) => (
        <div key={i} className="flex items-center gap-3">
          {/* Choice input */}
          <input
            className="border border-cyan-300 rounded-lg p-3 flex-1 focus:ring-2 focus:ring-cyan-400 focus:outline-none shadow-sm"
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

          {/* Correct radio */}
          <label className="flex items-center gap-2 text-gray-700">
            <input
              type="radio"
              name="correct"
              checked={correct === i}
              onChange={() => setCorrect(i)}
              className="accent-cyan-600 w-4 h-4"
            />
            <span className="text-sm">Correct</span>
          </label>
        </div>
      ))}

      {/* Submit button */}
      <button
        onClick={handleSubmit}
        className="w-full bg-cyan-600 text-white py-3 rounded-lg shadow hover:bg-cyan-700 transition"
      >
        Submit Choices
      </button>
    </div>
  );
}
