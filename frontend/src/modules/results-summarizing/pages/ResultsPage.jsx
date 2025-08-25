import React, { useState, useEffect } from "react";
import ExamDropdown from "../components/ExamDropdown";
import SearchBar from "../components/SearchBar";
import { fetchBatchResults, fetchExams } from "../services/examService";

const ResultsPage = () => {
  const [selectedExam, setSelectedExam] = useState(null);
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [results, setResults] = useState(null);  // State to store results
  const [loadingResults, setLoadingResults] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");  // Search query state
  const [topFilter, setTopFilter] = useState(0);  // Top N Results state
  const [customTopFilter, setCustomTopFilter] = useState(0);  // Custom input for Top N
  const [currentPage, setCurrentPage] = useState(1); // Track current page
  const [resultsPerPage, setResultsPerPage] = useState(10); // Results per page

  // Fetching exams
  useEffect(() => {
    const getExams = async () => {
      try {
        const examsData = await fetchExams();
        setExams(examsData);  // Set the exams data
      } catch (error) {
        setError("Failed to fetch exams");
      }
    };
    getExams();
  }, []);

  // Handle the exam selection
  const handleSelectExam = (exam) => {
    setSelectedExam(exam);
    setSelectedBatch(null);  // Reset batch when exam changes
    setResults(null);  // Reset results when exam changes
  };

  // Handle the batch selection
  const handleSelectBatch = async (event) => {
    const batchId = event.target.value;  // Get the selected batch's examId
    setSelectedBatch(batchId);  // Store the selected batch id
    setLoadingResults(true);
    setError(null);

    try {
      const data = await fetchBatchResults(batchId);  // Fetch results based on batch's examId
      setResults(data);  // Store results in state
    } catch (error) {
      setError("Failed to fetch results.");
    } finally {
      setLoadingResults(false);
    }
  };

  // Handle search change
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  // Handle Top N Filter Change
  const handleTopFilterChange = (e) => {
    const value = e.target.value;
    setTopFilter(value === "custom" ? 0 : value);
    setCustomTopFilter(0);  // Reset custom filter when a preset option is selected
  };

  // Handle Results Per Page Change
  const handleResultsPerPageChange = (e) => {
    setResultsPerPage(Number(e.target.value)); // Update results per page
    setCurrentPage(1); // Reset to the first page whenever results per page change
  };

  // Filter the results based on Top N selection or custom input
  const filteredResults = results
    ? results.candidates.filter((candidate) =>
        candidate.email.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const filteredTopResults =
    topFilter > 0
      ? filteredResults.slice(0, topFilter)  // Take top N results
      : topFilter === "custom" && customTopFilter > 0
      ? filteredResults.slice(0, customTopFilter)  // Custom number of results
      : filteredResults;  // Show all results if no filter is applied

  // Paginate the results
  const totalPages = Math.ceil(filteredTopResults.length / resultsPerPage);
  const currentResults = filteredTopResults.slice(
    (currentPage - 1) * resultsPerPage,
    currentPage * resultsPerPage
  );

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Pagination component
  const renderPagination = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }

    return (
      <div className="flex justify-center mt-4">
        <button
          disabled={currentPage === 1}
          onClick={() => handlePageChange(currentPage - 1)}
          className="px-4 py-2 mx-2 bg-cyan-600 text-white rounded disabled:bg-gray-300"
        >
          Previous
        </button>
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            className={`px-4 py-2 mx-2 rounded ${
              currentPage === page
                ? "bg-cyan-600 text-white"
                : "bg-gray-200 text-blue-600"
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
    );
  };

      return (
  <div className="p-6">
    {/* Title */}
    <h1 className="text-3xl font-bold mb-10 text-center text-cyan-600">
      Candidate Results
    </h1>

    {/* Filters Row */}
    <div className="flex flex-wrap items-center justify-between gap-4 mb-6 bg-cyan-50 p-4 rounded-lg shadow">
      
      {/* Left group: Search */}
      <div className="flex-1 max-w-xs">
        <input
          type="text"
          placeholder="Search by Candidate..."
          value={searchQuery}
          onChange={handleSearchChange}
          className="w-full h-11 px-4 border border-cyan-300 rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-400 focus:outline-none"
        />
      </div>

      {/* Middle group: Exam + Batch */}
      <div className="flex items-center gap-3">
        {/* Exam Dropdown */}
        <ExamDropdown
          onSelectExam={handleSelectExam}
          className="h-11 px-3 border border-cyan-300 rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-400"
        />

        {/* Batch Dropdown */}
        <select
          onChange={handleSelectBatch}
          disabled={!selectedExam}
          className="h-11 px-3 border border-cyan-300 rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-400"
        >
          <option value="">Select a Batch</option>
          {selectedExam?.batches.map((batch) => (
            <option key={batch.examId} value={batch.examId}>
              {`${batch.startTime} - ${batch.endTime}`}
            </option>
          ))}
        </select>
      </div>

      {/* Right group: Top N Filter */}
      <div className="flex items-center ml-auto">
        <select
          id="topFilter"
          value={topFilter === 0 ? "" : topFilter}
          onChange={handleTopFilterChange}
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

        {topFilter === "custom" && (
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

    {/* Loading/Error */}
    {loadingResults && <p>Loading results...</p>}
    {error && <p className="text-red-600">{error}</p>}

    {/* Results Table */}
    {currentResults.length > 0 ? (
      <table className="min-w-full table-auto border-collapse border border-gray-200 rounded-lg overflow-hidden shadow">
        <thead>
          <tr className="bg-cyan-100 text-cyan-800">
            <th className="border px-6 py-3 text-left">First Name</th>
            <th className="border px-6 py-3 text-left">Last Name</th>
            <th className="border px-6 py-3 text-left">Email</th>
            {results &&
              Object.keys(results.sections).map((section, idx) => (
                <th key={idx} className="border px-6 py-3 text-left">
                  {section}
                </th>
              ))}
            <th className="border px-6 py-3 text-left">Total Score</th>
          </tr>
        </thead>
        <tbody>
          {currentResults.map((candidate) => (
            <tr key={candidate.candidateId} className="hover:bg-cyan-50">
              <td className="border px-6 py-3">{candidate.firstName}</td>
              <td className="border px-6 py-3">{candidate.lastName}</td>
              <td className="border px-6 py-3">{candidate.email}</td>
              {Object.keys(results.sections).map((section) => (
                <td key={section} className="border px-6 py-3">
                  {candidate.sectionScores[section]?.score || 0}
                </td>
              ))}
              <td className="border px-6 py-3">{candidate.totalScore}</td>
            </tr>
          ))}
        </tbody>
      </table>
    ) : (
      <p>No results found</p>
    )}

    {/* Pagination & Per Page */}
    <div className="flex justify-between items-center mt-4">
      {/* Per Page bottom-left */}
      <div className="flex items-center">
        <label className="mr-2 text-sm font-medium">Per Page:</label>
        <select
          value={resultsPerPage}
          onChange={handleResultsPerPageChange}
          className="h-10 px-3 border border-cyan-300 rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-400"
        >
          {[5, 10, 15, 20].map((num) => (
            <option key={num} value={num}>
              {num}
            </option>
          ))}
        </select>
      </div>

      {/* Pagination bottom-right */}
      {renderPagination()}
    </div>
  </div>
);



};

export default ResultsPage;






//works till filtering top n
// import React, { useState, useEffect } from "react";
// import ExamDropdown from "../components/ExamDropdown";
// import SearchBar from "../components/SearchBar";
// import { fetchBatchResults, fetchExams } from "../services/examService";

// const ResultsPage = () => {
//   const [selectedExam, setSelectedExam] = useState(null);
//   const [selectedBatch, setSelectedBatch] = useState(null);
//   const [results, setResults] = useState(null);  // State to store results
//   const [loadingResults, setLoadingResults] = useState(false);
//   const [error, setError] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");  // Search query state
//   const [topFilter, setTopFilter] = useState(0);  // Top N Results state
//   const [customTopFilter, setCustomTopFilter] = useState(0);  // Custom input for Top N

//   // Fetching exams
//   useEffect(() => {
//     const getExams = async () => {
//       try {
//         const examsData = await fetchExams();
//         setExams(examsData);  // Set the exams data
//       } catch (error) {
//         setError("Failed to fetch exams");
//       }
//     };
//     getExams();
//   }, []);

//   // Handle the exam selection
//   const handleSelectExam = (exam) => {
//     setSelectedExam(exam);
//     setSelectedBatch(null);  // Reset batch when exam changes
//     setResults(null);  // Reset results when exam changes
//   };

//   // Handle the batch selection
//   const handleSelectBatch = async (event) => {
//     const batchId = event.target.value;  // Get the selected batch's examId
//     setSelectedBatch(batchId);  // Store the selected batch id
//     setLoadingResults(true);
//     setError(null);

//     try {
//       const data = await fetchBatchResults(batchId);  // Fetch results based on batch's examId
//       setResults(data);  // Store results in state
//     } catch (error) {
//       setError("Failed to fetch results.");
//     } finally {
//       setLoadingResults(false);
//     }
//   };

//   // Handle search change
//   const handleSearchChange = (e) => {
//     setSearchQuery(e.target.value);
//   };

//   // Handle Top N Filter Change
//   const handleTopFilterChange = (e) => {
//     const value = e.target.value;
//     setTopFilter(value === "custom" ? 0 : value);
//     setCustomTopFilter(0);  // Reset custom filter when a preset option is selected
//   };

//   // Filter the results based on Top N selection or custom input
//   const filteredResults = results
//     ? results.candidates.filter((candidate) =>
//         candidate.email.toLowerCase().includes(searchQuery.toLowerCase())
//       )
//     : [];

//   const filteredTopResults =
//     topFilter > 0
//       ? filteredResults.slice(0, topFilter)  // Take top N results
//       : topFilter === "custom" && customTopFilter > 0
//       ? filteredResults.slice(0, customTopFilter)  // Custom number of results
//       : filteredResults;  // Show all results if no filter is applied

//   return (
//     <div className="p-6">
//       <h1 className="text-3xl font-bold mb-9 text-center text-blue-600">Candidate Results</h1>

//       {/* Exam Dropdown */}
//       <ExamDropdown onSelectExam={handleSelectExam} />

//       {/* Batch Dropdown */}
//       {selectedExam && (
//         <div>
//           <h2>Choose a Batch for {selectedExam.examName}</h2>
//           <select onChange={handleSelectBatch} disabled={!selectedExam}>
//             <option value="">Select a Batch</option>
//             {selectedExam.batches.map((batch) => (
//               <option key={batch.examId} value={batch.examId}>
//                 {`${batch.startTime} - ${batch.endTime}`}
//               </option>
//             ))}
//           </select>
//         </div>
//       )}

//       {/* Top N Filter */}
//       <div className="flex items-center p-6">
//         <label htmlFor="topFilter" className="mr-2 text-sm font-medium">
//           {topFilter === "custom"
//             ? `Top ${customTopFilter} Results`
//             : topFilter > 0
//             ? `Top ${topFilter} Results`
//             : "Results"}
//         </label>

//         <select
//           id="topFilter"
//           value={topFilter === 0 ? "" : topFilter}
//           onChange={handleTopFilterChange}
//           className="p-2 border rounded"
//         >
//           <option value="">All Results</option>
//           {[5, 10, 15].map((num) => (
//             <option key={num} value={num}>
//               Top {num}
//             </option>
//           ))}
//           <option value="custom">Custom Number</option>
//         </select>

//         {topFilter === "custom" && (
//           <input
//             type="number"
//             value={customTopFilter}
//             onChange={(e) => setCustomTopFilter(Number(e.target.value))}
//             placeholder="Enter custom number"
//             className="ml-4 p-2 border rounded"
//           />
//         )}
//       </div>

//       {/* Search Bar */}
//       <SearchBar searchQuery={searchQuery} handleSearchChange={handleSearchChange} />

//       {/* Show loading state */}
//       {loadingResults && <p>Loading results...</p>}

//       {/* Show error state */}
//       {error && <p>{error}</p>}

//       {/* Show results in table */}
//       {filteredTopResults.length > 0 ? (
//         <table className="min-w-full table-auto border-collapse border border-gray-200">
//           <thead>
//             <tr className="bg-blue-100">
//               <th className="border px-6 py-3 text-left text-sm font-medium text-gray-700">First Name</th>
//               <th className="border px-6 py-3 text-left text-sm font-medium text-gray-700">Last Name</th>
//               <th className="border px-6 py-3 text-left text-sm font-medium text-gray-700">Email</th>
//               {/* Add dynamic columns for sections */}
//               {results && Object.keys(results.sections).map((section, idx) => (
//                 <th key={idx} className="border px-6 py-3 text-left text-sm font-medium text-gray-700">{section}</th>
//               ))}
//               <th className="border px-6 py-3 text-left text-sm font-medium text-gray-700">Total Score</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredTopResults.map((candidate) => (
//               <tr key={candidate.candidateId} className="hover:bg-gray-50">
//                 <td className="border px-6 py-3 text-sm font-medium text-gray-700">{candidate.firstName}</td>
//                 <td className="border px-6 py-3 text-sm font-medium text-gray-700">{candidate.lastName}</td>
//                 <td className="border px-6 py-3 text-sm font-medium text-gray-700">{candidate.email}</td>
//                 {/* Display section scores */}
//                 {Object.keys(results.sections).map((section) => (
//                   <td key={section} className="border px-6 py-3 text-sm font-medium text-gray-700">
//                     {candidate.sectionScores[section]?.score || 0}
//                   </td>
//                 ))}
//                 <td className="border px-6 py-3 text-sm font-medium text-gray-700">{candidate.totalScore}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       ) : (
//         <p>No results found</p>
//       )}
//     </div>
//   );
// };

// export default ResultsPage;




// import React, { useState } from "react";
// import ExamDropdown from "../components/ExamDropdown";
// import { fetchBatchResults } from "../services/examService";

// const ResultsPage = () => {
//   const [selectedExam, setSelectedExam] = useState(null);
//   const [selectedBatch, setSelectedBatch] = useState(null);
//   const [results, setResults] = useState(null);  // State to store results
//   const [loadingResults, setLoadingResults] = useState(false);
//   const [error, setError] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");  // State to handle search query


//   const handleSelectExam = (exam) => {
//     setSelectedExam(exam);  // Set the selected exam
//     setSelectedBatch(null);  // Reset batch when exam changes
//     setResults(null);  // Reset results when exam changes
//   };

//   const handleSelectBatch = async (event) => {
//     const batchId = event.target.value;  // Get the selected batch's examId

//     setSelectedBatch(batchId);  // Store the selected batch id
//     setLoadingResults(true);
//     setError(null);

//     try {
//       const data = await fetchBatchResults(batchId);  // Fetch results based on batch's examId
//       setResults(data);  // Store results in state
//     } catch (error) {
//       setError("Failed to fetch results.");
//     } finally {
//       setLoadingResults(false);
//     }
//   };

//   // Handle search query change
//   const handleSearchChange = (e) => {
//     setSearchQuery(e.target.value);  // Update search query
//   };

//   // Filter results based on the search query
//   const filteredResults = results
//     ? results.candidates.filter(candidate =>
//         candidate.email.toLowerCase().includes(searchQuery.toLowerCase())  // Filter by email
//       )
//     : [];


//   return (
//     <div>
//       <h1>Results Summary</h1>

//       {/* Include the SearchBar component */}
//       <SearchBar searchQuery={searchQuery} handleSearchChange={handleSearchChange} />

//       <ExamDropdown onSelectExam={handleSelectExam} />

//       {selectedExam && (
//         <div>
//           <h2>Choose a Batch for {selectedExam.examName}</h2>
//           <select onChange={handleSelectBatch} disabled={!selectedExam}>
//             <option value="">Select a Batch</option>
//             {selectedExam.batches.map((batch) => (
//               <option key={batch.examId} value={batch.examId}>
//                 {`${batch.startTime} - ${batch.endTime}`}
//               </option>
//             ))}
//           </select>
//         </div>
//       )}

//       {/* Show selected batch
//       {selectedBatch && <p>You have selected Batch: {selectedBatch}</p>} */}

//       {/* Show loading state */}
//       {loadingResults && <p>Loading results...</p>}

//       {/* Show error state */}
//       {error && <p>{error}</p>}

//       {/* Show results in table */}
//       {results && (
//         <table>
//           <thead>
//             <tr>
//               <th>First Name</th>
//               <th>Last Name</th>
//               <th>Email</th>
//               {/* Add dynamic columns for sections */}
//               {Object.keys(results.sections).map((section, idx) => (
//                 <th key={idx}>{section}</th>
//               ))}
//               <th>Total Score</th>
//             </tr>
//           </thead>
//           <tbody>
//             {results.candidates.map((candidate) => (
//               <tr key={candidate.candidateId}>
//                 <td>{candidate.firstName}</td>
//                 <td>{candidate.lastName}</td>
//                 <td>{candidate.email}</td>
//                 {/* Display section scores */}
//                 {Object.keys(results.sections).map((section) => (
//                   <td key={section}>
//                     {candidate.sectionScores[section]?.score || 0}
//                   </td>
//                 ))}
//                 <td>{candidate.totalScore}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// };

// export default ResultsPage;



// //works with mock
// import React, { useState } from "react";
// import ExamDropdown from "../components/ExamDropdown";
// import { fetchBatchResults } from "../services/examService";

// const ResultsPage = () => {
//   const [selectedExam, setSelectedExam] = useState(null);
//   const [selectedBatch, setSelectedBatch] = useState(null);
//   const [results, setResults] = useState(null);  // State to store results
//   const [loadingResults, setLoadingResults] = useState(false);
//   const [error, setError] = useState(null);

//   const handleSelectExam = (exam) => {
//     setSelectedExam(exam);  // Set the selected exam
//     setSelectedBatch(null);  // Reset batch when exam changes
//     setResults(null);  // Reset results when exam changes
//   };

//   const handleSelectBatch = async (event) => {
//     const batchId = event.target.value;  // Get the selected batch's exam_id

//     setSelectedBatch(batchId);  // Store the selected batch id
//     setLoadingResults(true);
//     setError(null);

//     try {
//       const data = await fetchBatchResults(batchId);  // Fetch results based on batch's exam_id
//       setResults(data);  // Store results in state
//     } catch (error) {
//       setError("Failed to fetch results.");
//     } finally {
//       setLoadingResults(false);
//     }
//   };

//   return (
//     <div>
//       <h1>Results Summary</h1>
//       <ExamDropdown onSelectExam={handleSelectExam} />

//       {selectedExam && (
//         <div>
//           <h2>Choose a Batch for {selectedExam.exam_name}</h2>
//           <select onChange={handleSelectBatch} disabled={!selectedExam}>
//             <option value="">Select a Batch</option>
//             {selectedExam.batches.map((batch) => (
//               <option key={batch.exam_id} value={batch.exam_id}>
//                 {`${batch.start_time} - ${batch.end_time}`}
//               </option>
//             ))}
//           </select>
//         </div>
//       )}

//       {/* Show selected batch */}
//       {selectedBatch && <p>You have selected Batch: {selectedBatch}</p>}

//       {/* Show loading state */}
//       {loadingResults && <p>Loading results...</p>}

//       {/* Show error state */}
//       {error && <p>{error}</p>}

//       {/* Show results in table */}
//       {results && (
//         <table>
//           <thead>
//             <tr>
//               <th>First Name</th>
//               <th>Last Name</th>
//               <th>Email</th>
//               {/* Add dynamic columns for sections */}
//               {Object.keys(results.sections).map((section, idx) => (
//                 <th key={idx}>{section}</th>
//               ))}
//               <th>Total Score</th>
//             </tr>
//           </thead>
//           <tbody>
//             {results.candidates.map((candidate) => (
//               <tr key={candidate.candidate_id}>
//                 <td>{candidate.first_name}</td>
//                 <td>{candidate.last_name}</td>
//                 <td>{candidate.email}</td>
//                 {/* Display section scores */}
//                 {Object.keys(results.sections).map((section) => (
//                   <td key={section}>
//                     {candidate.section_scores[section]?.score || 0}
//                   </td>
//                 ))}
//                 <td>{candidate.total_score}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// };

// export default ResultsPage;




//real data
// import React, { useState } from "react";
// import ExamDropdown from "../components/ExamDropdown";
// import { fetchBatchResults } from "../services/examService";

// const ResultsPage = () => {
//   const [selectedExam, setSelectedExam] = useState(null);
//   const [selectedBatch, setSelectedBatch] = useState(null);
//   const [results, setResults] = useState(null); // State to store results
//   const [loadingResults, setLoadingResults] = useState(false);
//   const [error, setError] = useState(null);

//   const handleSelectExam = (exam) => {
//     setSelectedExam(exam);
//     setSelectedBatch(null); // Reset batch when exam changes
//     setResults(null); // Reset results when exam changes
//   };

//   const handleSelectBatch = async (event) => {
//     const batchId = event.target.value; // Get the selected batch's exam_id

//     setSelectedBatch(batchId); // Store the selected batch id
//     setLoadingResults(true);
//     setError(null);

//     try {
//       const data = await fetchBatchResults(batchId); // Fetch results based on batch's exam_id
//       setResults(data); // Store results in state
//     } catch (error) {
//       setError("Failed to fetch results.");
//     } finally {
//       setLoadingResults(false);
//     }
//   };

//   return (
//     <div>
//       <h1>Results Summary</h1>
//       <ExamDropdown onSelectExam={handleSelectExam} />

//       {selectedExam && (
//         <div>
//           <h2>Choose a Batch for {selectedExam.exam_name}</h2>
//           <select onChange={handleSelectBatch} disabled={!selectedExam}>
//             <option value="">Select a Batch</option>
//             {selectedExam.batches.map((batch) => (
//               <option key={batch.exam_id} value={batch.exam_id}>
//                 {`${batch.start_time} - ${batch.end_time}`}
//               </option>
//             ))}
//           </select>
//         </div>
//       )}

//       {/* Show selected batch */}
//       {selectedBatch && <p>You have selected Batch: {selectedBatch}</p>}

//       {/* Show loading state */}
//       {loadingResults && <p>Loading results...</p>}

//       {/* Show error state */}
//       {error && <p>{error}</p>}

//       {/* Show results in table */}
//       {results && (
//         <table>
//           <thead>
//             <tr>
//               <th>First Name</th>
//               <th>Last Name</th>
//               <th>Email</th>
//               {/* Add dynamic columns for sections */}
//               {Object.keys(results.sections).map((section, idx) => (
//                 <th key={idx}>{section}</th>
//               ))}
//               <th>Total Score</th>
//             </tr>
//           </thead>
//           <tbody>
//             {results.candidates.map((candidate) => (
//               <tr key={candidate.candidate_id}>
//                 <td>{candidate.first_name}</td>
//                 <td>{candidate.last_name}</td>
//                 <td>{candidate.email}</td>
//                 {/* Display section scores */}
//                 {Object.keys(results.sections).map((section) => (
//                   <td key={section}>
//                     {candidate.section_scores[section]?.score || 0}
//                   </td>
//                 ))}
//                 <td>{candidate.total_score}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// };

// export default ResultsPage;





// //Working version till dropdown selection functionality
// import React, { useState } from "react";
// import ExamDropdown from "../components/ExamDropdown";

// const ResultsPage = () => {
//   const [selectedExam, setSelectedExam] = useState(null);
//   const [selectedBatch, setSelectedBatch] = useState(null);

//   const handleSelectExam = (exam) => {
//     setSelectedExam(exam);  // Set the selected exam
//     setSelectedBatch(null);  // Reset the batch selection when exam changes
//   };

//   const handleSelectBatch = (event) => {
//     setSelectedBatch(event.target.value);
//   };

//   return (
//     <div>
//       <h1>Results Summary</h1>
      
//       <ExamDropdown onSelectExam={handleSelectExam} />

//       {selectedExam && (
//         <div>
//           <h2>Choose a Batch for {selectedExam.exam_name}</h2>
//           <select onChange={handleSelectBatch} disabled={!selectedExam}>
//             <option value="">Select a Batch</option>
//             {selectedExam.batches && selectedExam.batches.map((batch) => (
//               <option key={batch.exam_id} value={batch.exam_id}>
//                 {`${batch.start_time} - ${batch.end_time}`}
//               </option>
//             ))}
//           </select>
//         </div>
//       )}

//       {/* Show selected batch */}
//       {selectedBatch && <p>You have selected Batch: {selectedBatch}</p>}
//     </div>
//   );
// };

// export default ResultsPage;



//Old Working Results Page without Batch
// import { useState, useEffect } from "react";
// import Table from "../components/Table";
// import SearchBar from "../components/SearchBar";

// import { getResults } from "../services/resultsService";


// export default function ResultsPage() {
//   const [searchQuery, setSearchQuery] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [resultsPerPage, setResultsPerPage] = useState(5);
//   const [results, setResults] = useState([]); 
//   const [loading, setLoading] = useState(true); 
//   const [error, setError] = useState(null); 
//   const [topFilter, setTopFilter] = useState(0);  
//   const [customTopFilter, setCustomTopFilter] = useState(0);  


//   useEffect(() => {
//     const fetchResults = async () => {
//       try {
//         const data = await getResults(); 
//         setResults(data); 
//       } catch (error) {
//         setError("Failed to fetch results");  
//       } finally {
//         setLoading(false);  
//       }
//     };

//     fetchResults();
//   }, []);

//   const filteredResults = results.filter(result =>
//     result.email.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   const sortedResults = filteredResults.sort((a, b) => b.totalScore - a.totalScore);

//   const numberToDisplay = topFilter > 0 ? topFilter : customTopFilter > 0 ? customTopFilter : filteredResults.length;


//   const topResults = sortedResults.slice(0, numberToDisplay);

//   // const totalPages = Math.ceil(filteredResults.length / resultsPerPage);

//   const totalPages = Math.ceil(topResults.length / resultsPerPage);


//   if (currentPage > totalPages && totalPages > 0) {
//     setCurrentPage(totalPages);
//   }

//   // const currentResults = filteredResults.slice(
//   //   (currentPage - 1) * resultsPerPage,
//   //   currentPage * resultsPerPage
//   // );

//   const currentResults = topResults.slice(
//   (currentPage - 1) * resultsPerPage,
//   currentPage * resultsPerPage
// );


//   const handleSearchChange = (e) => {
//     setSearchQuery(e.target.value);
//     setCurrentPage(1);
//   };

//   const handleResultsPerPageChange = (e) => {
//     setResultsPerPage(Number(e.target.value));
//     setCurrentPage(1);
//   };

//   const getPaginationItems = () => {
//     const pages = [];
//     const totalPageCount = totalPages;
//     const current = currentPage;
//     const siblingCount = 1;
//     const totalPageNumbers = siblingCount * 2 + 5;

//     if (totalPageCount <= totalPageNumbers) {
//       for (let i = 1; i <= totalPageCount; i++) {
//         pages.push(i);
//       }
//     } else {
//       const leftSiblingIndex = Math.max(current - siblingCount, 2);
//       const rightSiblingIndex = Math.min(current + siblingCount, totalPageCount - 1);

//       const showLeftEllipsis = leftSiblingIndex > 2;
//       const showRightEllipsis = rightSiblingIndex < totalPageCount - 1;

//       pages.push(1);

//       if (showLeftEllipsis) {
//         pages.push("left-ellipsis");
//       } else {
//         for (let i = 2; i < leftSiblingIndex; i++) {
//           pages.push(i);
//         }
//       }

//       for (let i = leftSiblingIndex; i <= rightSiblingIndex; i++) {
//         pages.push(i);
//       }

//       if (showRightEllipsis) {
//         pages.push("right-ellipsis");
//       } else {
//         for (let i = rightSiblingIndex + 1; i < totalPageCount; i++) {
//           pages.push(i);
//         }
//       }

//       pages.push(totalPageCount);
//     }

//     return pages;
//   };

//   if (loading) {
//     return <div>Loading...</div>;
//   }

//   if (error) {
//     return <div>{error}</div>;
//   }

//   return (
//     <div className="p-6">
//       {/* Title */}
//       <h1 className="text-3xl font-bold mb-9 text-center text-blue-600">Candidate Results</h1>

//       {/* Search Bar */}
//       <SearchBar searchQuery={searchQuery} handleSearchChange={handleSearchChange} />

//     <div className="flex items-center p-6">
//   {/* <label htmlFor="topFilter" className="mr-2 text-sm font-medium">Top N Results:</label> */}
//   <label htmlFor="topFilter" className="mr-2 text-sm font-medium">
//   {topFilter === "custom" 
//     ? `Top ${customTopFilter} Results`
//     : topFilter > 0 
//     ? `Top ${topFilter} Results` 
//     : "Results"}
// </label>

//   <select
//     id="topFilter"
//     value={topFilter === 0 ? '' : topFilter}
//     onChange={(e) => {
//       const value = e.target.value;
//       setTopFilter(value === '' ? 0 : value);
//       setCustomTopFilter(0); 
//     }}
//     className="p-2 border rounded"
//   >
//     <option value="">All Results</option>
//     {[5, 10, 15].map((num) => (
//       <option key={num} value={num}>
//         Top {num}
//       </option>
//     ))}
//     <option value="custom">Custom Number</option>
//   </select>

//   {/* Render input field only when "Custom Number" is selected */}
//   {topFilter === "custom" && (
//     <input
//       type="number"
//       value={customTopFilter}
//       onChange={(e) => setCustomTopFilter(Number(e.target.value))}
//       placeholder="Enter custom number"
//       className="ml-4 p-2 border rounded"
//     />
//   )}
// </div>


//       {/* Table showing results */}
//       {filteredResults.length > 0 ? (
//         <Table results={currentResults} />
//       ) : (
//         <p>No results found</p>
//       )}

//       {/* Pagination */}
//       {filteredResults.length > 0 && (
//         <div className="mt-4 flex justify-between items-center">
//           <div className="flex items-center p-6">
//             <button
//               disabled={currentPage === 1}
//               onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
//               className="px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-300"
//             >
//               Previous
//             </button>

//             <div className="flex gap-2 ml-4">
//               {getPaginationItems().map((page, index) => {
//                 if (page === "left-ellipsis" || page === "right-ellipsis") {
//                   return (
//                     <span key={index} className="px-2 py-2 text-gray-500 select-none">
//                       ...
//                     </span>
//                   );
//                 }
//                 return (
//                   <button
//                     key={index}
//                     onClick={() => setCurrentPage(page)}
//                     className={`px-4 py-2 rounded ${
//                       currentPage === page
//                         ? "bg-blue-600 text-white"
//                         : "bg-gray-100 text-blue-600"
//                     }`}
//                   >
//                     {page}
//                   </button>
//                 );
//               })}
//             </div>

//             <button
//               disabled={currentPage === totalPages}
//               onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
//               className="px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-300 ml-4"
//             >
//               Next
//             </button>
//           </div>

//           {/* Results per page selector */}
//           <div className="p-6">
//             <span className="mr-2">Results per page:</span>
//             <select
//               value={resultsPerPage}
//               onChange={handleResultsPerPageChange}
//               className="p-2 border rounded"
//             >
//               {[5, 10, 15, 20, 30].map((num) => (
//                 <option key={num} value={num}>
//                   {num}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
