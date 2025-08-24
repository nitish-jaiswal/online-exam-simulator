// // src/services/mockData.js

// export const mockBatchResults = {
//   exam_name: "Science Exam",
//   max_score: 100,
//   sections: {
//     "Section 1": { max_score: 10 },
//     "Section 2": { max_score: 5 }
//   },
//   candidates: [
//     {
//       candidate_id: 1,
//       first_name: "John",
//       last_name: "Doe",
//       email: "john.doe@example.com",
//       section_scores: {
//         "Section 1": { score: 7 },
//         "Section 2": { score: 3 }      },
//       total_score: 10
//     },
//     {
//       candidate_id: 2,
//       first_name: "Jane",
//       last_name: "Smith",
//       email: "jane.smith@example.com",
//       section_scores: {
//         "Section 1": { score: 5 },
//         "Section 2": { score: 4 }
//       },
//       total_score: 9
//     }
//   ]
// };


// src/services/mockData.js

export const mockBatchResults = {
  exam_name: "Science Exam",
  max_score: 100,
  sections: {
    "Section 1": { max_score: 10 },
    "Section 2": { max_score: 5 },
    "Section 3": { max_score: 15 }  // Added Section 3 with a max score of 15
  },
  candidates: [
    {
      candidate_id: 1,
      first_name: "John",
      last_name: "Doe",
      email: "john.doe@example.com",
      section_scores: {
        "Section 1": { score: 7 },
        "Section 2": { score: 3 },
        "Section 3": { score: 12 }  // Added score for Section 3
      },
      total_score: 22  // Update total score after adding Section 3
    },
    {
      candidate_id: 2,
      first_name: "Jane",
      last_name: "Smith",
      email: "jane.smith@example.com",
      section_scores: {
        "Section 1": { score: 5 },
        "Section 2": { score: 4 },
        "Section 3": { score: 9 }  // Added score for Section 3
      },
      total_score: 18  // Update total score after adding Section 3
    }
  ]
};
