// conduction/service/ExamConductionService.java
package com.efe.examSimulator.exam.conduction.service;

import com.efe.examSimulator.exam.conduction.dto.*;
import com.efe.examSimulator.exam.conduction.entity.*;
import com.efe.examSimulator.exam.conduction.repository.*;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class R_ExamConductionService {

    private final R_CandidateExamRepository RCandidateExamRepository;
    private final R_CandidateExamQuestionRepository RCandidateExamQuestionRepository;

    public R_ExamConductionService(R_CandidateExamRepository RCandidateExamRepository,
                                   R_CandidateExamQuestionRepository RCandidateExamQuestionRepository) {
        this.RCandidateExamRepository = RCandidateExamRepository;
        this.RCandidateExamQuestionRepository = RCandidateExamQuestionRepository;
    }

    // conduction/service/ExamConductionService.java
    public R_ExamResponseDto getExamForCandidate(Integer candidateId) {
        R_CandidateExam ce = RCandidateExamRepository.findByCandidate_CandidateId(Long.valueOf(candidateId))
                .orElseThrow(() -> new RuntimeException("Exam not found for candidate"));

        R_Exam exam = ce.getRExam();

        // Fetch assignment status
        R_ExamAssignment assignment = exam.getAssignments().stream()
                .filter(a -> a.getCandidate().getCandidateId().longValue() == candidateId.longValue())
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Assignment not found for candidate"));

        // Fetch sections
        List<R_ExamResponseDto.SectionDto> sections = exam.getExamSections().stream()
                .map(es -> R_ExamResponseDto.SectionDto.builder()
                        .sectionId(es.getSection().getSectionId())
                        .sectionName(es.getSection().getSectionName())
                        .questionsCount(es.getQuestionsCount())
                        .build())
                .collect(Collectors.toList());

        return R_ExamResponseDto.builder()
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


    public void updateExamStatus(Integer candidateExamId, R_ExamStatusUpdateDto dto) {
        R_CandidateExam ce = RCandidateExamRepository.findById(candidateExamId)
                .orElseThrow(() -> new RuntimeException("CandidateExam not found"));

        ce.setStatus(R_CandidateExam.Status.valueOf(dto.getStatus()));
        RCandidateExamRepository.save(ce);
    }

    public List<R_QuestionResponseDto> getQuestions(Integer candidateExamId) {
        List<R_CandidateExamQuestion> ceqList = RCandidateExamQuestionRepository.findByCandidateExam_CandidateExamId(candidateExamId);

        return ceqList.stream().map(ceq -> {
            List<R_QuestionResponseDto.ChoiceDto> choices = ceq.getQuestion().getChoices().stream()
                    .map(c -> R_QuestionResponseDto.ChoiceDto.builder()
                            .choiceId(c.getChoiceId())
                            .choiceText(c.getChoiceText())
                            .isCorrect(c.getIsCorrect()) // consider hiding
                            .build())
                    .collect(Collectors.toList());

            return R_QuestionResponseDto.builder()
                    .questionId(ceq.getQuestion().getQuestionId())
                    .questionText(ceq.getQuestion().getQuestionText())
                    .sectionName(ceq.getSection().getSectionName())
                    .sectionId(ceq.getSection().getSectionId())
                    .choices(choices)
                    .build();
        }).collect(Collectors.toList());
    }
}
