package com.efe.examSimulator.results.service;

import com.efe.examSimulator.results.dto.*;
import com.efe.examSimulator.results.model.CandidateAnswers;
import com.efe.examSimulator.results.repository.CandidateAnswersRepository;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ResultsService {

    private final CandidateAnswersRepository candidateAnswerRepository;

    @PersistenceContext
    private EntityManager entityManager;

    public ExamResultsDto getExamResults(Integer examId) {
        // 1. Get exam name
        String examName = (String) entityManager.createNativeQuery(
                        "SELECT exam_name FROM Exams WHERE exam_id = :examId")
                .setParameter("examId", examId)
                .getSingleResult();

        // 2. Get sections and their max_score (questions_count)
        List<Object[]> sectionsRaw = entityManager.createNativeQuery(
                        "SELECT s.section_name, es.questions_count " +
                                "FROM Exam_Sections es " +
                                "JOIN Sections s ON es.section_id = s.section_id " +
                                "WHERE es.exam_id = :examId")
                .setParameter("examId", examId)
                .getResultList();

        Map<String, SectionDto> sections = new LinkedHashMap<>();
        int totalExamMax = 0;
        for (Object[] row : sectionsRaw) {
            String sectionName = (String) row[0];
            Integer questionsCount = ((Number) row[1]).intValue();
            sections.put(sectionName, new SectionDto(questionsCount));
            totalExamMax += questionsCount;
        }

        // 3. Get candidates assigned to this exam
        List<Object[]> candidatesRaw = entityManager.createNativeQuery(
                        "SELECT c.candidate_id, c.first_name, c.last_name, c.email, ce.candidate_exam_id " +
                                "FROM Candidate_Exams ce " +
                                "JOIN Candidates c ON ce.candidate_id = c.candidate_id " +
                                "WHERE ce.exam_id = :examId")
                .setParameter("examId", examId)
                .getResultList();

        List<CandidateResultDto> candidateResults = new ArrayList<>();

        for (Object[] row : candidatesRaw) {
            Long candidateId = ((Number) row[0]).longValue();
            String firstName = (String) row[1];
            String lastName = (String) row[2];
            String email = (String) row[3];
            Integer candidateExamId = ((Number) row[4]).intValue();

            // 4. Get aggregated section scores
            List<Object[]> sectionScoresRaw = candidateAnswerRepository.findSectionScores(candidateExamId);

            Map<String, SectionScoreDto> sectionScores = new LinkedHashMap<>();
            int totalScore = 0;

            for (Object[] secRow : sectionScoresRaw) {
                String sectionName = (String) secRow[0];
                Integer score = ((Number) secRow[1]).intValue();

                sectionScores.put(sectionName, new SectionScoreDto(score));
                totalScore += score;
            }

            CandidateResultDto candidateResult = CandidateResultDto.builder()
                    .candidateId(candidateId)
                    .firstName(firstName)
                    .lastName(lastName)
                    .email(email)
                    .sectionScores(sectionScores)
                    .totalScore(totalScore)
                    .build();

            candidateResults.add(candidateResult);
        }

        return ExamResultsDto.builder()
                .examName(examName)
                .maxScore(totalExamMax)
                .sections(sections)
                .candidates(candidateResults)
                .build();
    }
}
