// conduction/repository/CandidateExamRepository.java
package com.efe.examSimulator.exam.conduction.repository;

import com.efe.examSimulator.exam.conduction.entity.R_CandidateExam;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface R_CandidateExamRepository extends JpaRepository<R_CandidateExam, Integer> {
    Optional<R_CandidateExam> findByCandidate_CandidateId(Long candidateId);
}
