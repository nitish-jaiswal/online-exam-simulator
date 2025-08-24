package com.efe.examSimulator.results.dto;

import lombok.*;

import java.util.Map;

// CandidateResultDto.java
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CandidateResultDto {
    private Long candidateId;
    private String firstName;
    private String lastName;
    private String email;
    private Map<String, SectionScoreDto> sectionScores;
    private Integer totalScore;
}
