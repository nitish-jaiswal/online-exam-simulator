import React, { useState } from "react";
import ExamDropdown from "../components/ExamDropdown";
import { fetchBatchResults } from "../services/examService";

const ResultsPage = () => {
  const [selectedExam, setSelectedExam] = useState(null);
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [results, setResults] = useState(null);  // State to store results
  const [loadingResults, setLoadingResults] = useState(false);
  const [error, setError] = useState(null);

  const handleSelectExam = (exam) => {
    setSelectedExam(exam);  // Set the selected exam
    setSelectedBatch(null);  // Reset batch when exam changes
    setResults(null);  // Reset results when exam changes
  };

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

  return (
    <div>
      <h1>Results Summary</h1>
      <ExamDropdown onSelectExam={handleSelectExam} />

      {selectedExam && (
        <div>
          <h2>Choose a Batch for {selectedExam.examName}</h2>
          <select onChange={handleSelectBatch} disabled={!selectedExam}>
            <option value="">Select a Batch</option>
            {selectedExam.batches.map((batch) => (
              <option key={batch.examId} value={batch.examId}>
                {`${batch.startTime} - ${batch.endTime}`}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Show selected batch */}
      {selectedBatch && <p>You have selected Batch: {selectedBatch}</p>}

      {/* Show loading state */}
      {loadingResults && <p>Loading results...</p>}

      {/* Show error state */}
      {error && <p>{error}</p>}

      {/* Show results in table */}
      {results && (
        <table>
          <thead>
            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              {/* Add dynamic columns for sections */}
              {Object.keys(results.sections).map((section, idx) => (
                <th key={idx}>{section}</th>
              ))}
              <th>Total Score</th>
            </tr>
          </thead>
          <tbody>
            {results.candidates.map((candidate) => (
              <tr key={candidate.candidateId}>
                <td>{candidate.firstName}</td>
                <td>{candidate.lastName}</td>
                <td>{candidate.email}</td>
                {/* Display section scores */}
                {Object.keys(results.sections).map((section) => (
                  <td key={section}>
                    {candidate.sectionScores[section]?.score || 0}
                  </td>
                ))}
                <td>{candidate.totalScore}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ResultsPage;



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
