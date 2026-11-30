CREATE DATABASE company_db;

USE company_db;

CREATE TABLE employee (
    emp_id INT PRIMARY KEY,
    emp_name VARCHAR(50),
    department VARCHAR(30),
    salary DECIMAL(10,2),
    experience INT
);

INSERT INTO employee VALUES
(101, 'Amit', 'IT', 45000, 3),
(102, 'Rahul', 'HR', 35000, 5),
(103, 'Priya', 'IT', 60000, 7),
(104, 'Neha', 'Finance', 50000, 4),
(105, 'Rohit', 'IT', 30000, 2);