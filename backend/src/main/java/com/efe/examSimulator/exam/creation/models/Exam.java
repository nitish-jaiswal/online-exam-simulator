package com.efe.examSimulator.exam.creation.models;

import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Entity
@Table(name = "Exams")
public class Exam {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer examId;

    @Column(nullable = false)
    private String examName;

    private String description;

    @Column(name = "total_time", nullable = false)
    private Integer totalTime;  // in minutes or seconds depending on your requirement

    @Column(name = "start_time")
    private LocalDateTime startTime;

    @Column(name = "end_time")
    private LocalDateTime endTime;

    @OneToMany(mappedBy = "exam", cascade = CascadeType.ALL)
    private List<ExamSection> examSections; // This links the exam to its sections

    @OneToMany(mappedBy = "exam", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ExamAssignment> assignments;

    public Exam() {
    }

    // Constructor with arguments
    public Exam(String examName, String description, Integer totalTime, LocalDateTime startTime, LocalDateTime endTime,List<ExamSection> examSections, List<ExamAssignment> assignments) {
        this.examName = examName;
        this.description = description;
        this.totalTime = totalTime;
        this.startTime = startTime;
        this.endTime = endTime;
        this.examSections=examSections;
        this.assignments=assignments;
    }

    // Getters and setters


    public Integer getExamId() {
        return examId;
    }

    public void setExamId(Integer examId) {
        this.examId = examId;
    }

    public String getExamName() {
        return examName;
    }

    public void setExamName(String examName) {
        this.examName = examName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Integer getTotalTime() {
        return totalTime;
    }

    public void setTotalTime(Integer totalTime) {
        this.totalTime = totalTime;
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

    public List<ExamSection> getExamSections() {
        return examSections;
    }

    public void setExamSections(List<ExamSection> examSections) {
        this.examSections = examSections;
    }



    public List<ExamAssignment> getAssignments() {
        return assignments;
    }

    public void setAssignments(List<ExamAssignment> assignments) {
        this.assignments = assignments;
    }
}
