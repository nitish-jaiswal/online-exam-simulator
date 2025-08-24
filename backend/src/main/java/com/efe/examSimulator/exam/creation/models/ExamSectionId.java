package com.efe.examSimulator.exam.creation.models;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

import java.io.Serializable;

import java.util.Objects;

@Embeddable
public class ExamSectionId implements Serializable {

    @Column(name = "exam_id")
    private Integer examId;

    @Column(name = "section_id")
    private Integer sectionId;

    // Default constructor
    public ExamSectionId() {}

    // Constructor with fields
    public ExamSectionId(Integer examId, Integer sectionId) {
        this.examId = examId;
        this.sectionId = sectionId;
    }

    // Getters and setters
    public Integer getExamId() {
        return examId;
    }

    public void setExamId(Integer examId) {
        this.examId = examId;
    }

    public Integer getSectionId() {
        return sectionId;
    }

    public void setSectionId(Integer sectionId) {
        this.sectionId = sectionId;
    }

    // equals() method: Two ExamSectionId objects are equal if both the examId and sectionId are the same
    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        ExamSectionId that = (ExamSectionId) o;
        return Objects.equals(examId, that.examId) &&
                Objects.equals(sectionId, that.sectionId);
    }

    // hashCode() method: Generates a unique hash code based on examId and sectionId
    @Override
    public int hashCode() {
        return Objects.hash(examId, sectionId);
    }

    // Optional: toString() method for better debugging/printout of the object
    @Override
    public String toString() {
        return "ExamSectionId{" +
                "examId=" + examId +
                ", sectionId=" + sectionId +
                '}';
    }
}

