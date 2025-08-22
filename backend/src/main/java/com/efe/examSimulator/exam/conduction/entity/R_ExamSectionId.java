// exam/creation/entity/ExamSectionId.java
package com.efe.examSimulator.exam.conduction.entity;

import jakarta.persistence.Embeddable;
import lombok.*;

import java.io.Serializable;

@Embeddable
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode
public class R_ExamSectionId implements Serializable {
    private Integer examId;
    private Integer sectionId;
}
