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

        {/* User Info */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900">Your Information</h3>
          
          {/* Candidate ID */}
          <div className="bg-gray-50 rounded-md p-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Candidate ID
                </label>
                <p className="mt-1 text-sm text-gray-900 font-mono">
                  {candidateId}
                </p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => copyToClipboard(candidateId)}
              >
                Copy
              </Button>
            </div>
          </div>

          {/* Token (Development Only) */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3 flex-1">
                <h3 className="text-sm font-medium text-yellow-800">
                  Development Mode - Auth Token
                </h3>
                <div className="mt-2 text-sm text-yellow-700">
                  <p className="mb-2">This token is shown for development purposes only:</p>
                  <div className="bg-white border border-yellow-300 rounded p-2 break-all font-mono text-xs">
                    {token}
                  </div>
                  <div className="mt-2 flex">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => copyToClipboard(token)}
                    >
                      Copy Token
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 space-y-3">
          <h3 className="text-lg font-medium text-gray-900">Actions</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button variant="secondary" className="justify-center">
              View Profile
            </Button>
            <Button variant="secondary" className="justify-center">
              Edit Settings
            </Button>
          </div>
          
          <div className="pt-4 border-t border-gray-200">
            <Button
              variant="danger"
              onClick={handleLogout}
              className="w-full justify-center"
            >
              Sign Out
            </Button>
          </div>
        </div>

      </div>
    </Layout>
  );
};

export default Dashboard;