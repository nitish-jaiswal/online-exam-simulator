// conduction/controller/ExamConductionController.java
package com.efe.examSimulator.exam.conduction.controller;

import com.efe.examSimulator.exam.conduction.dto.*;
import com.efe.examSimulator.exam.conduction.service.ExamConductionService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/")
@CrossOrigin(origins = "*")
public class ExamConductionController {

    private final ExamConductionService service;

    public ExamConductionController(ExamConductionService service) {
        this.service = service;
    }

    @GetMapping("/{candidateId}/exam")
    public ResponseEntity<ExamResponseDto> getExam(@PathVariable Long candidateId) {
        return ResponseEntity.ok(service.getExamForCandidate(Math.toIntExact(candidateId)));
    }

    @PutMapping("/{candidateExamId}/exam")
    public ResponseEntity<Void> updateExamStatus(@PathVariable Integer candidateExamId,
                                                 @RequestBody ExamStatusUpdateDto dto) {
        service.updateExamStatus(candidateExamId, dto);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{candidateExamId}/questions")
    public ResponseEntity<List<QuestionResponseDto>> getQuestions(@PathVariable Integer candidateExamId) {
        return ResponseEntity.ok(service.getQuestions(candidateExamId));
    }
}

