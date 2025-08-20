package com.efe.examSimulator.questionbank.repository;

import com.efe.examSimulator.questionbank.entity.Section;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SectionRepository extends JpaRepository<Section, Integer> {
    boolean existsBySectionName(String sectionName);
}
