// conduction/repository/CandidateExamQuestionRepository.java
package com.efe.examSimulator.exam.conduction.repository;

import com.efe.examSimulator.exam.conduction.entity.R_CandidateExamQuestion;
import com.efe.examSimulator.exam.conduction.entity.R_CandidateExamQuestionId;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface R_CandidateExamQuestionRepository extends JpaRepository<R_CandidateExamQuestion, R_CandidateExamQuestionId> {
    List<R_CandidateExamQuestion> findByCandidateExam_CandidateExamId(Integer candidateExamId);
}
