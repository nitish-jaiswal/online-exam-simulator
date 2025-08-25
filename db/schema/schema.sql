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



-- ============================================
-- CHOICES FOR ALL QUESTIONS (200 rows)
-- ============================================

-- Aptitude Section (Q1–Q10)
INSERT INTO Choices (question_id, choice_text, is_correct) VALUES
-- Q1: Profit %
(1, '25%', TRUE),
(1, '20%', FALSE),
(1, '30%', FALSE),
(1, '15%', FALSE),

-- Q2: Train length
(2, '150 meters', TRUE),
(2, '120 meters', FALSE),
(2, '180 meters', FALSE),
(2, '100 meters', FALSE),

-- Q3: Average
(3, '5.5', TRUE),
(3, '6.0', FALSE),
(3, '4.5', FALSE),
(3, '10', FALSE),

-- Q4: Work problem
(4, '16 days', TRUE),
(4, '12 days', FALSE),
(4, '10 days', FALSE),
(4, '8 days', FALSE),

-- Q5: CI
(5, '1050', TRUE),
(5, '1000', FALSE),
(5, '1100', FALSE),
(5, '950', FALSE),

-- Q6: SI Rate
(6, '6%', TRUE),
(6, '5%', FALSE),
(6, '8%', FALSE),
(6, '10%', FALSE),

-- Q7: Ratio numbers
(7, '24 and 40', TRUE),
(7, '18 and 46', FALSE),
(7, '30 and 34', FALSE),
(7, '20 and 44', FALSE),

-- Q8: Number
(8, '400', TRUE),
(8, '200', FALSE),
(8, '300', FALSE),
(8, '500', FALSE),

-- Q9: Boat downstream
(9, '3 hours', TRUE),
(9, '4 hours', FALSE),
(9, '6 hours', FALSE),
(9, '2 hours', FALSE),

-- Q10: Rectangle area
(10, '200', TRUE),
(10, '180', FALSE),
(10, '240', FALSE),
(10, '300', FALSE);

-- Logical Reasoning Section (Q11–Q20)
INSERT INTO Choices (question_id, choice_text, is_correct) VALUES
-- Q11: Series
(11, '30', TRUE),
(11, '28', FALSE),
(11, '26', FALSE),
(11, '32', FALSE),

-- Q12: Relations
(12, 'Brother', TRUE),
(12, 'Sister', FALSE),
(12, 'Cousin', FALSE),
(12, 'Uncle', FALSE),

-- Q13: Code
(13, 'EPH', TRUE),
(13, 'EOF', FALSE),
(13, 'ENF', FALSE),
(13, 'DPG', FALSE),

-- Q14: Odd
(14, 'Carrot', TRUE),
(14, 'Apple', FALSE),
(14, 'Mango', FALSE),
(14, 'Banana', FALSE),

-- Q15: Angle
(15, '7.5 degrees', TRUE),
(15, '15 degrees', FALSE),
(15, '30 degrees', FALSE),
(15, '45 degrees', FALSE),

-- Q16: Photo relation
(16, 'Son', TRUE),
(16, 'Brother', FALSE),
(16, 'Cousin', FALSE),
(16, 'Father', FALSE),

-- Q17: Cost
(17, 'Rs. 42', TRUE),
(17, 'Rs. 36', FALSE),
(17, 'Rs. 40', FALSE),
(17, 'Rs. 45', FALSE),

-- Q18: Last position
(18, 'C', TRUE),
(18, 'D', FALSE),
(18, 'E', FALSE),
(18, 'A', FALSE),

-- Q19: Missing series
(19, '28', TRUE),
(19, '30', FALSE),
(19, '32', FALSE),
(19, '27', FALSE),

-- Q20: Statement logic
(20, 'Some roses are beautiful.', TRUE),
(20, 'All flowers are roses.', FALSE),
(20, 'All beautiful are roses.', FALSE),
(20, 'None of the above', FALSE);

-- Programming Section (Q21–Q30)
INSERT INTO Choices (question_id, choice_text, is_correct) VALUES
-- Q21: Java println
(21, '54', FALSE),
(21, '234', TRUE),
(21, 'Error', FALSE),
(21, '23', FALSE),

-- Q22: Not language
(22, 'HTML', TRUE),
(22, 'Python', FALSE),
(22, 'Java', FALSE),
(22, 'C++', FALSE),

-- Q23: C struct ptr
(23, '->', TRUE),
(23, '.', FALSE),
(23, '*', FALSE),
(23, '&', FALSE),

-- Q24: FIFO
(24, 'Queue', TRUE),
(24, 'Stack', FALSE),
(24, 'Heap', FALSE),
(24, 'Tree', FALSE),

-- Q25: Sorting O(n log n)
(25, 'Merge Sort', TRUE),
(25, 'Bubble Sort', FALSE),
(25, 'Insertion Sort', FALSE),
(25, 'Selection Sort', FALSE),

-- Q26: Python 5/2
(26, '2.5', TRUE),
(26, '2', FALSE),
(26, '3', FALSE),
(26, '5', FALSE),

