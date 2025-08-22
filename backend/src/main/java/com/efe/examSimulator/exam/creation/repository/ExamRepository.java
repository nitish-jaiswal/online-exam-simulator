package com.efe.examSimulator.exam.creation.repository;

import com.efe.examSimulator.exam.creation.models.Exam;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ExamRepository extends JpaRepository<Exam, Integer> {
}
