export default function QuestionCard({ question, onEdit, onDelete }) {
  return (
    <div className="bg-white border border-cyan-200 shadow-md rounded-lg p-3 hover:shadow-lg transition flex flex-col justify-between min-h-[14rem]">
      {/* Content */}
      <div>
        <h2 className="font-semibold text-sm text-gray-800 mb-1 break-words line-clamp-2">
          {question.questionText}
        </h2>
        <p className="text-xs text-cyan-600 mb-2">
          Section: <span className="text-gray-700">{question.section}</span>
        </p>
        <ul className="ml-4 text-xs text-gray-700 space-y-1">
          {question.choices.map((c) => (
            <li
              key={c.choiceId}
              className={c.isCorrect ? "text-green-600 font-semibold" : ""}
            >
              {c.choiceText}
            </li>
          ))}
        </ul>
      </div>

      {/* Actions pinned to bottom */}
      <div className="mt-3 flex gap-2 justify-end">
        <button
          onClick={() => onEdit(question)}
          className="size-8 flex items-center justify-center bg-cyan-500 text-white rounded-full shadow hover:bg-cyan-600 transition"
          title="Edit"
          aria-label="Edit question"
        >
          ✏️
        </button>
        <button
          onClick={() => onDelete(question.questionId)}
          className="size-8 flex items-center justify-center bg-red-500 text-white rounded-full shadow hover:bg-red-600 transition"
          title="Delete"
          aria-label="Delete question"
        >
          ❌
        </button>
      </div>
    </div>
  );
}
