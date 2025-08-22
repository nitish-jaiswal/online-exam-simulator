// conduction/controller/ExamConductionController.java
package com.efe.examSimulator.exam.conduction.controller;

import com.efe.examSimulator.exam.conduction.dto.*;
import com.efe.examSimulator.exam.conduction.service.R_ExamConductionService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/")
@CrossOrigin(origins = "*")
public class R_ExamConductionController {

    private final R_ExamConductionService service;

    public R_ExamConductionController(R_ExamConductionService service) {
        this.service = service;
    }

    @GetMapping("/{candidateId}/exam")
    public ResponseEntity<R_ExamResponseDto> getExam(@PathVariable Long candidateId) {
        return ResponseEntity.ok(service.getExamForCandidate(Math.toIntExact(candidateId)));
    }

    @PutMapping("/{candidateExamId}/exam")
    public ResponseEntity<Void> updateExamStatus(@PathVariable Integer candidateExamId,
                                                 @RequestBody R_ExamStatusUpdateDto dto) {
        service.updateExamStatus(candidateExamId, dto);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{candidateExamId}/questions")
    public ResponseEntity<List<R_QuestionResponseDto>> getQuestions(@PathVariable Integer candidateExamId) {
        return ResponseEntity.ok(service.getQuestions(candidateExamId));
    }
}
