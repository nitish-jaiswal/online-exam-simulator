// exam/creation/entity/ExamAssignment.java
package com.efe.examSimulator.exam.conduction.entity;

import com.efe.examSimulator.moduleCandidateRegistration.model.Candidate;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "Exam_Assignments")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class R_ExamAssignment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer assignmentId;

    @ManyToOne
    @JoinColumn(name = "candidate_id", nullable = false)
    private Candidate candidate;

    @ManyToOne
    @JoinColumn(name = "exam_id", nullable = false)
    private R_Exam exam;

    private LocalDateTime assignedAt;

    @Enumerated(EnumType.STRING)
    private Status status;

    public enum Status {
        Assigned, Started, Completed
    }
}
