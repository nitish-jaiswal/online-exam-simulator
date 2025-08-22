// conduction/entity/CandidateExamQuestion.java
package com.efe.examSimulator.exam.conduction.entity;

import com.efe.examSimulator.questionbank.entity.Question;
import com.efe.examSimulator.questionbank.entity.Section;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "Candidate_Exam_Questions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class R_CandidateExamQuestion {

    @EmbeddedId
    private R_CandidateExamQuestionId id;

    @ManyToOne
    @MapsId("candidateExamId")
    @JoinColumn(name = "candidate_exam_id")
    private R_CandidateExam candidateExam;

    @ManyToOne
    @MapsId("questionId")
    @JoinColumn(name = "question_id")
    private Question question;

    @ManyToOne
    @JoinColumn(name = "section_id")
    private Section section;
}
