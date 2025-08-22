package com.efe.examSimulator.exam.creation.controller;

import com.efe.examSimulator.exam.creation.dto.ExamAssignmentRequest;
import com.efe.examSimulator.exam.creation.service.ExamAssignmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;



@RestController
@RequestMapping("/api/v1/exams")
public class ExamAssignmentController {

    @Autowired
    private ExamAssignmentService examAssignmentService;

    /**
     * Endpoint to assign an exam to a candidate
     *
     * @param request ExamAssignmentRequest containing candidateId and examId
     * @return ResponseEntity with success message
     */
    @PostMapping("/assign")
    public ResponseEntity<String> assignExam(@RequestBody ExamAssignmentRequest request) {
        // Call the service layer method
        examAssignmentService.assignExamToCandidate(request);

        // Return the response message
        return ResponseEntity.ok("Exam assigned and Candidate exam created successfully.");
    }
}

