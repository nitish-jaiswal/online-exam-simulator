package com.efe.examSimulator.exam.conduction.dto;

// conduction/dto/ExamResponseDto.java

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class R_ExamResponseDto {
    private String examName;
    private String description;
    private String startTime;
    private String endTime;
    private String status; // CandidateExam status
    private Integer candidateExamId;
    private String assignmentStatus; // ExamAssignment status
    private List<SectionDto> sections;

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class SectionDto {
        private Integer sectionId;
        private String sectionName;
        private Integer questionsCount;
    }
}

