CREATE DATABASE IF NOT EXISTS online_exam;

USE online_exam;

CREATE TABLE Admins (
    admin_id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    role ENUM('SuperAdmin', 'ExamManager', 'ContentManager') DEFAULT 'SuperAdmin',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE Candidates (
    candidate_id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone_number VARCHAR(20),
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('Active', 'Inactive', 'Blocked') DEFAULT 'Active'
);

CREATE TABLE Sections (
    section_id INT PRIMARY KEY AUTO_INCREMENT,
    section_name VARCHAR(255) NOT NULL UNIQUE,
    description TEXT
);

CREATE TABLE Questions (
    question_id INT PRIMARY KEY AUTO_INCREMENT,
    section_id INT,
    question_text TEXT NOT NULL,
    marks INT DEFAULT 1,
    correct_answer VARCHAR(255) NOT NULL,
    question_type ENUM('MCQ', 'True/False', 'Short Answer') DEFAULT 'MCQ',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (section_id) REFERENCES Sections(section_id)
);

CREATE TABLE Choices (
    choice_id INT PRIMARY KEY AUTO_INCREMENT,
    question_id INT,
    choice_text VARCHAR(255) NOT NULL,
    is_correct BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (question_id) REFERENCES Questions(question_id)
);

CREATE TABLE Exams (
    exam_id INT PRIMARY KEY AUTO_INCREMENT,
    exam_name VARCHAR(255) NOT NULL,
    description TEXT,
    total_time INT NOT NULL,
    start_time TIMESTAMP,
    end_time TIMESTAMP
);

CREATE TABLE Exam_Sections (
    exam_id INT,
    section_id INT,
    questions_count INT DEFAULT 10,
    PRIMARY KEY (exam_id, section_id),
    FOREIGN KEY (exam_id) REFERENCES Exams(exam_id),
    FOREIGN KEY (section_id) REFERENCES Sections(section_id)
);

CREATE TABLE Exam_Assignments (
    assignment_id INT PRIMARY KEY AUTO_INCREMENT,
    candidate_id INT,
    exam_id INT,
    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('Assigned', 'Started', 'Completed') DEFAULT 'Assigned',
    FOREIGN KEY (candidate_id) REFERENCES Candidates(candidate_id),
    FOREIGN KEY (exam_id) REFERENCES Exams(exam_id)
);

CREATE TABLE Candidate_Exams (
    candidate_exam_id INT PRIMARY KEY AUTO_INCREMENT,
    candidate_id INT,
    exam_id INT,
    start_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    end_time TIMESTAMP,
    status ENUM('Started', 'Completed', 'Expired') DEFAULT 'Started',
    total_score INT,
    FOREIGN KEY (candidate_id) REFERENCES Candidates(candidate_id),
    FOREIGN KEY (exam_id) REFERENCES Exams(exam_id)
);

CREATE TABLE Candidate_Exam_Questions (
    candidate_exam_id INT,
    question_id INT,
    section_id INT,
    PRIMARY KEY (candidate_exam_id, question_id),
    FOREIGN KEY (candidate_exam_id) REFERENCES Candidate_Exams(candidate_exam_id),
    FOREIGN KEY (question_id) REFERENCES Questions(question_id),
    FOREIGN KEY (section_id) REFERENCES Sections(section_id)
);

CREATE TABLE Candidate_Answers (
    answer_id INT PRIMARY KEY AUTO_INCREMENT,
    candidate_exam_id INT,
    question_id INT,
    candidate_answer TEXT,
    is_correct BOOLEAN,
    marks INT DEFAULT 0,
    FOREIGN KEY (candidate_exam_id) REFERENCES Candidate_Exams(candidate_exam_id),
    FOREIGN KEY (question_id) REFERENCES Questions(question_id)
);

CREATE TABLE Exam_Results (
    result_id INT PRIMARY KEY AUTO_INCREMENT,
    candidate_exam_id INT,
    total_score INT,
    section_scores JSON,
    passed BOOLEAN,
    result_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (candidate_exam_id) REFERENCES Candidate_Exams(candidate_exam_id)
);
