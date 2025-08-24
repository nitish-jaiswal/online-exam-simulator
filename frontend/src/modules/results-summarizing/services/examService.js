// import axios from "axios";

// // Define your API URL (adjust it according to your backend URL)
// const API_URL = "/api/exams/batches";  // Adjust if needed

// export const fetchExams = async () => {
//   try {
//     const response = await axios.get(API_URL);
//     return response.data;  // Returns an array of exams
//   } catch (error) {
//     console.error("Error fetching exams:", error);
//     throw error;
//   }
// };


// // src/services/examService.js

// import { mockExams } from "./mockData";

// export const fetchExams = async () => {
//   try {
//     // Simulate fetching data by returning the mock data
//     return mockExams;
//   } catch (error) {
//     console.error("Error fetching exams:", error);
//     throw error;
//   }
// };


// src/services/examService.js
export const fetchExams = async () => {
  try {
    const response = await fetch("http://localhost:8080/api/exams/batches");
    if (!response.ok) throw new Error("Failed to fetch exams");

    const examsData = await response.json();
    return examsData;  // Return the fetched exams data
  } catch (error) {
    console.error("Error fetching exams:", error);
    throw error;
  }
};

// src/services/examService.js
export const fetchBatchResults = async (exam_id) => {
  try {
    const response = await fetch("http://localhost:8080/api/results", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ examId: exam_id })
    });

    if (!response.ok) throw new Error("Failed to fetch batch results");

    const resultsData = await response.json();
    return resultsData;  // Return the results data
  } catch (error) {
    console.error("Error fetching batch results:", error);
    throw error;
  }
};



// // Simulating fetching data from the backend (mock data for now)
// export const fetchBatchResults = async (exam_id) => {
//   try {
//     // Simulate a POST request to fetch results by batch exam_id
//     const response = await axios.post("/api/results", { exam_id });
//     return response.data; // Return the results data
//   } catch (error) {
//     console.error("Error fetching batch results:", error);
//     throw error; // Throw error to be handled in the calling component
//   }
// }


// import { mockBatchResults } from "./mockBatchResults";
// // Simulate fetching results data
// export const fetchBatchResults = async (exam_id) => {
//   // Simulating a delay, similar to an API request
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve(mockBatchResults);  // Return the mock data after 1 second
//     }, 1000);
//   });
// };


