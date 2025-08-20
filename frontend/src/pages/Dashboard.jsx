// File: src/pages/Dashboard.jsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Button from '../components/ui/Button';

const Dashboard = () => {
  const [candidateId, setCandidateId] = useState('');
  const [token, setToken] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is authenticated
    const storedToken = localStorage.getItem('token');
    const storedCandidateId = localStorage.getItem('candidateId');

    if (!storedToken) {
      // Redirect to login if no token
      navigate('/login');
      return;
    }

    setToken(storedToken);
    setCandidateId(storedCandidateId || 'Not Available');
  }, [navigate]);

  const handleLogout = () => {
    // Clear stored auth data
    localStorage.removeItem('token');
    localStorage.removeItem('candidateId');
    
    // Redirect to login
    navigate('/login');
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      alert('Copied to clipboard!');
    }).catch(() => {
      alert('Failed to copy to clipboard');
    });
  };

  if (!token) {
    return null; // Will redirect to login
  }

  return (
    <Layout title="Dashboard">
      <div className="space-y-6">
        
        {/* Welcome Section */}
        <div className="bg-green-50 border border-green-200 rounded-md p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-green-800">
                Successfully Logged In!
              </h3>
              <div className="mt-1 text-sm text-green-700">
                <p>Welcome to your candidate dashboard.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;