import { useState } from "react";
import Table from "../components/Table";
import SearchBar from "../components/SearchBar";

const mockResults = [
  { candidate_id: 1, first_name: "John", last_name: "Doe", email: "john.doe@example.com", total_score: 85, exam_name: "Math Exam" },
  { candidate_id: 2, first_name: "Jane", last_name: "Smith", email: "jane.smith@example.com", total_score: 78, exam_name: "Science Exam" },
  { candidate_id: 3, first_name: "Alice", last_name: "Johnson", email: "alice.johnson@example.com", total_score: 92, exam_name: "History Exam" },
  { candidate_id: 4, first_name: "Bob", last_name: "Brown", email: "bob.brown@example.com", total_score: 65, exam_name: "Math Exam" },
  { candidate_id: 5, first_name: "Charlie", last_name: "Davis", email: "charlie.davis@example.com", total_score: 75, exam_name: "Literature Exam" },
  { candidate_id: 6, first_name: "David", last_name: "Williams", email: "david.williams@example.com", total_score: 88, exam_name: "History Exam" },
  { candidate_id: 7, first_name: "Eve", last_name: "Martinez", email: "eve.martinez@example.com", total_score: 65, exam_name: "Science Exam" },
  { candidate_id: 8, first_name: "Frank", last_name: "Hernandez", email: "frank.hernandez@example.com", total_score: 72, exam_name: "Math Exam" },
  { candidate_id: 9, first_name: "Grace", last_name: "Lopez", email: "grace.lopez@example.com", total_score: 90, exam_name: "Literature Exam" },
  { candidate_id: 10, first_name: "Hannah", last_name: "Gonzalez", email: "hannah.gonzalez@example.com", total_score: 80, exam_name: "Science Exam" },
  { candidate_id: 11, first_name: "Isaac", last_name: "Wilson", email: "isaac.wilson@example.com", total_score: 60, exam_name: "Math Exam" },
  { candidate_id: 12, first_name: "Jack", last_name: "Moore", email: "jack.moore@example.com", total_score: 98, exam_name: "Literature Exam" },
  { candidate_id: 13, first_name: "Kathy", last_name: "Taylor", email: "kathy.taylor@example.com", total_score: 55, exam_name: "Science Exam" },
  { candidate_id: 14, first_name: "Liam", last_name: "Anderson", email: "liam.anderson@example.com", total_score: 85, exam_name: "History Exam" },
  { candidate_id: 15, first_name: "Mona", last_name: "Thomas", email: "mona.thomas@example.com", total_score: 93, exam_name: "Math Exam" },
  { candidate_id: 16, first_name: "Nina", last_name: "Jackson", email: "nina.jackson@example.com", total_score: 70, exam_name: "Literature Exam" },
  { candidate_id: 17, first_name: "Oscar", last_name: "White", email: "oscar.white@example.com", total_score: 78, exam_name: "Science Exam" },
  { candidate_id: 18, first_name: "Paul", last_name: "Clark", email: "paul.clark@example.com", total_score: 82, exam_name: "Math Exam" },
  { candidate_id: 19, first_name: "Quincy", last_name: "Rodriguez", email: "quincy.rodriguez@example.com", total_score: 91, exam_name: "Literature Exam" },
  { candidate_id: 20, first_name: "Rita", last_name: "Lewis", email: "rita.lewis@example.com", total_score: 67, exam_name: "History Exam" },
  { candidate_id: 21, first_name: "Steve", last_name: "Adams", email: "steve.adams@example.com", total_score: 88, exam_name: "Math Exam" },
  { candidate_id: 22, first_name: "Tina", last_name: "Baker", email: "tina.baker@example.com", total_score: 74, exam_name: "Literature Exam" },
  { candidate_id: 23, first_name: "Uma", last_name: "Campbell", email: "uma.campbell@example.com", total_score: 92, exam_name: "History Exam" },
  { candidate_id: 24, first_name: "Vince", last_name: "Davis", email: "vince.davis@example.com", total_score: 77, exam_name: "Math Exam" },
  { candidate_id: 25, first_name: "Wendy", last_name: "Evans", email: "wendy.evans@example.com", total_score: 84, exam_name: "Science Exam" },
  { candidate_id: 26, first_name: "Xander", last_name: "Foster", email: "xander.foster@example.com", total_score: 91, exam_name: "Literature Exam" },
  { candidate_id: 27, first_name: "Yara", last_name: "Gray", email: "yara.gray@example.com", total_score: 82, exam_name: "History Exam" },
  { candidate_id: 28, first_name: "Zane", last_name: "Harris", email: "zane.harris@example.com", total_score: 79, exam_name: "Math Exam" },
  { candidate_id: 29, first_name: "Abby", last_name: "Irwin", email: "abby.irwin@example.com", total_score: 66, exam_name: "Science Exam" },
  { candidate_id: 30, first_name: "Ben", last_name: "Johnson", email: "ben.johnson@example.com", total_score: 93, exam_name: "Literature Exam" },
  { candidate_id: 31, first_name: "Chloe", last_name: "King", email: "chloe.king@example.com", total_score: 78, exam_name: "History Exam" },
  { candidate_id: 32, first_name: "Dylan", last_name: "Lee", email: "dylan.lee@example.com", total_score: 85, exam_name: "Math Exam" },
  { candidate_id: 33, first_name: "Eva", last_name: "Morris", email: "eva.morris@example.com", total_score: 95, exam_name: "Science Exam" },
  { candidate_id: 34, first_name: "Felix", last_name: "Nguyen", email: "felix.nguyen@example.com", total_score: 81, exam_name: "Literature Exam" },
  { candidate_id: 35, first_name: "Grace", last_name: "O'Connor", email: "grace.oconnor@example.com", total_score: 88, exam_name: "History Exam" },
  { candidate_id: 36, first_name: "Hugh", last_name: "Parker", email: "hugh.parker@example.com", total_score: 79, exam_name: "Math Exam" },
  { candidate_id: 37, first_name: "Isla", last_name: "Quinn", email: "isla.quinn@example.com", total_score: 92, exam_name: "Science Exam" },
  { candidate_id: 38, first_name: "Jack", last_name: "Reed", email: "jack.reed@example.com", total_score: 83, exam_name: "Literature Exam" },
  { candidate_id: 39, first_name: "Kara", last_name: "Scott", email: "kara.scott@example.com", total_score: 70, exam_name: "History Exam" },
  { candidate_id: 40, first_name: "Liam", last_name: "Taylor", email: "liam.taylor@example.com", total_score: 86, exam_name: "Math Exam" },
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
    <div>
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
          <div className="flex items-center">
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
          <div>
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
