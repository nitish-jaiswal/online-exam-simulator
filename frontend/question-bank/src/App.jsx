import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import AddQuestions from "./pages/AddQuestions";
import ViewQuestions from "./pages/ViewQuestions";

export default function App() {
  return (
    <Router>
      <div className="p-4">
        <nav className="flex gap-4 mb-6">
          <Link to="/add" className="text-blue-600 hover:underline">Add Questions</Link>
          <Link to="/view" className="text-blue-600 hover:underline">View Questions</Link>
        </nav>

        <Routes>
          <Route path="/add" element={<AddQuestions />} />
          <Route path="/view" element={<ViewQuestions />} />
        </Routes>
      </div>
    </Router>
  );
}
