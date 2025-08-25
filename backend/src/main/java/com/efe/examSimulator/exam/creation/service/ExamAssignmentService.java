package com.efe.examSimulator.exam.creation.service;


import com.efe.examSimulator.exam.creation.dto.ExamAssignmentRequest;
import com.efe.examSimulator.exam.creation.models.Exam;
import com.efe.examSimulator.exam.creation.models.ExamAssignment;
import com.efe.examSimulator.exam.creation.repository.ExamAssignmentRepository;
import com.efe.examSimulator.exam.creation.repository.ExamRepository;
import com.efe.examSimulator.moduleCandidateRegistration.model.Candidate;
import com.efe.examSimulator.moduleCandidateRegistration.repository.CandidateRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;


@Service
public class ExamAssignmentService {

    @Autowired
    private CandidateRepository candidateRepository;

    @Autowired
    private ExamRepository examRepository;

    @Autowired
    private ExamAssignmentRepository examAssignmentRepository;

    @Autowired
    private CandidateExamService candidateExamService;
    /**
     * Assigns an exam to a candidate
     *
     * @param request the ExamAssignmentRequest object containing candidateId and examId
     */
    public Integer assignExamToCandidate(ExamAssignmentRequest request) {
        // Fetch candidate by ID
        Candidate candidate = candidateRepository.findById(request.getCandidateId())
                .orElseThrow(() -> new RuntimeException("Candidate not found"));

        // Fetch exam by ID
        Exam exam = examRepository.findById(request.getExamId())
                .orElseThrow(() -> new RuntimeException("Exam not found"));

        // Create and save the ExamAssignment
        ExamAssignment examAssignment = new ExamAssignment(
                candidate,
                exam,
                LocalDateTime.now(),  // Assigned at the time of creation
                ExamAssignment.AssignmentStatus.Assigned
        );

        examAssignmentRepository.save(examAssignment);
        candidateExamService.createCandidateExam(candidate, exam);
        return examAssignment.getAssignmentId().intValue();

    }
}
