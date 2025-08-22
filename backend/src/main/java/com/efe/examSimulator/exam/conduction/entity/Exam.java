// exam/creation/entity/Exam.java
package com.efe.examSimulator.exam.conduction.entity;

import com.efe.examSimulator.questionbank.entity.Section;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "Exams")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Exam {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer examId;

    @Column(nullable = false)
    private String examName;

    private String description;

    @Column(nullable = false)
    private Integer totalTime; // minutes

    private LocalDateTime startTime;
    private LocalDateTime endTime;

    @OneToMany(mappedBy = "exam", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ExamSection> examSections;

    @OneToMany(mappedBy = "exam", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ExamAssignment> assignments;
}
