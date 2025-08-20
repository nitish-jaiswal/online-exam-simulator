package com.efe.examSimulator.questionbank.repository;

import com.efe.examSimulator.questionbank.entity.Choice;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ChoiceRepository extends JpaRepository<Choice, Integer> {
    List<Choice> findByQuestion_QuestionId(Integer questionId);

}
