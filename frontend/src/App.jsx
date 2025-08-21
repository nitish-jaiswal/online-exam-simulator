import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import QuestionBankApp from "./modules/question-bank/App.jsx";
import RegistrationApp from "./modules/registration/App.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ display: "flex", gap: "1rem", padding: "1rem", background: "#f8f9fa" }}>
        {/* <Link to="/question-bank">Question Bank</Link> */}
        <Link to="/registration">Registration</Link>
      </nav>

      <Routes>
        <Route path="/question-bank/*" element={<QuestionBankApp />} />
        <Route path="/registration/*" element={<RegistrationApp />} />
      </Routes>
    </BrowserRouter>
  );
}


