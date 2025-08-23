package com.efe.examSimulator.exam.creation.models;

import com.efe.examSimulator.questionbank.entity.Section;
import jakarta.persistence.*;

@Entity
@Table(name = "Exam_Sections")
public class ExamSection {

    @EmbeddedId
    private ExamSectionId id;

    @ManyToOne
    @MapsId("examId")
    @JoinColumn(name = "exam_id")
    private Exam exam;

    @ManyToOne
    @MapsId("sectionId")
    @JoinColumn(name = "section_id")
    private Section section;

    @Column(name = "questions_count", nullable = false)
    private Integer questionsCount;  // The number of questions in this section for the exam

    // Getters and setters
    public ExamSection() {}

    // Constructor with arguments
    public ExamSection(Exam exam, Section section, Integer questionsCount) {
        this.exam = exam;
        this.section = section;
        this.questionsCount = questionsCount;
    }

    public ExamSectionId getId() {
        return id;
    }

    public void setId(ExamSectionId id) {
        this.id = id;
    }

    public Exam getExam() {
        return exam;
    }

    public void setExam(Exam exam) {
        this.exam = exam;
    }

    public Section getSection() {
        return section;
    }

    public void setSection(Section section) {
        this.section = section;
    }

    public Integer getQuestionsCount() {
        return questionsCount;
    }

    public void setQuestionsCount(Integer questionsCount) {
        this.questionsCount = questionsCount;
    }
}
