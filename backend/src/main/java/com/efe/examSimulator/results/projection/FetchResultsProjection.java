package com.efe.examSimulator.results.projection;

public interface FetchResultsProjection {
    Integer getCandidateId(); // candidate_id
    String getFirstName();
    String getLastName();
    String getEmail();
    String getExamName();
    Integer getTotalScore();
}
