package com.efe.examSimulator.exam.creation.models;

import com.efe.examSimulator.moduleCandidateRegistration.model.Candidate;
import jakarta.persistence.*;
import com.efe.examSimulator.exam.creation.models.ExamStatus;

import java.time.LocalDateTime;

@Entity
@Table(name = "Candidate_Exams")
public class CandidateExam {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer candidateExamId;

    // Many-to-One relationship with Candidate
    @ManyToOne
    @JoinColumn(name = "candidate_id", nullable = false)
    private Candidate candidate;

    // Many-to-One relationship with Exam
    @ManyToOne
    @JoinColumn(name = "exam_id", nullable = false)
    private Exam exam;

    @Column(name = "start_time", nullable = false, updatable = false)
    private LocalDateTime startTime = LocalDateTime.now();

    @Column(name = "end_time")
    private LocalDateTime endTime;

    @Enumerated(EnumType.STRING)
    private ExamStatus status = ExamStatus.Pending;

    @Column(name = "total_score")
    private Integer totalScore;

    // Enum to define the possible statuses of the exam for the candidate
    public enum ExamStatus {
        Started, Completed, Pending
    }

    // No-args constructor (required by JPA)
    public CandidateExam() {}

    // Constructor with arguments
    public CandidateExam(Candidate candidate, Exam exam, LocalDateTime startTime, LocalDateTime endTime, ExamStatus status, Integer totalScore) {
        this.candidate = candidate;
        this.exam = exam;
        this.startTime = startTime;
        this.endTime = endTime;
        this.status = status;
        this.totalScore = totalScore;
    }

    // Getters and setters
    public Integer getCandidateExamId() {
        return candidateExamId;
    }

    public void setCandidateExamId(Integer candidateExamId) {
        this.candidateExamId = candidateExamId;
    }

    public Candidate getCandidate() {
        return candidate;
    }

    public void setCandidate(Candidate candidate) {
        this.candidate = candidate;
    }

    public Exam getExam() {
        return exam;
    }

    public void setExam(Exam exam) {
        this.exam = exam;
    }

    public LocalDateTime getStartTime() {
        return startTime;
    }

    public void setStartTime(LocalDateTime startTime) {
        this.startTime = startTime;
    }

    public LocalDateTime getEndTime() {
        return endTime;
    }

    public void setEndTime(LocalDateTime endTime) {
        this.endTime = endTime;
    }

    public ExamStatus getStatus() {
        return status;
    }

    public void setStatus(ExamStatus status) {
        this.status = status;
    }

    public Integer getTotalScore() {
        return totalScore;
    }

    public void setTotalScore(Integer totalScore) {
        this.totalScore = totalScore;
    }
}