package com.efe.examSimulator.questionbank.controller;

import com.efe.examSimulator.questionbank.entity.Section;
import com.efe.examSimulator.questionbank.service.SectionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/sections")
@CrossOrigin(origins = "*")
public class SectionController {

    @Autowired
    private SectionService sectionService;

    @PostMapping
    public ResponseEntity<Section> createSection(@RequestBody Section section) {
        Section createdSection = sectionService.createSection(section.getSectionName(), section.getDescription());
        return ResponseEntity.ok(createdSection);
    }

    @PutMapping("/{sectionId}")
    public ResponseEntity<Section> updateSection(@PathVariable Integer sectionId, @RequestBody Section section) {
        Section updatedSection = sectionService.updateSection(sectionId, section.getSectionName(), section.getDescription());
        return ResponseEntity.ok(updatedSection);
    }

    @GetMapping
    public ResponseEntity<List<Section>> getAllSections() {
        List<Section> sections = sectionService.getAllSections();
        return ResponseEntity.ok(sections);
    }

    @DeleteMapping("/{sectionId}")
    public ResponseEntity<Void> deleteSection(@PathVariable Integer sectionId) {
        sectionService.deleteSection(sectionId);
        return ResponseEntity.noContent().build();
    }
}