package com.efe.examSimulator.questionbank.service;

import com.efe.examSimulator.questionbank.entity.Section;

import java.util.List;

public interface SectionService {
    Section createSection(String sectionName, String description);
    Section updateSection(Integer sectionId, String sectionName, String description);
    List<Section> getAllSections();
    void deleteSection(Integer sectionId);
}
