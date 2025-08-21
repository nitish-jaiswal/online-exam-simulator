package com.efe.examSimulator.results.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class FetchResults {
    private Integer candidateId;
    private String firstName;
    private String lastName;
    private String email;
    private String examName;
    private Integer totalScore;
}
