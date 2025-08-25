import React from "react";
import { Link } from "react-router-dom";

const WelcomePage = () => {
  return (
    <div className="min-h-screen bg-white font-sans flex items-center justify-center px-4">
      <div className="w-full max-w-4xl">
        {/* Header Card */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-cyan-50 text-cyan-700 mb-4">
            <svg
              className="w-7 h-7"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2a9.99 9.99 0 00-8.94 5.78 1 1 0 00.45 1.31l7 3.89V21a1 1 0 001.55.84l3.5-2.33a1 1 0 00.45-.84v-4.51l4.4-2.44a1 1 0 00.45-1.31A9.99 9.99 0 0012 2z" />
            </svg>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-cyan-700">
            SMART – System for Monitoring, Assessment, Reporting & Testing
          </h1>
          <p className="mt-2 text-gray-700">
            Welcome to SMART. Choose a portal to continue.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Candidate Card */}
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-5">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-cyan-50 text-cyan-700 flex items-center justify-center">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 12a5 5 0 10-5-5 5 5 0 005 5zm0 2c-4 0-8 2-8 6a1 1 0 001 1h14a1 1 0 001-1c0-4-4-6-8-6z" />
                </svg>
              </div>
              <div className="min-w-0">
                <h2 className="text-lg font-semibold text-gray-900">
                  Candidate Portal
                </h2>
                <p className="text-sm text-gray-700 mt-1">
                  Access assigned exams, attempt tests, and view submissions.
                </p>
              </div>
            </div>
            <div className="mt-4">
              <Link
                to="/registration/login"
                className="inline-flex w-full items-center justify-center bg-cyan-600 hover:bg-cyan-700 text-white font-medium px-5 py-2.5 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                Candidate Login
              </Link>
              <div className="text-center mt-2">
                <Link
                  to="/registration/register"
                  className="text-sm font-medium text-cyan-700 hover:text-cyan-800 focus:outline-none focus:underline"
                >
                  New here? Create an account
                </Link>
              </div>
            </div>
          </div>

          {/* Admin Card */}
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-5">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-cyan-50 text-cyan-700 flex items-center justify-center">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2a3 3 0 00-3 3v1H7a3 3 0 00-3 3v2h16V9a3 3 0 00-3-3h-2V5a3 3 0 00-3-3zM4 13v4a3 3 0 003 3h10a3 3 0 003-3v-4z" />
                </svg>
              </div>
              <div className="min-w-0">
                <h2 className="text-lg font-semibold text-gray-900">
                  Admin Portal
                </h2>
                <p className="text-sm text-gray-700 mt-1">
                  Create exams, manage sections, and assign candidates.
                </p>
              </div>
            </div>
            <div className="mt-4">
              <Link
                to="/exam/login"
                className="inline-flex w-full items-center justify-center bg-cyan-600 hover:bg-cyan-700 text-white font-medium px-5 py-2.5 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                Admin Login
              </Link>
              {/* <div className="text-center mt-2">
                <Link
                  to="/exam/login"
                  className="text-sm font-medium text-cyan-700 hover:text-cyan-800 focus:outline-none focus:underline"
                >
                  Create an admin account
                </Link>
              </div> */}
            </div>
          </div>
        </div>

        {/* Footer note */}
        <div className="text-center text-xs text-gray-500 mt-6">
          Secure access for authorized users only.
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
