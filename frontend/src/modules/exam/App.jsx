import { Routes, Route, Link, Navigate } from "react-router-dom";
import AdminLogin from "./components/AdminLogin.jsx";
import ExamCreation from "./components/ExamCreation.jsx";
import ExamCandidateAssignment from "./components/ExamCandidateAssignment.jsx";

export default function ExamApp() {
  return (
    <div style={{ padding: 16 }}>
      <h2>Exam Module</h2>

      <div style={{ marginBottom: 12 }}>
        <Link to="/exam/login" style={{ marginRight: 8 }}>Admin Login</Link>
        <Link to="/exam/create" style={{ marginRight: 8 }}>Create Exam</Link>
        <Link to="/exam/assign">Assign Candidates</Link>
      </div>

      <Routes>
        <Route index element={<div>Select an exam action above.</div>} />
        <Route path="login" element={<AdminLogin />} />
        <Route path="create" element={<ExamCreation />} />
        <Route path="assign" element={<ExamCandidateAssignment />} />
        <Route path="*" element={<Navigate to="." replace />} />
      </Routes>
    </div>
  );
}
