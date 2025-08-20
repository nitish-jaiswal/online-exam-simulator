package com.efe.examSimulator.questionbank.service.impl;

import com.efe.examSimulator.questionbank.entity.Question;
import com.efe.examSimulator.questionbank.entity.QuestionType;
import com.efe.examSimulator.questionbank.repository.QuestionRepository;
import com.efe.examSimulator.questionbank.repository.SectionRepository;
import com.efe.examSimulator.questionbank.service.QuestionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class QuestionServiceImpl implements QuestionService {

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private SectionRepository sectionRepository;

    @Override
    @Transactional
    public Question createQuestion(Integer sectionId, String questionText, Integer marks, String correctAnswer, QuestionType questionType) {
        var section = sectionRepository.findById(sectionId)
                .orElseThrow(() -> new IllegalArgumentException("Section not found"));

        Question question = new Question();
        question.setSection(section);
        question.setQuestionText(questionText);
        question.setMarks(marks);
        question.setCorrectAnswer(correctAnswer);
        question.setQuestionType(questionType);

        return questionRepository.save(question);
    }

    @Override
    @Transactional
    public Question updateQuestion(Integer questionId, String questionText, Integer marks, String correctAnswer, QuestionType questionType) {
        Question question = questionRepository.findById(questionId)
                .orElseThrow(() -> new IllegalArgumentException("Question not found"));

        question.setQuestionText(questionText);
        question.setMarks(marks);
        question.setCorrectAnswer(correctAnswer);
        question.setQuestionType(questionType);

        return questionRepository.save(question);
    }

    @Override
    public List<Question> getQuestionsBySection(Integer sectionId) {
        return questionRepository.findBySection_SectionId(sectionId);
    }

    @Override
    @Transactional
    public void deleteQuestion(Integer questionId) {
        questionRepository.deleteById(questionId);
    }
}