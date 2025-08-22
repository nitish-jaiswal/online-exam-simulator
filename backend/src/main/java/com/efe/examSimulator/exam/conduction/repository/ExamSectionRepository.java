// exam/creation/repository/ExamSectionRepository.java
package com.efe.examSimulator.exam.conduction.repository;

import com.efe.examSimulator.exam.conduction.entity.ExamSection;
import com.efe.examSimulator.exam.conduction.entity.ExamSectionId;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ExamSectionRepository extends JpaRepository<ExamSection, ExamSectionId> {
    List<ExamSection> findByExam_ExamId(Integer examId);
}
