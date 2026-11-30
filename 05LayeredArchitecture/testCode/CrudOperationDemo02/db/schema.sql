CREATE DATABASE if NOT EXISTS SchoolManagementCRUD;
USE SchoolManagementCRUD;

CREATE TABLE if NOT EXISTS student (
    std_id INT PRIMARY KEY ,
    std_name VARCHAR(100) NOT NULL,
    age INT NOT NULL,
    marks INT NOT NULL
    
);

INSERT ignore INTO student (std_id, std_name, age, marks)
VALUES
(1, 'Abhiraj', 21, 92),
(2, 'Rahul', 22, 85),
(3, 'Priya', 20, 95),
(4, 'Aman', 21, 78),
(5, 'Sneha', 22, 88);

SELECT * FROM student;
desc student;
