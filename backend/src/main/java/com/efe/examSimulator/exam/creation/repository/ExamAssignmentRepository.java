package com.efe.examSimulator.exam.creation.repository;

import com.efe.examSimulator.exam.creation.models.ExamAssignment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ExamAssignmentRepository extends JpaRepository<ExamAssignment, Integer> {
    Optional<ExamAssignment> findByCandidate_CandidateIdAndExam_ExamId(Integer candidateId, Integer examId);
    Optional<ExamAssignment> findByExam_ExamIdAndCandidate_CandidateId(Integer examId, Integer candidateId);


}
