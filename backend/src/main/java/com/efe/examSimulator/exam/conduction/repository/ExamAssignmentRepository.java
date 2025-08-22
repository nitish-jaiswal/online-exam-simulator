// exam/creation/repository/ExamAssignmentRepository.java
package com.efe.examSimulator.exam.conduction.repository;

import com.efe.examSimulator.exam.conduction.entity.ExamAssignment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ExamAssignmentRepository extends JpaRepository<ExamAssignment, Integer> {
    Optional<ExamAssignment> findByCandidate_CandidateIdAndExam_ExamId(Long candidateId, Integer examId);
}
