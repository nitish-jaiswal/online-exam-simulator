// conduction/entity/CandidateExam.java
package com.efe.examSimulator.exam.conduction.entity;

import com.efe.examSimulator.moduleCandidateRegistration.model.Candidate;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "Candidate_Exams")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class R_CandidateExam {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer candidateExamId;

    @ManyToOne
    @JoinColumn(name = "candidate_id", nullable = false)
    private Candidate candidate;

    @ManyToOne
    @JoinColumn(name = "exam_id", nullable = false)
    private R_Exam RExam;

    private LocalDateTime startTime;
    private LocalDateTime endTime;

    @Enumerated(EnumType.STRING)
    private Status status;

    private Integer totalScore;

    public enum Status {
        Started, Completed, Pending
    }

    @OneToMany(mappedBy = "candidateExam", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<R_CandidateExamQuestion> questions;
}
