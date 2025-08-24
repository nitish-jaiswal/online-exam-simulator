package com.efe.examSimulator.results.dto;
import java.util.List;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ExamBatchesDto {
    private Integer examId;
    private String examName;
    private String description;
    private List<BatchResponseDto> batches;
}
