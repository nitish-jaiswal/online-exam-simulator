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
    status ENUM('Started', 'Completed', 'Pending') DEFAULT 'Pending',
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

-- =========================
-- Insert Sections (5)
-- =========================
INSERT INTO Sections (section_name, description) VALUES
('Aptitude', 'Covers quantitative aptitude questions.'),
('Logical Reasoning', 'Covers logical puzzles and reasoning skills.'),
('Programming', 'Covers coding and general programming concepts.'),
('Database', 'Covers SQL and database management concepts.'),
('General Knowledge', 'Covers current affairs and general knowledge.');

-- =========================
-- Insert Questions (10 per section)
-- =========================
-- Aptitude Section (id = 1)
INSERT INTO Questions (section_id, question_text, marks, question_type) VALUES
(1, 'If the cost price is Rs. 200 and the selling price is Rs. 250, what is the profit percentage?', 2, 'MCQ'),
(1, 'A train running at 60 km/h crosses a pole in 9 seconds. What is the length of the train?', 2, 'MCQ'),
(1, 'What is the average of first 10 natural numbers?', 1, 'MCQ'),
(1, 'If 12 men can complete a work in 8 days, how long will 6 men take?', 2, 'MCQ'),
(1, 'The compound interest on Rs. 5000 at 10% per annum for 2 years is?', 2, 'MCQ'),
(1, 'A sum of Rs. 500 at simple interest amounts to Rs. 650 in 5 years. What is the rate of interest?', 2, 'MCQ'),
(1, 'The ratio of two numbers is 3:5. If their sum is 64, find the numbers.', 2, 'MCQ'),
(1, 'If 20% of a number is 80, what is the number?', 1, 'MCQ'),
(1, 'Speed of a boat in still water is 12 km/h. If the speed of the stream is 4 km/h, how long will it take to go 48 km downstream?', 2, 'MCQ'),
(1, 'If the perimeter of a rectangle is 60 and its length is 20, what is its area?', 2, 'MCQ');

-- Logical Reasoning Section (id = 2)
INSERT INTO Questions (section_id, question_text, marks, question_type) VALUES
(2, 'Find the next number in the series: 2, 6, 12, 20, ?', 2, 'MCQ'),
(2, 'If A is the brother of B and B is the sister of C, how is C related to A?', 1, 'MCQ'),
(2, 'In a certain code, CAT is written as DBU. How is DOG written?', 2, 'MCQ'),
(2, 'Which is the odd one out: Apple, Mango, Banana, Carrot?', 1, 'MCQ'),
(2, 'A clock shows 3:15. What is the angle between the hands?', 2, 'MCQ'),
(2, 'Pointing to a photograph, Ramesh said, "He is the son of my grandfather’s only son." Who is the person?', 2, 'MCQ'),
(2, 'If 3 pens cost Rs. 18, how much will 7 pens cost?', 1, 'MCQ'),
(2, 'Five persons are standing in a line. A is in front of B, C is behind D, D is behind B. Who is at the last position?', 2, 'MCQ'),
(2, 'Choose the missing number: 7, 14, 21, ?, 35', 1, 'MCQ'),
(2, 'If all roses are flowers and some flowers are beautiful, then:', 2, 'MCQ');

-- Programming Section (id = 3)
INSERT INTO Questions (section_id, question_text, marks, question_type) VALUES
(3, 'What is the output of: System.out.println(2+3+"4"); in Java?', 2, 'MCQ'),
(3, 'Which of the following is not a programming language? (Python, Java, HTML, C++)', 1, 'MCQ'),
(3, 'In C, which symbol is used to access a structure member through a pointer?', 2, 'MCQ'),
(3, 'Which data structure works on FIFO?', 1, 'MCQ'),
(3, 'Which sorting algorithm has O(n log n) complexity in average case?', 2, 'MCQ'),
(3, 'What will be the output of: 5/2 in Python 3?', 2, 'MCQ'),
(3, 'Which keyword is used to inherit a class in Java?', 1, 'MCQ'),
(3, 'Which language is known as the "mother of all languages"?', 2, 'MCQ'),
(3, 'In JavaScript, which symbol is used for strict equality?', 1, 'MCQ'),
(3, 'What is the time complexity of binary search?', 2, 'MCQ');

-- Database Section (id = 4)
INSERT INTO Questions (section_id, question_text, marks, question_type) VALUES
(4, 'Which SQL keyword is used to remove a table permanently?', 2, 'MCQ'),
(4, 'Which normal form eliminates transitive dependency?', 2, 'MCQ'),
(4, 'What is the default port number of MySQL?', 1, 'MCQ'),
(4, 'Which clause is used to filter rows in SQL?', 1, 'MCQ'),
(4, 'What does ACID stand for in DBMS?', 2, 'MCQ'),
(4, 'Which join returns rows when there is a match in one table?', 2, 'MCQ'),
(4, 'In SQL, what is the command to change a table structure?', 2, 'MCQ'),
(4, 'Which indexing technique is used in MySQL for faster retrieval?', 2, 'MCQ'),
(4, 'What is the difference between DELETE and TRUNCATE?', 2, 'MCQ'),
(4, 'Which command is used to grant privileges to users?', 2, 'MCQ');

-- General Knowledge Section (id = 5)
INSERT INTO Questions (section_id, question_text, marks, question_type) VALUES
(5, 'Who is the current Prime Minister of India?', 1, 'MCQ'),
(5, 'Which planet is known as the Red Planet?', 1, 'MCQ'),
(5, 'Where are the headquarters of the United Nations?', 1, 'MCQ'),
(5, 'Which is the largest ocean in the world?', 1, 'MCQ'),
(5, 'In which year did India gain independence?', 1, 'MCQ'),
(5, 'What is the national animal of India?', 1, 'MCQ'),
(5, 'Who invented the light bulb?', 1, 'MCQ'),
(5, 'Which country hosted the 2024 Olympics?', 1, 'MCQ'),
(5, 'Which is the smallest continent?', 1, 'MCQ'),
(5, 'What is the currency of Japan?', 1, 'MCQ');

-- =========================
-- Insert Choices (4 per question, 1 correct)
-- =========================
-- Example for first 2 Aptitude questions
INSERT INTO Choices (question_id, choice_text, is_correct) VALUES
-- Q1: Profit Percentage
(1, '20%', TRUE),
(1, '25%', FALSE),
(1, '30%', FALSE),
(1, '50%', FALSE),

-- Q2: Train length
(2, '120 meters', TRUE),
(2, '100 meters', FALSE),
(2, '150 meters', FALSE),
(2, '90 meters', FALSE);

-- Example for 1 Programming question
INSERT INTO Choices (question_id, choice_text, is_correct) VALUES
-- Q21: Java Output
(21, '54', FALSE),
(21, '234', TRUE),
(21, 'Error', FALSE),
(21, '23', FALSE);

