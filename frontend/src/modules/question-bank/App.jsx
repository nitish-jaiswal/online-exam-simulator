import { Routes, Route, Link, Navigate } from "react-router-dom";
import AddQuestions from "./pages/AddQuestions";
import ViewQuestions from "./pages/ViewQuestions";

export default function QuestionBankApp() {
  return (
    <div className="p-4">
      <nav className="flex gap-4 mb-6">
        <Link to="/question-bank/add" className="text-blue-600 hover:underline">Add Questions</Link>
        <Link to="/question-bank/view" className="text-blue-600 hover:underline">View Questions</Link>
      </nav>

      <Routes>
        <Route index element={<div>Please choose an action: Add or View questions.</div>} />
        <Route path="add" element={<AddQuestions />} />
        <Route path="view" element={<ViewQuestions />} />
        <Route path="*" element={<Navigate to="." replace />} />
      </Routes>
    </div>
  );
}
