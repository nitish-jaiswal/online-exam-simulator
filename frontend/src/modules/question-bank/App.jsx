import { Routes, Route, Link } from "react-router-dom";
import AddQuestions from "./pages/AddQuestions";
import ViewQuestions from "./pages/ViewQuestions";

export default function QuestionBankApp() {
  return (
    <div className="p-6 bg-white min-h-screen">
      <nav className="flex gap-4 mb-6">
        {/* Cyan buttons with hover */}
        <Link
          to="/question-bank/add"
          className="bg-cyan-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-cyan-600 transition"
        >
          Add Questions
        </Link>
        <Link
          to="/question-bank/view"
          className="bg-cyan-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-cyan-600 transition"
        >
          View Questions
        </Link>
      </nav>

      {/* Content area with subtle cyan background */}
      <div className="bg-cyan-50 p-6 rounded-lg border border-cyan-200 shadow-[inset_0_1px_2px_rgba(0,0,0,0.05)] max-w-6xl mx-auto">
        <Routes>
          <Route path="add" element={<AddQuestions />} />
          <Route path="view" element={<ViewQuestions />} />
        </Routes>
      </div>
    </div>
  );
}
