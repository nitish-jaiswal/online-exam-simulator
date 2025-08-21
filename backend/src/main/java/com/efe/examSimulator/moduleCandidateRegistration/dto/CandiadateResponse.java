package com.efe.examSimulator.moduleCandidateRegistration.dto;

import com.efe.examSimulator.moduleCandidateRegistration.model.Candidate;
import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CandiadateResponse {
    private String message;
    private List<Candidate> candidates;
}
