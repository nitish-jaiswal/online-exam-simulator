import { Routes, Route, Link } from "react-router-dom";
import AddQuestions from "./pages/AddQuestions";
import ViewQuestions from "./pages/ViewQuestions";

export default function QuestionBankApp() {
  return (
    <div className="p-4">
      <nav className="flex gap-4 mb-6">
        {/* Use absolute paths starting with /question-bank/... */}
        <Link to="/question-bank/add" className="text-blue-600 hover:underline">
          Add Questions
        </Link>
        <Link to="/question-bank/view" className="text-blue-600 hover:underline">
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
