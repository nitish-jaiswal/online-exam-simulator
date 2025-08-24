package com.efe.examSimulator.results.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "Candidate_Answers")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CandidateAnswers {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer answerId;

    @Column(name = "candidate_exam_id", nullable = false)
    private Integer candidateExamId;

    @Column(name = "question_id", nullable = false)
    private Integer questionId;

    @Column(name = "candidate_answer")
    private String candidateAnswer;

    @Column(name = "is_correct")
    private Boolean isCorrect;

    @Column(name = "marks")
    private Integer marks;
}
