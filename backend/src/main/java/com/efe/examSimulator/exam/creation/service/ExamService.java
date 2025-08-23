package com.efe.examSimulator.exam.creation.service;

import com.efe.examSimulator.exam.creation.models.Exam;
import com.efe.examSimulator.exam.creation.repository.ExamRepository;
import com.efe.examSimulator.exam.creation.repository.ExamSectionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ExamService {

    @Autowired
    private ExamRepository examRepository;

    @Autowired
    private ExamSectionRepository examSectionRepository;

    // Create the exam and sections
    public Exam createExam(Exam exam) {
        // Save the exam first
        Exam savedExam = examRepository.save(exam);

        // Save the sections (each ExamSection is already associated with the exam)
        for (var examSection : exam.getExamSections()) {
            examSectionRepository.save(examSection);
        }

        return savedExam;
    }
}
