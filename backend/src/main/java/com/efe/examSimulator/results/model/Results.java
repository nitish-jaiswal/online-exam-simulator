package com.efe.examSimulator.results.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.Map;

@Entity
@Table(name = "Exam_Results")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Results {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "result_id")
    private Long resultId;

    @Column(name = "candidate_exam_id")
    private Long candidateExamId;

    @Column(name = "total_score")
    private Integer totalScore;
    
    @Column(name = "passed")
    private Boolean passed;

    @Column(name = "result_date")
    private LocalDateTime resultDate;

}