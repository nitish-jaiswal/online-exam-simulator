package com.efe.examSimulator.exam.creation.repository;

import com.efe.examSimulator.exam.creation.models.CandidateExam;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CandidateExamRepository extends JpaRepository<CandidateExam, Integer> {
//    Optional<CandidateExam> findByCandidate_CandidateId(Integer candidateId);
//    List<CandidateExam> findByCandidate_CandidateId(Long candidateId);

    // prefer active/in-progress exam if any
     List<CandidateExam> findByCandidate_CandidateIdAndStatus(Long candidateId, CandidateExam.ExamStatus status) ;


    // fallback: latest exam by start time
     Optional<CandidateExam> findTopByCandidate_CandidateIdOrderByStartTimeDesc(Long candidateId) ;
}


