import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import QuestionBankApp from "./modules/question-bank/App.jsx";
import RegistrationApp from "./modules/registration/App.jsx";
import ResultsSummarizingApp from "./modules/results-summarizing/App.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ display: "flex", gap: "1rem", padding: "1rem", background: "#f8f9fa" }}>
        {/* <Link to="/question-bank">Question Bank</Link> */}
        <Link to="/registration">Registration</Link>
        <Link to="/results-summarizing" className="text-blue-600 hover:underline">Results Summarizing</Link>

      </nav>

      <Routes>
        <Route path="/question-bank/*" element={<QuestionBankApp />} />
        <Route path="/registration/*" element={<RegistrationApp />} />
        <Route path="/results-summarizing/*" element={<ResultsSummarizingApp />} />
      </Routes>
    </BrowserRouter>
  );
}


