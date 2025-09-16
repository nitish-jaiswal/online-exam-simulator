import React, { useState, useEffect } from "react";

const ResultsPage = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // filters and pagination states
  const [searchQuery, setSearchQuery] = useState("");
  const [topFilter, setTopFilter] = useState(0);
  const [customTopFilter, setCustomTopFilter] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [resultsPerPage, setResultsPerPage] = useState(10);

  // Fetch results from API
  useEffect(() => {
    const fetchResults = async () => {
      try {
        const response = await fetch("http://localhost:8081/api/results");
        if (!response.ok) throw new Error("Failed to fetch results");
        const data = await response.json();
        setResults(data);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, []);

  // Filtering
  const filteredResults = results.filter((candidate) =>
    candidate.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredTopResults =
    topFilter > 0
      ? filteredResults.slice(0, topFilter)
      : customTopFilter > 0
      ? filteredResults.slice(0, customTopFilter)
      : filteredResults;

  // Pagination
  const totalPages = Math.ceil(filteredTopResults.length / resultsPerPage);
  const currentResults = filteredTopResults.slice(
    (currentPage - 1) * resultsPerPage,
    currentPage * resultsPerPage
  );

  const handlePageChange = (page) => setCurrentPage(page);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-10 text-center text-cyan-600">
        Candidate Results
      </h1>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 bg-cyan-50 p-4 rounded-lg shadow">
        {/* Search */}
        <input
          type="text"
          placeholder="Search by Candidate Email..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full sm:w-64 h-11 px-4 border border-cyan-300 rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-400 focus:outline-none"
        />

        {/* Top N */}
        <div className="flex items-center">
          <select
            value={topFilter === 0 ? "" : topFilter}
            onChange={(e) => {
              const value = e.target.value;
              setTopFilter(value === "custom" ? 0 : Number(value));
              setCustomTopFilter(0);
              setCurrentPage(1);
            }}
            className="h-11 px-3 border border-cyan-300 rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-400"
          >
            <option value="">All Results</option>
            {[5, 10, 15].map((num) => (
              <option key={num} value={num}>
                Top {num}
              </option>
            ))}
            <option value="custom">Custom</option>
          </select>

          {topFilter === 0 && (
            <input
              type="number"
              value={customTopFilter}
              onChange={(e) => setCustomTopFilter(Number(e.target.value))}
              placeholder="Enter number"
              className="ml-2 h-11 px-3 border border-cyan-300 rounded-lg shadow-sm w-24 focus:ring-2 focus:ring-cyan-400"
            />
          )}
        </div>
      </div>

      {/* Loading & Error */}
      {loading && <p>Loading results...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {/* Results Table */}
      {!loading && !error && currentResults.length > 0 ? (
        <table className="min-w-full table-auto border-collapse border border-gray-200 rounded-lg overflow-hidden shadow">
          <thead>
            <tr className="bg-cyan-100 text-cyan-800">
              <th className="border px-6 py-3 text-left">First Name</th>
              <th className="border px-6 py-3 text-left">Last Name</th>
              <th className="border px-6 py-3 text-left">Email</th>
              <th className="border px-6 py-3 text-left">Exam</th>
              <th className="border px-6 py-3 text-left">Total Score</th>
            </tr>
          </thead>
          <tbody>
            {currentResults.map((candidate) => (
              <tr key={candidate.candidateId} className="hover:bg-cyan-50">
                <td className="border px-6 py-3">{candidate.firstName}</td>
                <td className="border px-6 py-3">{candidate.lastName}</td>
                <td className="border px-6 py-3">{candidate.email}</td>
                <td className="border px-6 py-3">{candidate.examName}</td>
                <td className="border px-6 py-3">{candidate.totalScore}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        !loading && <p>No results found</p>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-4">
          {/* Results per page */}
          <div className="flex items-center">
            <label className="mr-2 text-sm font-medium">Per Page:</label>
            <select
              value={resultsPerPage}
              onChange={(e) => {
                setResultsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="h-10 px-3 border border-cyan-300 rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-400"
            >
              {[5, 10, 15, 20].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </div>

          {/* Pagination buttons */}
          <div className="flex items-center">
            <button
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
              className="px-4 py-2 mx-2 bg-cyan-600 text-white rounded disabled:bg-gray-300"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-4 py-2 mx-1 rounded ${
                  currentPage === page
                    ? "bg-cyan-600 text-white"
                    : "bg-gray-200 text-cyan-700"
                }`}
              >
                {page}
              </button>
            ))}
            <button
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
              className="px-4 py-2 mx-2 bg-cyan-600 text-white rounded disabled:bg-gray-300"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsPage;
