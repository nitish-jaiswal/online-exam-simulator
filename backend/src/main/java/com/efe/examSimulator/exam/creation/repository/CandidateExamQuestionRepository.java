package com.efe.examSimulator.exam.creation.repository;

import com.efe.examSimulator.exam.creation.models.CandidateExamQuestion;
import com.efe.examSimulator.exam.creation.models.CandidateExamQuestionId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CandidateExamQuestionRepository extends JpaRepository<CandidateExamQuestion, CandidateExamQuestionId> {
    List<CandidateExamQuestion> findByCandidateExam_CandidateExamId(Integer candidateExamId);

}
