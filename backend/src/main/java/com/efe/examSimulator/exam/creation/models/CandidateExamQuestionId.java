package com.efe.examSimulator.exam.creation.models;

import jakarta.persistence.Embeddable;

import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class CandidateExamQuestionId implements Serializable {

    private Integer candidateExamId;
    private Integer questionId;
    private Integer sectionId;

    // Default constructor
    public CandidateExamQuestionId() {}

    public CandidateExamQuestionId(Integer candidateExamId, Integer questionId, Integer sectionId) {
        this.candidateExamId = candidateExamId;
        this.questionId = questionId;
        this.sectionId = sectionId;
    }

    // Getters and Setters
    public Integer getCandidateExamId() {
        return candidateExamId;
    }

    public void setCandidateExamId(Integer candidateExamId) {
        this.candidateExamId = candidateExamId;
    }

    public Integer getQuestionId() {
        return questionId;
    }

    public void setQuestionId(Integer questionId) {
        this.questionId = questionId;
    }

    public Integer getSectionId() {
        return sectionId;
    }

    public void setSectionId(Integer sectionId) {
        this.sectionId = sectionId;
    }

    // Override equals() and hashCode() for composite key comparison
    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        CandidateExamQuestionId that = (CandidateExamQuestionId) o;
        return Objects.equals(candidateExamId, that.candidateExamId) &&
                Objects.equals(questionId, that.questionId) &&
                Objects.equals(sectionId, that.sectionId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(candidateExamId, questionId, sectionId);
    }
}