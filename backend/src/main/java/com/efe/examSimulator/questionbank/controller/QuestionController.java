package com.efe.examSimulator.questionbank.controller;

import com.efe.examSimulator.questionbank.entity.Question;
import com.efe.examSimulator.questionbank.service.QuestionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/questions")
@CrossOrigin(origins = "*")
public class QuestionController {

    @Autowired
    private QuestionService questionService;

    @PostMapping
    public ResponseEntity<Question> createQuestion(@RequestBody Question request) {
        Question createdQuestion = questionService.createQuestion(
                request.getSection().getSectionId(),
                request.getQuestionText(),
                request.getMarks(),
                request.getCorrectAnswer(),
                request.getQuestionType()
        );
        return ResponseEntity.ok(createdQuestion);
    }


    @PutMapping("/{questionId}")
    public ResponseEntity<Question> updateQuestion(@PathVariable Integer questionId, @RequestBody Question question) {
        Question updatedQuestion = questionService.updateQuestion(
                questionId,
                question.getQuestionText(),
                question.getMarks(),
                question.getCorrectAnswer(),
                question.getQuestionType()
        );
        return ResponseEntity.ok(updatedQuestion);
    }

    @GetMapping("/section/{sectionId}")
    public ResponseEntity<List<Question>> getQuestionsBySection(@PathVariable Integer sectionId) {
        List<Question> questions = questionService.getQuestionsBySection(sectionId);
        return ResponseEntity.ok(questions);
    }

    @DeleteMapping("/{questionId}")
    public ResponseEntity<Void> deleteQuestion(@PathVariable Integer questionId) {
        questionService.deleteQuestion(questionId);
        return ResponseEntity.noContent().build();
    }
}