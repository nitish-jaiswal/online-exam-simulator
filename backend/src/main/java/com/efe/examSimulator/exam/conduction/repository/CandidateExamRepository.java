// conduction/repository/CandidateExamRepository.java
package com.efe.examSimulator.exam.conduction.repository;

import com.efe.examSimulator.exam.conduction.entity.CandidateExam;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CandidateExamRepository extends JpaRepository<CandidateExam, Integer> {
    Optional<CandidateExam> findByCandidate_CandidateId(Long candidateId);
}
