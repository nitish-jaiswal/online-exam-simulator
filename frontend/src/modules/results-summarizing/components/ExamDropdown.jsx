import React, { useEffect, useState } from "react";
import { fetchExams } from "../services/examService";

const ExamDropdown = ({ onSelectExam }) => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getExams = async () => {
      try {
        const examsData = await fetchExams();
        setExams(examsData);  // Directly store the exams without filtering
      } catch (error) {
        setError("Failed to fetch exams");
      } finally {
        setLoading(false);
      }
    };

    getExams();
  }, []);

  const handleExamChange = (event) => {
    const selectedExam = exams.find((exam) => exam.examName === event.target.value);
    onSelectExam(selectedExam); // Pass the selected exam object to parent
  };

  return (
    <div>
      {loading && <p>Loading exams...</p>}
      {error && <p>{error}</p>}
      <select onChange={handleExamChange} disabled={loading} className="h-11 px-3 border border-cyan-300 rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-400">
        <option value="">Select an Exam</option>
        {exams.map((exam) => (
          <option key={exam.examId} value={exam.examName}>
            {exam.examName}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ExamDropdown;
































// import React, { useEffect, useState } from "react";
// import { fetchExams } from "../services/examService";

// const ExamDropdown = ({ onSelectExam }) => {
//   const [exams, setExams] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Fetch exams on component mount
//   useEffect(() => {
//     const getExams = async () => {
//       try {
//         const examsData = await fetchExams();
//         // Filter exams to get unique exam names
//         const uniqueExams = Array.from(
//           new Map(examsData.map((exam) => [exam.exam_name, exam])).values()
//         );
//         setExams(uniqueExams);
//       } catch (error) {
//         setError("Failed to fetch exams");
//       } finally {
//         setLoading(false);
//       }
//     };

//     getExams();
//   }, []);

//   const handleExamChange = (event) => {
//     const selectedExam = exams.find((exam) => exam.exam_name === event.target.value);
//     onSelectExam(selectedExam); // Pass the selected exam object to parent
//   };

//   return (
//     <div>
//       {loading && <p>Loading exams...</p>}
//       {error && <p>{error}</p>}
//       <select onChange={handleExamChange} disabled={loading}>
//         <option value="">Select an Exam</option>
//         {exams.map((exam) => (
//           <option key={exam.exam_id} value={exam.exam_name}>
//             {exam.exam_name}
//           </option>
//         ))}
//       </select>
//     </div>
//   );
// };

// export default ExamDropdown;



