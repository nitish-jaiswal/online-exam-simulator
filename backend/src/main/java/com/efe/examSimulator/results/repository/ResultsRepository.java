package com.efe.examSimulator.results.repository;

import com.efe.examSimulator.results.model.Results;
import com.efe.examSimulator.results.projection.FetchResultsProjection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ResultsRepository extends JpaRepository<Results, Long> {

    @Query(value = """
        SELECT 
            c.candidate_id AS candidateId,
            c.first_name AS firstName,
            c.last_name AS lastName,
            c.email AS email,
            e.exam_name AS examName,
            r.total_score AS totalScore
        FROM Exam_Results r
        JOIN Candidate_Exams ce ON r.candidate_exam_id = ce.candidate_exam_id
        JOIN Candidates c ON ce.candidate_id = c.candidate_id
        JOIN Exams e ON ce.exam_id = e.exam_id
        """, nativeQuery = true)
    List<FetchResultsProjection> fetchAllResults();
}
