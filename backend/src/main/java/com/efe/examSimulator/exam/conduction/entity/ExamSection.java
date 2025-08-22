// exam/creation/entity/ExamSection.java
package com.efe.examSimulator.exam.conduction.entity;

import com.efe.examSimulator.questionbank.entity.Section;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "Exam_Sections")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExamSection {

    @EmbeddedId
    private ExamSectionId id;

    @ManyToOne
    @MapsId("examId")
    @JoinColumn(name = "exam_id")
    private Exam exam;

    @ManyToOne
    @MapsId("sectionId")
    @JoinColumn(name = "section_id")
    private Section section;

    private Integer questionsCount;
}
