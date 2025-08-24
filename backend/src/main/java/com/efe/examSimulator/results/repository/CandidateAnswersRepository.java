package com.efe.examSimulator.results.repository;

import com.efe.examSimulator.results.model.CandidateAnswers;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CandidateAnswersRepository extends JpaRepository<CandidateAnswers, Long> {

    // fetch all answers for a candidate exam
    List<CandidateAnswers> findByCandidateExamId(Integer candidateExamId);

    // fetch section-wise aggregated score
    @Query(value = """
    SELECT s.section_name,
           SUM(
               CASE 
                   WHEN ca.is_correct = true THEN 
                        CASE 
                            WHEN ca.marks > 0 THEN ca.marks
                            ELSE q.marks
                        END
                   ELSE 0
               END
           ) AS score
    FROM Candidate_Answers ca
    JOIN Questions q ON ca.question_id = q.question_id
    JOIN Sections s ON q.section_id = s.section_id
    WHERE ca.candidate_exam_id = :candidateExamId
    GROUP BY s.section_name
    """, nativeQuery = true)
    List<Object[]> findSectionScores(@Param("candidateExamId") Integer candidateExamId);

}
