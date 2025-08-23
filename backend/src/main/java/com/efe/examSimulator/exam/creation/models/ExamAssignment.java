package com.efe.examSimulator.exam.creation.models;

import com.efe.examSimulator.moduleCandidateRegistration.model.Candidate;
import jakarta.persistence.*;
import com.efe.examSimulator.exam.creation.models.AssignmentStatus;

import java.time.LocalDateTime;

@Entity
@Table(name = "Exam_Assignments")
public class ExamAssignment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer assignmentId;

    @ManyToOne
    @JoinColumn(name = "candidate_id", nullable = false)
    private Candidate candidate;

    @ManyToOne
    @JoinColumn(name = "exam_id", nullable = false)
    private Exam exam;

    @Column(name = "assigned_at", nullable = false, updatable = false)
    private LocalDateTime assignedAt = LocalDateTime.now();

    @Enumerated(EnumType.STRING)
    private AssignmentStatus status = AssignmentStatus.Assigned;

    // No-arg constructor (required by JPA)
    public ExamAssignment() {}

    // Constructor with arguments
    public ExamAssignment(Candidate candidate, Exam exam, LocalDateTime assignedAt, AssignmentStatus status) {
        this.candidate = candidate;
        this.exam = exam;
        this.assignedAt = assignedAt;
        this.status = status;
    }

    // Getters and Setters
    public Integer getAssignmentId() {
        return assignmentId;
    }

    public void setAssignmentId(Integer assignmentId) {
        this.assignmentId = assignmentId;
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

    public LocalDateTime getAssignedAt() {
        return assignedAt;
    }

    public void setAssignedAt(LocalDateTime assignedAt) {
        this.assignedAt = assignedAt;
    }

    public AssignmentStatus getStatus() {
        return status;
    }

    public void setStatus(AssignmentStatus status) {
        this.status = status;
    }

    // Enum for assignment status
    public enum AssignmentStatus {
        Assigned, Started, Completed
    }
}