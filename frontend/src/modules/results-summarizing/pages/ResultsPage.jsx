import { useState } from "react";
import Table from "../components/Table";
import SearchBar from "../components/SearchBar";

const mockResults = [
  { candidate_id: 1, firstName: "John", lastName: "Doe", email: "john.doe@example.com", totalScore: 85, examName: "Math Exam" },
  { candidate_id: 2, firstName: "Jane", lastName: "Smith", email: "jane.smith@example.com", totalScore: 78, examName: "Science Exam" },
  { candidate_id: 3, firstName: "Alice", lastName: "Johnson", email: "alice.johnson@example.com", totalScore: 92, examName: "History Exam" },
  { candidate_id: 4, firstName: "Bob", lastName: "Brown", email: "bob.brown@example.com", totalScore: 65, examName: "Math Exam" },
  { candidate_id: 5, firstName: "Charlie", lastName: "Davis", email: "charlie.davis@example.com", totalScore: 75, examName: "Literature Exam" },
  { candidate_id: 6, firstName: "David", lastName: "Williams", email: "david.williams@example.com", totalScore: 88, examName: "History Exam" },
  { candidate_id: 7, firstName: "Eve", lastName: "Martinez", email: "eve.martinez@example.com", totalScore: 65, examName: "Science Exam" },
  { candidate_id: 8, firstName: "Frank", lastName: "Hernandez", email: "frank.hernandez@example.com", totalScore: 72, examName: "Math Exam" },
  { candidate_id: 9, firstName: "Grace", lastName: "Lopez", email: "grace.lopez@example.com", totalScore: 90, examName: "Literature Exam" },
  { candidate_id: 10, firstName: "Hannah", lastName: "Gonzalez", email: "hannah.gonzalez@example.com", totalScore: 80, examName: "Science Exam" },
  { candidate_id: 11, firstName: "Isaac", lastName: "Wilson", email: "isaac.wilson@example.com", totalScore: 60, examName: "Math Exam" },
  { candidate_id: 12, firstName: "Jack", lastName: "Moore", email: "jack.moore@example.com", totalScore: 98, examName: "Literature Exam" },
  { candidate_id: 13, firstName: "Kathy", lastName: "Taylor", email: "kathy.taylor@example.com", totalScore: 55, examName: "Science Exam" },
  { candidate_id: 14, firstName: "Liam", lastName: "Anderson", email: "liam.anderson@example.com", totalScore: 85, examName: "History Exam" },
  { candidate_id: 15, firstName: "Mona", lastName: "Thomas", email: "mona.thomas@example.com", totalScore: 93, examName: "Math Exam" },
  { candidate_id: 16, firstName: "Nina", lastName: "Jackson", email: "nina.jackson@example.com", totalScore: 70, examName: "Literature Exam" },
  { candidate_id: 17, firstName: "Oscar", lastName: "White", email: "oscar.white@example.com", totalScore: 78, examName: "Science Exam" },
  { candidate_id: 18, firstName: "Paul", lastName: "Clark", email: "paul.clark@example.com", totalScore: 82, examName: "Math Exam" },
  { candidate_id: 19, firstName: "Quincy", lastName: "Rodriguez", email: "quincy.rodriguez@example.com", totalScore: 91, examName: "Literature Exam" },
  { candidate_id: 20, firstName: "Rita", lastName: "Lewis", email: "rita.lewis@example.com", totalScore: 67, examName: "History Exam" },
  { candidate_id: 21, firstName: "Steve", lastName: "Adams", email: "steve.adams@example.com", totalScore: 88, examName: "Math Exam" },
  { candidate_id: 22, firstName: "Tina", lastName: "Baker", email: "tina.baker@example.com", totalScore: 74, examName: "Literature Exam" },
  { candidate_id: 23, firstName: "Uma", lastName: "Campbell", email: "uma.campbell@example.com", totalScore: 92, examName: "History Exam" },
  { candidate_id: 24, firstName: "Vince", lastName: "Davis", email: "vince.davis@example.com", totalScore: 77, examName: "Math Exam" },
  { candidate_id: 25, firstName: "Wendy", lastName: "Evans", email: "wendy.evans@example.com", totalScore: 84, examName: "Science Exam" },
  { candidate_id: 26, firstName: "Xander", lastName: "Foster", email: "xander.foster@example.com", totalScore: 91, examName: "Literature Exam" },
  { candidate_id: 27, firstName: "Yara", lastName: "Gray", email: "yara.gray@example.com", totalScore: 82, examName: "History Exam" },
  { candidate_id: 28, firstName: "Zane", lastName: "Harris", email: "zane.harris@example.com", totalScore: 79, examName: "Math Exam" },
  { candidate_id: 29, firstName: "Abby", lastName: "Irwin", email: "abby.irwin@example.com", totalScore: 66, examName: "Science Exam" },
  { candidate_id: 30, firstName: "Ben", lastName: "Johnson", email: "ben.johnson@example.com", totalScore: 93, examName: "Literature Exam" },
  { candidate_id: 31, firstName: "Chloe", lastName: "King", email: "chloe.king@example.com", totalScore: 78, examName: "History Exam" },
  { candidate_id: 32, firstName: "Dylan", lastName: "Lee", email: "dylan.lee@example.com", totalScore: 85, examName: "Math Exam" },
  { candidate_id: 33, firstName: "Eva", lastName: "Morris", email: "eva.morris@example.com", totalScore: 95, examName: "Science Exam" },
  { candidate_id: 34, firstName: "Felix", lastName: "Nguyen", email: "felix.nguyen@example.com", totalScore: 81, examName: "Literature Exam" },
  { candidate_id: 35, firstName: "Grace", lastName: "O'Connor", email: "grace.oconnor@example.com", totalScore: 88, examName: "History Exam" },
  { candidate_id: 36, firstName: "Hugh", lastName: "Parker", email: "hugh.parker@example.com", totalScore: 79, examName: "Math Exam" },
  { candidate_id: 37, firstName: "Isla", lastName: "Quinn", email: "isla.quinn@example.com", totalScore: 92, examName: "Science Exam" },
  { candidate_id: 38, firstName: "Jack", lastName: "Reed", email: "jack.reed@example.com", totalScore: 83, examName: "Literature Exam" },
  { candidate_id: 39, firstName: "Kara", lastName: "Scott", email: "kara.scott@example.com", totalScore: 70, examName: "History Exam" },
  { candidate_id: 40, firstName: "Liam", lastName: "Taylor", email: "liam.taylor@example.com", totalScore: 86, examName: "Math Exam" },
];

