package com.efe.examSimulator.questionbank.repository;

import com.efe.examSimulator.questionbank.entity.Question;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface QuestionRepository extends JpaRepository<Question, Integer> {
    List<Question> findBySection_SectionId(Integer sectionId);

    List<Question> findBySection_SectionId(Integer sectionId, Pageable pageable);

}
