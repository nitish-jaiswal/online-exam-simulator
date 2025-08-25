// conduction/dto/ExamStatusUpdateDto.java
package com.efe.examSimulator.exam.conduction.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ExamStatusUpdateDto {
    private String status;
    private String startedAt;
}
