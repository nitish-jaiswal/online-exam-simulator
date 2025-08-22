import { Routes, Route } from "react-router-dom";
import ResultsPage from "./pages/ResultsPage";

export default function ResultsSummarizingApp() {
  return (
    <div className="p-4">
      <Routes>
        <Route path="/" element={<ResultsPage />} />
      </Routes>
    </div>
  );
}
