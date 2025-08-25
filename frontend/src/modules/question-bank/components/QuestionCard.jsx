export default function QuestionCard({ question, onEdit, onDelete }) {
  return (
    <div className="bg-white shadow rounded p-4 border h-64 flex flex-col justify-between">
      <div>
        <h2 className="font-semibold text-lg mb-1 truncate">
          {question.questionText}
        </h2>
        <p className="text-sm text-gray-500 mb-2">Section: {question.section}</p>

        <ul className="list-disc ml-6 mb-4 overflow-y-auto max-h-24">
          {question.choices.map((c) => (
            <li
              key={c.choiceId}
              className={c.isCorrect ? "text-green-600 font-bold" : ""}
            >
              {c.choiceText}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onEdit(question)}
          className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(question.questionId)}
          className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
