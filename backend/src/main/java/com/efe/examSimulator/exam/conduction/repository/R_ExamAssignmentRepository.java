// exam/creation/repository/ExamAssignmentRepository.java
package com.efe.examSimulator.exam.conduction.repository;

import com.efe.examSimulator.exam.conduction.entity.R_ExamAssignment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface R_ExamAssignmentRepository extends JpaRepository<R_ExamAssignment, Integer> {
    Optional<R_ExamAssignment> findByCandidate_CandidateIdAndExam_ExamId(Long candidateId, Integer examId);
}
