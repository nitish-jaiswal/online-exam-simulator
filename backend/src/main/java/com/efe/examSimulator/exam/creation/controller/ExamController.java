package com.efe.examSimulator.exam.creation.controller;

import com.efe.examSimulator.exam.creation.dto.CreateExamRequest;
import com.efe.examSimulator.exam.creation.models.Exam;
import com.efe.examSimulator.exam.creation.models.ExamSection;
import com.efe.examSimulator.exam.creation.models.ExamSectionId;
import com.efe.examSimulator.exam.creation.repository.ExamRepository;
import com.efe.examSimulator.exam.creation.repository.ExamSectionRepository;
import com.efe.examSimulator.questionbank.repository.SectionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/exam")
@CrossOrigin(origins = "*")
public class ExamController {

    @Autowired
    private ExamRepository examRepository;

    @Autowired
    private ExamSectionRepository examSectionRepository;

    @Autowired
    private SectionRepository sectionRepository;

    @PostMapping("/create")
    public String createExam(@RequestBody CreateExamRequest createExamRequest) {

        // Step 1: Create the Exam
        Exam exam = new Exam();
        exam.setExamName(createExamRequest.getExamName());
        exam.setDescription(createExamRequest.getDescription());
        exam.setTotalTime(createExamRequest.getTotalTime());
        exam.setStartTime(LocalDateTime.parse(createExamRequest.getStartTime()));
        exam.setEndTime(LocalDateTime.parse(createExamRequest.getEndTime()));

        // Save the Exam to get the examId (generated)
        Exam savedExam = examRepository.save(exam);

        // Step 2: Create the ExamSections and link them to the Exam
        List<ExamSection> examSections = new ArrayList<>();
        for (CreateExamRequest.Section section : createExamRequest.getSections()) {
            ExamSection examSection = new ExamSection();

            // Create ExamSectionId object and set the examId and sectionId
            ExamSectionId examSectionId = new ExamSectionId();
            examSectionId.setExamId(savedExam.getExamId()); // Set examId from saved exam
            examSectionId.setSectionId(section.getSectionId()); // Set sectionId from request

            // Set ExamSectionId in ExamSection
            examSection.setId(examSectionId);
            examSection.setQuestionsCount(section.getQuestionsCount());

            // Set other properties
            examSection.setExam(savedExam);
            examSection.setSection(sectionRepository.findById(section.getSectionId()).orElseThrow());

            examSections.add(examSection);
        }

        // Save the created ExamSections
        examSectionRepository.saveAll(examSections);

        // Return a success message
        return "Exam created successfully!";
    }
}



//package com.efe.examSimulator.exam.creation.controller;
//
//import com.efe.examSimulator.exam.creation.dto.CreateExamRequest;
//import com.efe.examSimulator.exam.creation.models.Exam;
//import com.efe.examSimulator.exam.creation.models.ExamSection;
//import com.efe.examSimulator.exam.creation.models.ExamSectionId;
//import com.efe.examSimulator.exam.creation.service.ExamService;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.http.HttpStatus;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.PostMapping;
//import org.springframework.web.bind.annotation.RequestBody;
//import org.springframework.web.bind.annotation.RequestMapping;
//import org.springframework.web.bind.annotation.RestController;
//
//import java.time.LocalDateTime;
//import java.time.format.DateTimeFormatter;
//
//@RestController
//@RequestMapping("/api/exams")
//public class ExamController {
//
//    @Autowired
//    private ExamService examService;
//
//    // Create exam endpoint
//    @PostMapping
//    public ResponseEntity<Exam> createExam(@RequestBody CreateExamRequest createExamRequest) {
//        try {
//            // Parse startTime and endTime from String to LocalDateTime
//            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm");
//            LocalDateTime startTime = LocalDateTime.parse(createExamRequest.getStartTime(), formatter);
//            LocalDateTime endTime = LocalDateTime.parse(createExamRequest.getEndTime(), formatter);
//
//            // Create exam
//            Exam exam = new Exam(
//                    createExamRequest.getExamName(),
//                    createExamRequest.getDescription(),
//                    createExamRequest.getTotalTime(),
//                    startTime,
//                    endTime
//            );
//
//            // Create sections
////            for (CreateExamRequest.Section section : createExamRequest.getSections()) {
////                ExamSection examSection = new ExamSection();
////                examSection.setExam(exam);
////                examSection.setSectionId(section.getSectionId());
////                examSection.setQuestionsCount(section.getQuestionsCount());
////                exam.getExamSections().add(examSection);
////            }
//
//            for (CreateExamRequest.Section section : createExamRequest.getSections()) {
//                // Create ExamSection object
//                ExamSection examSection = new ExamSection();
//
//                // Create ExamSectionId object and set both examId and sectionId
//                ExamSectionId examSectionId = new ExamSectionId();
//                examSectionId.setExamId(exam.getExamId()); // Use the examId of the newly created exam
//                examSectionId.setSectionId(section.getSectionId()); // Use the sectionId from the request
//
//                // Set the composite ID in the ExamSection
//                examSection.setId(examSectionId);
//                examSection.setQuestionsCount(section.getQuestionsCount());
//
//                // Set other properties as needed
//                examSection.setExam(exam);
//                examSection.setSection(sectionRepository.findById(section.getSectionId()).orElseThrow());
//
//                examSections.add(examSection);
//            }
//
//
//            // Save exam with sections
//            Exam savedExam = examService.createExam(exam);
//
//            return new ResponseEntity<>(savedExam, HttpStatus.CREATED);
//        } catch (Exception e) {
//            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
//        }
//    }
//}
