package com.efe.examSimulator.exam.creation.dto;

public class ExamAssignmentRequest {
    private Long candidateId;
    private Integer examId;

    // Getters and Setters
    public Long getCandidateId() {
        return candidateId;
    }

    public void setCandidateId(Long candidateId) {
        this.candidateId = candidateId;
    }

    public Integer getExamId() {
        return examId;
    }

    public void setExamId(Integer examId) {
        this.examId = examId;
    }
}
