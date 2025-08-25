// conduction/service/ExamConductionService.java
package com.efe.examSimulator.exam.conduction.service;

import com.efe.examSimulator.exam.creation.models.*;
import com.efe.examSimulator.exam.creation.repository.*;
import com.efe.examSimulator.exam.conduction.dto.*;
import org.springframework.stereotype.Service;
import com.efe.examSimulator.exam.creation.models.CandidateExam.ExamStatus;


import java.sql.Timestamp;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class ExamConductionService {

    private final CandidateExamRepository candidateExamRepository;
    private final CandidateExamQuestionRepository candidateExamQuestionRepository;
    private final ExamAssignmentRepository examAssignmentRepository;
    private final ExamRepository examRepository;

    // Constructor with repository dependencies
    public ExamConductionService(CandidateExamRepository candidateExamRepository,
                                 CandidateExamQuestionRepository candidateExamQuestionRepository,
                                 ExamAssignmentRepository examAssignmentRepository,
                                 ExamRepository examRepository) {
        this.candidateExamRepository = candidateExamRepository;
        this.candidateExamQuestionRepository = candidateExamQuestionRepository;
        this.examAssignmentRepository = examAssignmentRepository;
        this.examRepository = examRepository;
    }

    public ExamResponseDto getExamForCandidate(Long candidateId) {
        // Try to fetch IN_PROGRESS exam
        List<CandidateExam> pendingExams = candidateExamRepository
                .findByCandidate_CandidateIdAndStatus(candidateId, CandidateExam.ExamStatus.Pending);

        Optional<CandidateExam> opt = Optional.empty();
        if (!pendingExams.isEmpty()) {
            // If multiple, pick the most recent by startTime
            opt = pendingExams.stream()
                    .sorted((a, b) -> b.getStartTime().compareTo(a.getStartTime()))
                    .findFirst();
        }
        // Fallback: most recent exam
        if (opt.isEmpty()) {
            opt = candidateExamRepository.findTopByCandidate_CandidateIdOrderByStartTimeDesc(candidateId);
        }

        CandidateExam ce = opt.orElseThrow(() -> new RuntimeException("Exam not found for candidate: " + candidateId));

        Exam exam = ce.getExam();

        // Fetch assignment status for this candidate (choose the matching assignment)
        ExamAssignment assignment = exam.getAssignments().stream()
                .filter(a -> {
                    if (a.getCandidate() == null || a.getCandidate().getCandidateId() == null) return false;
                    // compare numeric values safely
                    return a.getCandidate().getCandidateId().longValue() == candidateId.longValue();
                })
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Assignment not found for candidate: " + candidateId));

        // Fetch sections
        List<ExamResponseDto.SectionDto> sections = exam.getExamSections().stream()
                .map(es -> ExamResponseDto.SectionDto.builder()
                        .sectionId(es.getSection().getSectionId())
                        .sectionName(es.getSection().getSectionName())
                        .questionsCount(es.getQuestionsCount())
                        .build())
                .collect(Collectors.toList());

        return ExamResponseDto.builder()
                .examName(exam.getExamName())
                .description(exam.getDescription())
                .startTime(exam.getStartTime() != null ? exam.getStartTime().toString() : null)
                .endTime(exam.getEndTime() != null ? exam.getEndTime().toString() : null)
                .status(ce.getStatus().name())
                .candidateExamId(ce.getCandidateExamId())
                .assignmentStatus(assignment.getStatus().name())
                .sections(sections)
                .build();
    }
//    // Fetch exam details for a candidate
//    public ExamResponseDto getExamForCandidate(Integer candidateId) {
//        CandidateExam candidateExam = candidateExamRepository.findByCandidate_CandidateId(candidateId)
//                .orElseThrow(() -> new RuntimeException("Exam not found for candidate"));
//
//        Exam exam = candidateExam.getExam();
//
//        // Fetch the assignment status
//        ExamAssignment assignment = examAssignmentRepository.findByExam_ExamIdAndCandidate_CandidateId(exam.getExamId(), candidateId)
//                .orElseThrow(() -> new RuntimeException("Assignment not found for candidate"));
//
//        // Fetch sections for the exam
//        List<ExamResponseDto.SectionDto> sections = exam.getExamSections().stream()
//                .map(es -> ExamResponseDto.SectionDto.builder()
//                        .sectionId(es.getSection().getSectionId())
//                        .sectionName(es.getSection().getSectionName())
//                        .questionsCount(es.getQuestionsCount())
//                        .build())
//                .collect(Collectors.toList());
//
//        return ExamResponseDto.builder()
//                .examName(exam.getExamName())
//                .description(exam.getDescription())
//                .startTime(exam.getStartTime() != null ? exam.getStartTime().toString() : null)
//                .endTime(exam.getEndTime() != null ? exam.getEndTime().toString() : null)
//                .status(candidateExam.getStatus().name())
//                .candidateExamId(candidateExam.getCandidateExamId())
//                .assignmentStatus(assignment.getStatus().name())
//                .sections(sections)
//                .build();
//    }

    public void updateExamStatus(Integer candidateExamId, ExamStatusUpdateDto dto) {
        CandidateExam candidateExam = candidateExamRepository.findById(candidateExamId)
                .orElseThrow(() -> new RuntimeException("CandidateExam not found"));

        candidateExam.setStatus(ExamStatus.valueOf(dto.getStatus()));

        if ("Started".equalsIgnoreCase(dto.getStatus()) && dto.getStartedAt() != null) {
            candidateExam.setStartTime(Timestamp.valueOf(
                    LocalDateTime.parse(dto.getStartedAt(), DateTimeFormatter.ISO_DATE_TIME)
            ).toLocalDateTime());
        }

        candidateExamRepository.save(candidateExam);
    }


    // Fetch questions for the candidate's exam
    public List<QuestionResponseDto> getQuestions(Integer candidateExamId) {
        List<CandidateExamQuestion> candidateExamQuestions = candidateExamQuestionRepository.findByCandidateExam_CandidateExamId(candidateExamId);

        return candidateExamQuestions.stream().map(ceq -> {
            List<QuestionResponseDto.ChoiceDto> choices = ceq.getQuestion().getChoices().stream()
                    .map(c -> QuestionResponseDto.ChoiceDto.builder()
                            .choiceId(c.getChoiceId())
                            .choiceText(c.getChoiceText())
                            .isCorrect(c.getIsCorrect())
                            .build())
                    .collect(Collectors.toList());

            return QuestionResponseDto.builder()
                    .questionId(ceq.getQuestion().getQuestionId())
                    .questionText(ceq.getQuestion().getQuestionText())
                    .sectionName(ceq.getSection().getSectionName())
                    .sectionId(ceq.getSection().getSectionId())
                    .choices(choices)
                    .build();
        }).collect(Collectors.toList());
    }
}
