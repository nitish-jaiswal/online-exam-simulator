import { Routes, Route, Link, Navigate } from "react-router-dom";
import AdminLogin from "./components/AdminLogin.jsx";
import ExamCreation from "./components/CreateExam.jsx";
import ExamCandidateAssignment from "./components/AssignExam.jsx";
import CandidateExams from "./components/CandidateExams.jsx";
import QuestionsPage from "./components/QuestionPage.jsx";

export default function ExamApp() {
  return (
    <div style={{ padding: 16 }}>
      <h2>Exam Module</h2>

      <div style={{ marginBottom: 12 }}>
        <Link
          to="/exam/login"
          style={{ marginRight: 50 }}
          className="text-blue-600 hover:underline"
        >
          Admin Login
        </Link>
        <Link
          to="/exam/create"
          style={{ marginRight: 50 }}
          className="text-blue-600 hover:underline"
        >
          Create Exam
        </Link>
        <Link
          to="/exam/assign"
          style={{ marginRight: 50 }}
          className="text-blue-600 hover:underline"
        >
          Assign Candidates{" "}
        </Link>
        <Link
          to="/exam/:candidateId/candidateexams"
          style={{ marginRight: 50 }}
          className="text-blue-600 hover:underline"
        >
          Candidates Exams{" "}
        </Link>
        <Link
          to="/exam/:candidateExamId/questions"
          style={{ marginRight: 50 }}
          className="text-blue-600 hover:underline"
        >
          Candidates Questions
        </Link>
      </div>

      <Routes>
        <Route index element={<div>Select an exam action above.</div>} />
        <Route path="login" element={<AdminLogin />} />
        <Route path="create" element={<ExamCreation />} />
        <Route path="assign" element={<ExamCandidateAssignment />} />
        <Route
          path=":candidateId/candidateexams"
          element={<CandidateExams />}
        />
        <Route path=":candidateExamId/questions" element={<QuestionsPage />} />
        <Route path="*" element={<Navigate to="." replace />} />
      </Routes>
    </div>
  );
}
