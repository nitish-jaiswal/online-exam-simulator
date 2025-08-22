// conduction/repository/CandidateExamQuestionRepository.java
package com.efe.examSimulator.exam.conduction.repository;

import com.efe.examSimulator.exam.conduction.entity.CandidateExamQuestion;
import com.efe.examSimulator.exam.conduction.entity.CandidateExamQuestionId;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CandidateExamQuestionRepository extends JpaRepository<CandidateExamQuestion, CandidateExamQuestionId> {
    List<CandidateExamQuestion> findByCandidateExam_CandidateExamId(Integer candidateExamId);
}
