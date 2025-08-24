package com.efe.examSimulator.results.dto;

import lombok.*;

import java.util.List;
import java.util.Map;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExamResultsDto {
    private String examName;
    private Integer maxScore;
    private Map<String, SectionDto> sections;
    private List<CandidateResultDto> candidates;
}
