package com.efe.examSimulator.questionbank.service;

import com.efe.examSimulator.questionbank.entity.Choice;

import java.util.List;

public interface ChoiceService {
    List<Choice> createChoices(Integer questionId, List<Choice> choices);
    Choice updateChoice(Integer choiceId, String choiceText, Boolean isCorrect);
    void deleteChoice(Integer choiceId);
    List<Choice> getChoicesByQuestionId(Integer questionId);

}