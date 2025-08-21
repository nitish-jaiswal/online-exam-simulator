import { Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function RegistrationApp() {
  return (
    <Routes>
      {/* Default route */}
      <Route path="/" element={<Navigate to="register" replace />} />
      <Route path="register" element={<Register />} />
      <Route path="login" element={<Login />} />
      <Route path="dashboard" element={<Dashboard />} />
      {/* Catch-all */}
      <Route path="*" element={<Navigate to="register" replace />} />
    </Routes>
  );
}

export default RegistrationApp;
