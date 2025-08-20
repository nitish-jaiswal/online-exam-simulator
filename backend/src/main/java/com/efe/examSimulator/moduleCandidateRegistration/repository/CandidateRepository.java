package com.efe.examSimulator.moduleCandidateRegistration.repository;

import com.efe.examSimulator.moduleCandidateRegistration.model.Candidate;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CandidateRepository extends JpaRepository<Candidate, Long> {
    Optional<Candidate> findByEmail(String email);
}
