package com.example.backend.moduleCandidateRegistration.repository;

import com.example.backend.moduleCandidateRegistration.model.Candidate;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CandidateRepository extends JpaRepository<Candidate, Long> {
    Optional<Candidate> findByEmail(String email);
}
