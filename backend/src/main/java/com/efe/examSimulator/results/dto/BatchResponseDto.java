package com.efe.examSimulator.results.dto;

import java.time.LocalDateTime;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BatchResponseDto {
    private Integer examId;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
}