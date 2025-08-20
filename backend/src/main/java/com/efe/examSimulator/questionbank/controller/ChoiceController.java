package com.efe.examSimulator.questionbank.controller;

import com.efe.examSimulator.questionbank.entity.Choice;
import com.efe.examSimulator.questionbank.service.ChoiceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/choices")
@CrossOrigin(origins = "*")
public class ChoiceController {

    @Autowired
    private ChoiceService choiceService;

    @PostMapping
    public ResponseEntity<List<Choice>> createChoices(@RequestParam Integer questionId, @RequestBody List<Choice> choices) {
        List<Choice> createdChoices = choiceService.createChoices(questionId, choices);
        return ResponseEntity.ok(createdChoices);
    }

    @PutMapping("/{choiceId}")
    public ResponseEntity<Choice> updateChoice(@PathVariable Integer choiceId, @RequestBody Choice choice) {
        Choice updatedChoice = choiceService.updateChoice(choiceId, choice.getChoiceText(), choice.getIsCorrect());
        return ResponseEntity.ok(updatedChoice);
    }

    @GetMapping("/question/{questionId}")
    public ResponseEntity<List<Choice>> getChoicesByQuestionId(@PathVariable Integer questionId) {
        List<Choice> choices = choiceService.getChoicesByQuestionId(questionId);
        return ResponseEntity.ok(choices);
    }


}