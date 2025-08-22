// exam/creation/repository/ExamRepository.java
package com.efe.examSimulator.exam.conduction.repository;

import com.efe.examSimulator.exam.conduction.entity.R_Exam;
import org.springframework.data.jpa.repository.JpaRepository;

public interface R_ExamRepository extends JpaRepository<R_Exam, Integer> {
}
