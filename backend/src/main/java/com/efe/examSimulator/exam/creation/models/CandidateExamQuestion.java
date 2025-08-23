package com.efe.examSimulator.exam.creation.models;

import com.efe.examSimulator.questionbank.entity.Question;
import com.efe.examSimulator.questionbank.entity.Section;
import jakarta.persistence.*;

@Entity
@Table(name = "Candidate_Exam_Questions")
public class CandidateExamQuestion {

    @EmbeddedId
    private CandidateExamQuestionId id;

    // Many-to-One relationship with CandidateExam
    @ManyToOne
    @MapsId("candidateExamId") // maps the composite id part to the candidateExamId
    @JoinColumn(name = "candidate_exam_id")
    private CandidateExam candidateExam;

    // Many-to-One relationship with Question
    @ManyToOne
    @MapsId("questionId") // maps the composite id part to the questionId
    @JoinColumn(name = "question_id")
    private Question question;

    // Many-to-One relationship with Section
    @ManyToOne
    @MapsId("sectionId") // maps the composite id part to the sectionId
    @JoinColumn(name = "section_id")
    private Section section;

    // Default constructor (required by JPA)
    public CandidateExamQuestion() {}

    // Constructor to initialize the CandidateExamQuestion
    public CandidateExamQuestion(CandidateExam candidateExam, Question question, Section section) {
        this.candidateExam = candidateExam;
        this.question = question;
        this.section = section;
        this.id = new CandidateExamQuestionId(candidateExam.getCandidateExamId(), question.getQuestionId(), section.getSectionId());
    }

    // Getters and setters
    public CandidateExamQuestionId getId() {
        return id;
    }

    public void setId(CandidateExamQuestionId id) {
        this.id = id;
    }

    public CandidateExam getCandidateExam() {
        return candidateExam;
    }

    public void setCandidateExam(CandidateExam candidateExam) {
        this.candidateExam = candidateExam;
    }

    public Question getQuestion() {
        return question;
    }

    public void setQuestion(Question question) {
        this.question = question;
    }

    public Section getSection() {
        return section;
    }

    public void setSection(Section section) {
        this.section = section;
    }
}