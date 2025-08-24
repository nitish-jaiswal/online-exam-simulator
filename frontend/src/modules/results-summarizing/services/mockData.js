// src/services/mockData.js

export const mockExams = [
  {
    exam_id: 6,
    exam_name: "Basic Aptitude Exam",
    description: "An exam to test Aptitude skills.",
    total_time: 120,
    batches: [
      {
        exam_id: 6,
        start_time: "2025-08-23T09:00:00",
        end_time: "2025-08-23T11:00:00"
      },
      {
        exam_id: 7,
        start_time: "2025-08-23T11:00:00",
        end_time: "2025-08-23T01:00:00"
      }
    ]
  },
  {
    exam_id: 8,
    exam_name: "Advanced Math Exam",
    description: "A higher level exam for math skills.",
    total_time: 150,
    batches: [
      {
        exam_id: 8,
        start_time: "2025-08-23T13:00:00",
        end_time: "2025-08-23T15:00:00"
      },
      {
        exam_id: 9,
        start_time: "2025-08-23T15:00:00",
        end_time: "2025-08-23T17:00:00"
      }
    ]
  }
];
