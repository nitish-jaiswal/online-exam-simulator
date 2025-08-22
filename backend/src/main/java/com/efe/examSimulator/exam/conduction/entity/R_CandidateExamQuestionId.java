// conduction/entity/CandidateExamQuestionId.java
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
public class R_CandidateExamQuestionId implements Serializable {
    private Integer candidateExamId;
    private Integer questionId;
}
