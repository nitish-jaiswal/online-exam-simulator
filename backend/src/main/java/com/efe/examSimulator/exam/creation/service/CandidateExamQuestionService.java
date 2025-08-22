package com.efe.examSimulator.exam.creation.service;


import com.efe.examSimulator.exam.creation.models.CandidateExam;
import com.efe.examSimulator.exam.creation.models.CandidateExamQuestion;
import com.efe.examSimulator.exam.creation.models.ExamSection;
import com.efe.examSimulator.exam.creation.repository.CandidateExamQuestionRepository;
import com.efe.examSimulator.exam.creation.repository.CandidateExamRepository;
import com.efe.examSimulator.exam.creation.repository.ExamSectionRepository;
import com.efe.examSimulator.questionbank.entity.Question;
import com.efe.examSimulator.questionbank.repository.QuestionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.data.domain.PageRequest;

import java.util.List;

@Service
public class CandidateExamQuestionService {

    @Autowired
    private CandidateExamRepository candidateExamRepository;
    @Autowired
    private ExamSectionRepository examSectionRepository;
    @Autowired
    private QuestionRepository questionRepository;
    @Autowired
    private CandidateExamQuestionRepository candidateExamQuestionRepository;

    /**
     * Creates and links questions to a candidate's exam based on the sections and question counts.
     *
     * @param candidateExam the candidate exam to link questions to
     */
    public void createCandidateExamQuestions(CandidateExam candidateExam) {
        // Fetch the exam sections for this particular exam
        List<ExamSection> examSections = examSectionRepository.findByExam_ExamId(candidateExam.getExam().getExamId());

        for (ExamSection examSection : examSections) {
            // Get the sectionId and the number of questions to fetch for this section
            Integer sectionId = examSection.getSection().getSectionId();
            Integer questionsCount = examSection.getQuestionsCount();

            // Fetch the specified number of questions for this section
            List<Question> questions = questionRepository.findBySection_SectionId(sectionId, PageRequest.of(0, questionsCount));

            // Loop through the fetched questions and create records in the Candidate_Exam_Questions table
            for (Question question : questions) {
                CandidateExamQuestion candidateExamQuestion = new CandidateExamQuestion(
                        candidateExam,  // Link to the specific candidate exam
                        question,       // Link to the question
                        examSection.getSection() // Link to the section
                );
                candidateExamQuestionRepository.save(candidateExamQuestion);  // Save the record
            }
        }

//        // Loop through each section and assign questions
//        for (ExamSection examSection : examSections) {
//            // Fetch a list of questions for the current section based on the count
//            List<Question> questions = questionRepository.findQuestionsForSection(
//                    examSection.getSection().getSectionId(),
//                    examSection.getQuestionsCount()
//            );
//
//            // For each question, create a record in the Candidate_Exam_Questions table
//            for (Question question : questions) {
//                CandidateExamQuestion candidateExamQuestion = new CandidateExamQuestion(
//                        candidateExam,  // Link to the specific candidate exam
//                        question,       // Link to the question
//                        examSection.getSection() // Link to the section
//                );
//                candidateExamQuestionRepository.save(candidateExamQuestion);  // Save the record
//            }
//        }
    }
}
