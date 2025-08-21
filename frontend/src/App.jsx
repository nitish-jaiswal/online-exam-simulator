import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import QuestionBankApp from "./modules/question-bank/App.jsx";
import RegistrationApp from "./modules/registration/App.jsx";
import ExamApp from "./modules/exam/App.jsx";
import ResultsSummarizingApp from "./modules/results-summarizing/App.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <nav
        style={{
          display: "flex",
          gap: "1rem",
          padding: "1rem",
          background: "#f8f9fa",
        }}
      >
        <Link to="/question-bank">Question Bank</Link>
        <Link to="/registration">Registration</Link>
        <Link to="/exam">Exam</Link>
        <Link to="/results-summarizing" className="text-blue-600 hover:underline">Results Summarizing</Link>
      </nav>

      <Routes>
        <Route path="/" element={<div style={{ padding: 16 }}>Select a module above.</div>} />
        <Route path="/question-bank/*" element={<QuestionBankApp />} />
        <Route path="/registration/*" element={<RegistrationApp />} />
        <Route path="/exam/*" element={<ExamApp />} />
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/results-summarizing/*" element={<ResultsSummarizingApp />} />
      </Routes>
    </BrowserRouter>
  );
}


