package com.efe.examSimulator.exam.creation.repository;

import com.efe.examSimulator.exam.creation.models.ExamSection;
import com.efe.examSimulator.exam.creation.models.ExamSectionId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExamSectionRepository extends JpaRepository<ExamSection, ExamSectionId> {
    List<ExamSection> findByExam_ExamId(Integer examId);

}