export default function ResultsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [resultsPerPage, setResultsPerPage] = useState(5);

  const filteredResults = mockResults.filter(result =>
    result.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredResults.length / resultsPerPage);

  if (currentPage > totalPages && totalPages > 0) {
    setCurrentPage(totalPages);
  }

  const currentResults = filteredResults.slice(
    (currentPage - 1) * resultsPerPage,
    currentPage * resultsPerPage
  );

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleResultsPerPageChange = (e) => {
    setResultsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  const getPaginationItems = () => {
    const pages = [];
    const totalPageCount = totalPages;
    const current = currentPage;
    const siblingCount = 1; 
    const totalPageNumbers = siblingCount * 2 + 5; 

    if (totalPageCount <= totalPageNumbers) {
      for (let i = 1; i <= totalPageCount; i++) {
        pages.push(i);
      }
    } else {
      const leftSiblingIndex = Math.max(current - siblingCount, 2);
      const rightSiblingIndex = Math.min(current + siblingCount, totalPageCount - 1);

      const showLeftEllipsis = leftSiblingIndex > 2;
      const showRightEllipsis = rightSiblingIndex < totalPageCount - 1;

      pages.push(1);

      if (showLeftEllipsis) {
        pages.push("left-ellipsis");
      } else {
        for (let i = 2; i < leftSiblingIndex; i++) {
          pages.push(i);
        }
      }

      for (let i = leftSiblingIndex; i <= rightSiblingIndex; i++) {
        pages.push(i);
      }

      if (showRightEllipsis) {
        pages.push("right-ellipsis");
      } else {
        for (let i = rightSiblingIndex + 1; i < totalPageCount; i++) {
          pages.push(i);
        }
      }

      pages.push(totalPageCount);
    }

    return pages;
  };

  return (
    <div className="p-6">
        {/* Title */}
      <h1 className="text-3xl font-bold mb-9 text-center text-blue-600">Candidate Results</h1>

      {/* Search Bar */}
      <SearchBar searchQuery={searchQuery} handleSearchChange={handleSearchChange} />

      {/* Table showing results */}
      {filteredResults.length > 0 ? (
        <Table results={currentResults} />
      ) : (
        <p>No results found</p>
      )}

      {/* Pagination */}
      {filteredResults.length > 0 && (
        <div className="mt-4 flex justify-between items-center">
          <div className="flex items-center p-6">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
              className="px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-300"
            >
              Previous
            </button>

            <div className="flex gap-2 ml-4">
              {getPaginationItems().map((page, index) => {
                if (page === "left-ellipsis" || page === "right-ellipsis") {
                  return (
                    <span key={index} className="px-2 py-2 text-gray-500 select-none">
                      ...
                    </span>
                  );
                }
                return (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(page)}
                    className={`px-4 py-2 rounded ${
                      currentPage === page
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-blue-600"
                    }`}
                  >
                    {page}
                  </button>
                );
              })}
            </div>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
              className="px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-300 ml-4"
            >
              Next
            </button>
          </div>

          {/* Results per page selector */}
          <div className="p-6">
            <span className="mr-2">Results per page:</span>
            <select
              value={resultsPerPage}
              onChange={handleResultsPerPageChange}
              className="p-2 border rounded"
            >
              {[5, 10, 15, 20, 30].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
}
