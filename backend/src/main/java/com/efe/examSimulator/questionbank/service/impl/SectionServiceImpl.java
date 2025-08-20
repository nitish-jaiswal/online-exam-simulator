package com.efe.examSimulator.questionbank.service.impl;

import com.efe.examSimulator.questionbank.entity.Section;
import com.efe.examSimulator.questionbank.repository.SectionRepository;
import com.efe.examSimulator.questionbank.service.SectionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class SectionServiceImpl implements SectionService {

    @Autowired
    private SectionRepository sectionRepository;

    @Override
    @Transactional
    public Section createSection(String sectionName, String description) {
        if (sectionRepository.existsBySectionName(sectionName)) {
            throw new IllegalArgumentException("Section name already exists");
        }

        Section section = new Section();
        section.setSectionName(sectionName);
        section.setDescription(description);

        return sectionRepository.save(section);
    }

    @Override
    @Transactional
    public Section updateSection(Integer sectionId, String sectionName, String description) {
        Section section = sectionRepository.findById(sectionId)
                .orElseThrow(() -> new IllegalArgumentException("Section not found"));

        section.setSectionName(sectionName);
        section.setDescription(description);

        return sectionRepository.save(section);
    }

    @Override
    public List<Section> getAllSections() {
        return sectionRepository.findAll();
    }

    @Override
    @Transactional
    public void deleteSection(Integer sectionId) {
        sectionRepository.deleteById(sectionId);
    }
}
