package com.efe.examSimulator.results.controller;

import com.efe.examSimulator.results.dto.ExamBatchesDto;
import com.efe.examSimulator.results.dto.ExamResultsDto;
import com.efe.examSimulator.results.dto.FetchResults;
import com.efe.examSimulator.results.service.ExamBatchService;
import com.efe.examSimulator.results.service.ResultsService;
import com.efe.examSimulator.results.service.ResultsServiceOld;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class ResultsController {

    private final ResultsServiceOld resultsServiceOld;
    private final ResultsService resultsService;
    private final ExamBatchService examBatchService;

    public ResultsController(ResultsServiceOld resultsServiceOld,
                             ResultsService resultsService,
                             ExamBatchService examBatchService) {
        this.resultsServiceOld = resultsServiceOld;
        this.resultsService = resultsService;
        this.examBatchService = examBatchService;
    }

    @GetMapping("/exams")
    public List<FetchResults> fetchResults() {
        return resultsServiceOld.getAllResults();
    }

    @GetMapping("/exams/batches")
    public ResponseEntity<List<ExamBatchesDto>> getAllExamsGroupedByName() {
        return ResponseEntity.ok(examBatchService.getAllExamsGroupedByName());
    }

    @GetMapping("/exams/{examId}")
    public ExamResultsDto getResults(@PathVariable Integer examId) {
        return resultsService.getExamResults(examId);
    }

    // ✅ POST endpoint for frontend
    @PostMapping("/results")
    public ExamResultsDto getResultsByPost(@RequestBody Map<String, Integer> payload) {
        Integer examId = payload.get("examId");
        return resultsService.getExamResults(examId);
    }
}
