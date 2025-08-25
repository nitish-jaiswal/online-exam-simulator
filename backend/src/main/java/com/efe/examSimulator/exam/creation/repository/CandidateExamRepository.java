package com.efe.examSimulator.exam.creation.repository;

import com.efe.examSimulator.exam.creation.models.CandidateExam;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CandidateExamRepository extends JpaRepository<CandidateExam, Integer> {
    Optional<CandidateExam> findByCandidate_CandidateId(Integer candidateId);
}
