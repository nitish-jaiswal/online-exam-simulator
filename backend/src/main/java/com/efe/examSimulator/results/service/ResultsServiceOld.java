package com.efe.examSimulator.results.service;

import com.efe.examSimulator.results.dto.FetchResults;
import com.efe.examSimulator.results.projection.FetchResultsProjection;
import com.efe.examSimulator.results.repository.ResultsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ResultsServiceOld {

    @Autowired
    private ResultsRepository resultsRepository;

    public List<FetchResults> getAllResults() {
        List<FetchResultsProjection> projections = resultsRepository.fetchAllResults();

        return projections.stream()
                .map(p -> new FetchResults(
                        p.getCandidateId(),
                        p.getFirstName(),
                        p.getLastName(),
                        p.getEmail(),
                        p.getExamName(),
                        p.getTotalScore()))
                .collect(Collectors.toList());
    }
}
