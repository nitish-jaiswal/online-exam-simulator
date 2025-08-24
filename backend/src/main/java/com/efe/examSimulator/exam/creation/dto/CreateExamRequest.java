package com.efe.examSimulator.exam.creation.dto;
import java.util.List;

public class CreateExamRequest {

    private String examName;
    private String description;
    private Integer totalTime;  // in minutes
    private String startTime;
    private String endTime;
    private List<Section> sections;

    // Default constructor
    public CreateExamRequest() {}

    // Constructor with parameters
    public CreateExamRequest(String examName, String description, Integer totalTime, String startTime, String endTime, List<Section> sections) {
        this.examName = examName;
        this.description = description;
        this.totalTime = totalTime;
        this.startTime = startTime;
        this.endTime = endTime;
        this.sections = sections;
    }

    // Getters and Setters for CreateExamRequest

    public String getExamName() {
        return examName;
    }

    public void setExamName(String examName) {
        this.examName = examName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Integer getTotalTime() {
        return totalTime;
    }

    public void setTotalTime(Integer totalTime) {
        this.totalTime = totalTime;
    }

    public String getStartTime() {
        return startTime;
    }

    public void setStartTime(String startTime) {
        this.startTime = startTime;
    }

    public String getEndTime() {
        return endTime;
    }

    public void setEndTime(String endTime) {
        this.endTime = endTime;
    }

    public List<Section> getSections() {
        return sections;
    }

    public void setSections(List<Section> sections) {
        this.sections = sections;
    }

    // Nested static class for Section details
    public static class Section {

        private Integer sectionId;
        private Integer questionsCount;

        // Default constructor
        public Section() {}

        // Constructor with parameters
        public Section(Integer sectionId, Integer questionsCount) {
            this.sectionId = sectionId;
            this.questionsCount = questionsCount;
        }

        // Getters and Setters for Section

        public Integer getSectionId() {
            return sectionId;
        }

        public void setSectionId(Integer sectionId) {
            this.sectionId = sectionId;
        }

        public Integer getQuestionsCount() {
            return questionsCount;
        }

        public void setQuestionsCount(Integer questionsCount) {
            this.questionsCount = questionsCount;
        }
    }
}

