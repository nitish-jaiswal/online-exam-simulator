package com.efe.examSimulator.exam.creation.service;

import com.efe.examSimulator.exam.creation.models.CandidateExam;
import com.efe.examSimulator.exam.creation.models.Exam;
import com.efe.examSimulator.exam.creation.repository.CandidateExamRepository;
import com.efe.examSimulator.moduleCandidateRegistration.model.Candidate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;


@Service
public class CandidateExamService {

    @Autowired
    private CandidateExamRepository candidateExamRepository;
    @Autowired
    private CandidateExamQuestionService candidateExamQuestionService;

    /**
     * Creates a CandidateExam record and links questions to it
     *
     * @param candidate the candidate who is being assigned the exam
     * @param exam      the exam being assigned
     */
    public void createCandidateExam(Candidate candidate, Exam exam) {
        // Get start time from the exam entity
        LocalDateTime startTime = exam.getStartTime();

        // If the start time is null, use the current time as default
        if (startTime == null) {
            startTime = LocalDateTime.now();
        }

        // Get end time from the exam entity
        LocalDateTime endTime = exam.getEndTime();

        // If the end time is null, calculate it based on the total time
        if (endTime == null) {
            endTime = startTime.plusMinutes(exam.getTotalTime()); // fallback logic
        }

        // Create the CandidateExam entity
        CandidateExam candidateExam = new CandidateExam(
                candidate,
                exam,
                startTime,   // Start time, either from the exam or default
                endTime,     // End time, either from the exam or calculated
                CandidateExam.ExamStatus.PENDING,  // Initial status
                null          // Total score is null initially
        );

        // Save the CandidateExam record
        candidateExamRepository.save(candidateExam);

        // Now assign questions for the exam
        candidateExamQuestionService.createCandidateExamQuestions(candidateExam);
    }
}


//@Service
//public class CandidateExamService {
//
//    @Autowired
//    private CandidateExamRepository candidateExamRepository;
//
//    /**
//     * Creates a CandidateExam record once the ExamAssignment is made
//     *
//     * @param candidate Candidate who is being assigned the exam
//     * @param exam      The exam being assigned
//     */
//    public void createCandidateExam(Candidate candidate, Exam exam) {
//        // Create a CandidateExam object with status PENDING
//        LocalDateTime startTime = exam.getStartTime();
//
//        if (startTime == null) {
//            startTime = LocalDateTime.now(); // Default to current time if startTime is not set
//        }
//        // Use the endTime directly from the Exam entity
//        LocalDateTime endTime = exam.getEndTime();
//
//        // If endTime is null, handle it (you could throw an exception or use startTime + totalTime, based on business rules)
//        if (endTime == null) {
//            endTime = startTime.plusMinutes(exam.getTotalTime()); // fallback logic
//        }
//
//        CandidateExam candidateExam = new CandidateExam(
//                candidate,
//                exam,
//                startTime, // Current time as the start time
//                endTime,  // end time is initially null
//                CandidateExam.ExamStatus.PENDING,  // Status is initially PENDING
//                null  // total score is calculated later
//        );
//
//        // Save the CandidateExam record
//        candidateExamRepository.save(candidateExam);
//    }
//}
