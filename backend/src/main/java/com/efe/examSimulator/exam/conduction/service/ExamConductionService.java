// conduction/service/ExamConductionService.java
package com.efe.examSimulator.exam.conduction.service;

import com.efe.examSimulator.exam.conduction.dto.*;
import com.efe.examSimulator.exam.conduction.entity.*;
import com.efe.examSimulator.exam.conduction.repository.*;
import com.efe.examSimulator.questionbank.entity.Choice;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ExamConductionService {

    private final CandidateExamRepository candidateExamRepository;
    private final CandidateExamQuestionRepository candidateExamQuestionRepository;

    public ExamConductionService(CandidateExamRepository candidateExamRepository,
                                 CandidateExamQuestionRepository candidateExamQuestionRepository) {
        this.candidateExamRepository = candidateExamRepository;
        this.candidateExamQuestionRepository = candidateExamQuestionRepository;
    }

    // conduction/service/ExamConductionService.java
    public ExamResponseDto getExamForCandidate(Integer candidateId) {
        CandidateExam ce = candidateExamRepository.findByCandidate_CandidateId(Long.valueOf(candidateId))
                .orElseThrow(() -> new RuntimeException("Exam not found for candidate"));

        Exam exam = ce.getExam();

        // Fetch assignment status
        ExamAssignment assignment = exam.getAssignments().stream()
                .filter(a -> a.getCandidate().getCandidateId().longValue() == candidateId.longValue())
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Assignment not found for candidate"));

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


    public void updateExamStatus(Integer candidateExamId, ExamStatusUpdateDto dto) {
        CandidateExam ce = candidateExamRepository.findById(candidateExamId)
                .orElseThrow(() -> new RuntimeException("CandidateExam not found"));

        ce.setStatus(CandidateExam.Status.valueOf(dto.getStatus()));
        candidateExamRepository.save(ce);
    }

    public List<QuestionResponseDto> getQuestions(Integer candidateExamId) {
        List<CandidateExamQuestion> ceqList = candidateExamQuestionRepository.findByCandidateExam_CandidateExamId(candidateExamId);

        return ceqList.stream().map(ceq -> {
            List<QuestionResponseDto.ChoiceDto> choices = ceq.getQuestion().getChoices().stream()
                    .map(c -> QuestionResponseDto.ChoiceDto.builder()
                            .choiceId(c.getChoiceId())
                            .choiceText(c.getChoiceText())
                            .isCorrect(c.getIsCorrect()) // consider hiding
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
