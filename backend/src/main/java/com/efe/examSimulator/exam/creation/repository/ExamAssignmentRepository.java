package com.efe.examSimulator.exam.creation.repository;

import com.efe.examSimulator.exam.creation.models.ExamAssignment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ExamAssignmentRepository extends JpaRepository<ExamAssignment, Integer> {
}
