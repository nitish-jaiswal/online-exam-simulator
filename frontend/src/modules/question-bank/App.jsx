import { Routes, Route, Link } from "react-router-dom";
import AddQuestions from "./pages/AddQuestions";
import ViewQuestions from "./pages/ViewQuestions";

export default function QuestionBankApp() {
  return (
    <div className="p-4">
      <nav className="flex gap-4 mb-6">
        {/* Grey buttons with hover */}
        <Link
          to="/question-bank/add"
          className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
        >
          Add Questions
        </Link>
        <Link
          to="/question-bank/view"
          className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
        >
          View Questions
        </Link>
      </nav>

      {/* Nested routes */}
      <Routes>
        <Route path="add" element={<AddQuestions />} />
        <Route path="view" element={<ViewQuestions />} />
      </Routes>
    </div>
  );
}
