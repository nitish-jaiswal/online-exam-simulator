// conduction/dto/QuestionResponseDto.java
package com.efe.examSimulator.exam.conduction.dto;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class R_QuestionResponseDto {
    private Integer questionId;
    private String questionText;
    private String sectionName;
    private Integer sectionId;
    private List<ChoiceDto> choices;

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class ChoiceDto {
        private Integer choiceId;
        private String choiceText;
        private boolean isCorrect; // hide for real exams if needed
    }
}
