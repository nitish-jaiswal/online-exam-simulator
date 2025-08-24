package com.efe.examSimulator.results.model;

import com.efe.examSimulator.exam.creation.models.CandidateExam;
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
    private Integer resultId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "candidate_exam_id", nullable = false)
    private CandidateExam candidateExam;

    @Column(name = "total_score")
    private Integer totalScore;

    // Store JSON as text (you can later map it with @Convert or Hibernate Types if needed)
    @Column(name = "section_scores", columnDefinition = "json")
    private String sectionScores;

    @Column(name = "passed")
    private Boolean passed;

    @CreationTimestamp
    @Column(name = "result_date", updatable = false)
    private LocalDateTime resultDate;
}