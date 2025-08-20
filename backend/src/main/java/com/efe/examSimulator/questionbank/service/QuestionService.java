package com.efe.examSimulator.questionbank.service;

import com.efe.examSimulator.questionbank.entity.Question;
import com.efe.examSimulator.questionbank.entity.QuestionType;

import java.util.List;

public interface QuestionService {
    Question createQuestion(Integer sectionId, String questionText, Integer marks, String correctAnswer, QuestionType questionType);
    Question updateQuestion(Integer questionId, String questionText, Integer marks, String correctAnswer, QuestionType questionType);
    List<Question> getQuestionsBySection(Integer sectionId);
    void deleteQuestion(Integer questionId);
}
