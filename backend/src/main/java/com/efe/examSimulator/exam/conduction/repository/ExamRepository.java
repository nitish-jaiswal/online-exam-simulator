// exam/creation/repository/ExamRepository.java
package com.efe.examSimulator.exam.conduction.repository;

import com.efe.examSimulator.exam.conduction.entity.Exam;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ExamRepository extends JpaRepository<Exam, Integer> {
}
