package com.efe.examSimulator.results.controller;
import com.efe.examSimulator.results.projection.FetchResultsProjection;
import com.efe.examSimulator.results.dto.FetchResults;
import com.efe.examSimulator.results.service.ResultsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/results")
@CrossOrigin(origins = "*")
public class ResultsController {

    @Autowired
    private ResultsService resultsService;

    @GetMapping
    public List<FetchResults> fetchResults() {
        return resultsService.getAllResults();
    }

}
