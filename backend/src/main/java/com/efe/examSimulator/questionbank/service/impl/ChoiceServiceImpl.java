package com.efe.examSimulator.questionbank.service.impl;

import com.efe.examSimulator.questionbank.entity.Choice;
import com.efe.examSimulator.questionbank.entity.Question;
import com.efe.examSimulator.questionbank.repository.ChoiceRepository;
import com.efe.examSimulator.questionbank.repository.QuestionRepository;
import com.efe.examSimulator.questionbank.service.ChoiceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ChoiceServiceImpl implements ChoiceService {

    @Autowired
    private ChoiceRepository choiceRepository;

    @Autowired
    private QuestionRepository questionRepository;

    @Override
    @Transactional
    public List<Choice> createChoices(Integer questionId, List<Choice> choices) {
        Question question = questionRepository.findById(questionId)
                .orElseThrow(() -> new IllegalArgumentException("Question not found"));

        for (Choice choice : choices) {
            choice.setQuestion(question);
        }

        return choiceRepository.saveAll(choices);
    }

    @Override
    public List<Choice> getChoicesByQuestionId(Integer questionId) {
        return choiceRepository.findByQuestion_QuestionId(questionId);
    }


    @Override
    @Transactional
    public Choice updateChoice(Integer choiceId, String choiceText, Boolean isCorrect) {
        Choice choice = choiceRepository.findById(choiceId)
                .orElseThrow(() -> new IllegalArgumentException("Choice not found"));

        choice.setChoiceText(choiceText);
        choice.setIsCorrect(isCorrect);

        return choiceRepository.save(choice);
    }

    @Override
    @Transactional
    public void deleteChoice(Integer choiceId) {
        choiceRepository.deleteById(choiceId);
    }
}