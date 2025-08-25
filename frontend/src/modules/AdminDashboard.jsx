import React from "react";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-white font-sans flex items-center justify-center px-4">
      <div className="w-full max-w-4xl">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-cyan-50 text-cyan-700 mb-3">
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
            Admin Dashboard
          </h1>
          <p className="mt-2 text-gray-700">
            Manage questions, exams, and review results.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            to="/exam/adminregister"
            className="bg-white border border-gray-200 rounded-lg shadow-sm p-5 hover:shadow transition-shadow focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-cyan-50 text-cyan-700 flex items-center justify-center mb-3">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z" />
                </svg>
              </div>
              <div className="text-lg font-semibold text-gray-900">
                Add Admin
              </div>
              <div className="text-sm text-gray-700 mt-1">
                Register a new system administrator.
              </div>
              <span className="mt-4 inline-flex items-center justify-center bg-cyan-600 hover:bg-cyan-700 text-white font-medium px-4 py-2 rounded-md transition-colors">
                Register
              </span>
            </div>
          </Link>

          <Link
            to="/question-bank"
            className="bg-white border border-gray-200 rounded-lg shadow-sm p-5 hover:shadow transition-shadow focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-cyan-50 text-cyan-700 flex items-center justify-center mb-3">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M4 5a2 2 0 012-2h9a2 2 0 012 2v14l-4-2-4 2V5H6v14H4V5z" />
                </svg>
              </div>
              <div className="text-lg font-semibold text-gray-900">
                Question Bank
              </div>
              <div className="text-sm text-gray-700 mt-1">
                Create and manage questions and sections.
              </div>
              <span className="mt-4 inline-flex items-center justify-center bg-cyan-600 hover:bg-cyan-700 text-white font-medium px-4 py-2 rounded-md transition-colors">
                Open
              </span>
            </div>
          </Link>

          <Link
            to="/exam/create"
            className="bg-white border border-gray-200 rounded-lg shadow-sm p-5 hover:shadow transition-shadow focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-cyan-50 text-cyan-700 flex items-center justify-center mb-3">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M4 6a2 2 0 012-2h7l5 5v9a2 2 0 01-2 2H6a2 2 0 01-2-2V6z" />
                </svg>
              </div>
              <div className="text-lg font-semibold text-gray-900">Exam</div>
              <div className="text-sm text-gray-700 mt-1">
                Create exams and assign candidates.
              </div>
              <span className="mt-4 inline-flex items-center justify-center bg-cyan-600 hover:bg-cyan-700 text-white font-medium px-4 py-2 rounded-md transition-colors">
                Open
              </span>
            </div>
          </Link>

          <Link
            to="/results-summarizing"
            className="bg-white border border-gray-200 rounded-lg shadow-sm p-5 hover:shadow transition-shadow focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-cyan-50 text-cyan-700 flex items-center justify-center mb-3">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M4 13h4v7H4v-7zm6-4h4v11h-4V9zm6-6h4v17h-4V3z" />
                </svg>
              </div>
              <div className="text-lg font-semibold text-gray-900">
                Results Summary
              </div>
              <div className="text-sm text-gray-700 mt-1">
                Review submissions and performance.
              </div>
              <span className="mt-4 inline-flex items-center justify-center bg-cyan-600 hover:bg-cyan-700 text-white font-medium px-4 py-2 rounded-md transition-colors">
                Open
              </span>
            </div>
          </Link>
        </div>

        <div className="text-center text-xs text-gray-500 mt-6">
          SMART – System for Monitoring, Assessment, Reporting & Testing
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
