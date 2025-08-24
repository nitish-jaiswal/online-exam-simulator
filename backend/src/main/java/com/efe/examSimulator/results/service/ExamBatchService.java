package com.efe.examSimulator.results.service;

import com.efe.examSimulator.exam.creation.models.Exam;
import com.efe.examSimulator.exam.creation.repository.ExamRepository;
import com.efe.examSimulator.results.dto.BatchResponseDto;
import com.efe.examSimulator.results.dto.ExamBatchesDto;
import org.springframework.stereotype.Service;
import java.util.*;
import java.util.stream.Collectors;


@Service
public class ExamBatchService {

    private final ExamRepository examRepository;

    public ExamBatchService(ExamRepository examRepository) {
        this.examRepository = examRepository;
    }

    public List<ExamBatchesDto> getAllExamsGroupedByName() {
        List<Exam> exams = examRepository.findAll();

        // Group exams by examName
        Map<String, List<Exam>> groupedByName = exams.stream()
                .collect(Collectors.groupingBy(Exam::getExamName));

        // Convert into DTOs
        return groupedByName.values().stream()
                .map(group -> {
                    Exam firstExam = group.get(0); // use description and totalTime from first
                    List<BatchResponseDto> batches = group.stream()
                            .map(e -> new BatchResponseDto(
                                    e.getExamId(),
                                    e.getStartTime(),
                                    e.getEndTime()
                            ))
                            .collect(Collectors.toList());

                    return new ExamBatchesDto(
                            firstExam.getExamId(),
                            firstExam.getExamName(),
                            firstExam.getDescription(),
                            batches
                    );
                })
                .collect(Collectors.toList());
    }
}