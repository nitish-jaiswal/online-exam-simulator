// File: src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        {/* Default route - redirect to register */}
        <Route path="/" element={<Navigate to="/register" replace />} />
        
        {/* Registration page */}
        <Route path="/register" element={<Register />} />
        
        {/* Login page */}
        <Route path="/login" element={<Login />} />
        
        {/* Dashboard - protected route */}
        <Route path="/dashboard" element={<Dashboard />} />
        
        {/* Catch-all route - redirect to register */}
        <Route path="*" element={<Navigate to="/register" replace />} />
      </Routes>
    </Router>
  );
}

export default App;