-- Q27: Java inheritance
(27, 'extends', TRUE),
(27, 'implements', FALSE),
(27, 'inherit', FALSE),
(27, 'super', FALSE),

-- Q28: Mother language
(28, 'C', TRUE),
(28, 'Java', FALSE),
(28, 'Pascal', FALSE),
(28, 'Python', FALSE),

-- Q29: JS strict eq
(29, '===', TRUE),
(29, '==', FALSE),
(29, '=', FALSE),
(29, '!==', FALSE),

-- Q30: Binary search
(30, 'O(log n)', TRUE),
(30, 'O(n)', FALSE),
(30, 'O(n log n)', FALSE),
(30, 'O(n^2)', FALSE);

-- Database Section (Q31–Q40)
INSERT INTO Choices (question_id, choice_text, is_correct) VALUES
-- Q31: Remove table
(31, 'DROP', TRUE),
(31, 'DELETE', FALSE),
(31, 'REMOVE', FALSE),
(31, 'TRUNCATE', FALSE),

-- Q32: Transitive dep
(32, '3NF', TRUE),
(32, '1NF', FALSE),
(32, '2NF', FALSE),
(32, 'BCNF', FALSE),

-- Q33: MySQL port
(33, '3306', TRUE),
(33, '1521', FALSE),
(33, '1433', FALSE),
(33, '8080', FALSE),

-- Q34: SQL filter
(34, 'WHERE', TRUE),
(34, 'HAVING', FALSE),
(34, 'GROUP BY', FALSE),
(34, 'ORDER BY', FALSE),

-- Q35: ACID
(35, 'Atomicity, Consistency, Isolation, Durability', TRUE),
(35, 'Accuracy, Consistency, Integrity, Durability', FALSE),
(35, 'Atomicity, Clarity, Integrity, Dependability', FALSE),
(35, 'None of these', FALSE),

-- Q36: Join
(36, 'INNER JOIN', TRUE),
(36, 'LEFT JOIN', FALSE),
(36, 'FULL JOIN', FALSE),
(36, 'CROSS JOIN', FALSE),

-- Q37: Change structure
(37, 'ALTER', TRUE),
(37, 'UPDATE', FALSE),
(37, 'MODIFY', FALSE),
(37, 'CHANGE', FALSE),

-- Q38: Index type
(38, 'B-Tree', TRUE),
(38, 'HashMap', FALSE),
(38, 'Array', FALSE),
(38, 'Heap', FALSE),

-- Q39: DELETE vs TRUNCATE
(39, 'DELETE removes rows, TRUNCATE removes all quickly', TRUE),
(39, 'Both same', FALSE),
(39, 'DELETE faster', FALSE),
(39, 'TRUNCATE logs each row', FALSE),

-- Q40: Grant privs
(40, 'GRANT', TRUE),
(40, 'PERMIT', FALSE),
(40, 'ALLOW', FALSE),
(40, 'AUTHORIZE', FALSE);

-- General Knowledge Section (Q41–Q50)
INSERT INTO Choices (question_id, choice_text, is_correct) VALUES
-- Q41: PM India
(41, 'Narendra Modi', TRUE),
(41, 'Rahul Gandhi', FALSE),
(41, 'Amit Shah', FALSE),
(41, 'Manmohan Singh', FALSE),

-- Q42: Red Planet
(42, 'Mars', TRUE),
(42, 'Venus', FALSE),
(42, 'Jupiter', FALSE),
(42, 'Saturn', FALSE),

-- Q43: UN HQ
(43, 'New York', TRUE),
(43, 'Geneva', FALSE),
(43, 'Paris', FALSE),
(43, 'London', FALSE),

-- Q44: Largest ocean
(44, 'Pacific Ocean', TRUE),
(44, 'Atlantic Ocean', FALSE),
(44, 'Indian Ocean', FALSE),
(44, 'Arctic Ocean', FALSE),

-- Q45: Independence year
(45, '1947', TRUE),
(45, '1950', FALSE),
(45, '1945', FALSE),
(45, '1937', FALSE),

-- Q46: National animal
(46, 'Tiger', TRUE),
(46, 'Lion', FALSE),
(46, 'Elephant', FALSE),
(46, 'Peacock', FALSE),

-- Q47: Light bulb
(47, 'Thomas Edison', TRUE),
(47, 'Nikola Tesla', FALSE),
(47, 'James Watt', FALSE),
(47, 'Alexander Graham Bell', FALSE),

-- Q48: 2024 Olympics
(48, 'Paris', TRUE),
(48, 'Tokyo', FALSE),
(48, 'Los Angeles', FALSE),
(48, 'London', FALSE),

-- Q49: Smallest continent
(49, 'Australia', TRUE),
(49, 'Europe', FALSE),
(49, 'Antarctica', FALSE),
(49, 'South America', FALSE),

-- Q50: Currency Japan
(50, 'Yen', TRUE),
(50, 'Won', FALSE),
(50, 'Dollar', FALSE),
(50, 'Rupee', FALSE);


