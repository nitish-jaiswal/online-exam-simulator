// exam/creation/repository/ExamSectionRepository.java
package com.efe.examSimulator.exam.conduction.repository;

import com.efe.examSimulator.exam.conduction.entity.R_ExamSection;
import com.efe.examSimulator.exam.conduction.entity.R_ExamSectionId;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface R_ExamSectionRepository extends JpaRepository<R_ExamSection, R_ExamSectionId> {
    List<R_ExamSection> findByExam_ExamId(Integer examId);
}
