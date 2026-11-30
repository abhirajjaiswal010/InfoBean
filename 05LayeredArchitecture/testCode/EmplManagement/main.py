from models.emp_model import Employee
from service.emp_service import Emp_service

service = Emp_service()

while True:
    print("""\n========== EMPLOYEE PAYROLL MANAGEMENT SYSTEM ==========

1. Add Employee
2. Update Employee
3. Display All Employees
4. Department-wise Employee Report
5. Salary Increment
6. Display Highest Paid Employee
7. Display Employees Above Average Salary
8. Exit

========================================================""")

    choice = int(input("\nEnter Your Choice :"))

    match choice:
        case 1:

            print("\n ADD EMPLOYEE")
            id = int(input("\nEnter ID : "))
            name = input("Enter Name :")
            dept = input("Enter Department :")
            salary = int(input("Enter Salary :"))
            exp = int(input("Enter Experience :"))

            emp = Employee(id, name, dept, salary, exp)

            result = service.service_add_employee(emp)

            print(result)
            print("\n ✅ Operation DONE")

        case 2:
            print("\n UDATE EMPLOYEE")
            id = int(input("\nEnter ID : "))
            name = input("Enter Name :")
            salary = int(input("Enter Salary :"))

            result = service.service_update_employee(id, name, salary)

            print(result)
            print("\n ✅ Operation DONE")

        case 3:
            print("\n DISPLAY ALL EMPLOYEES")

            employees = service.service_display_employee()

            if len(employees) > 0:
                for emp in employees:
                    print("\nEmployee ID:", emp.emp_id)
                    print("Name:", emp.emp_name)
                    print("Department:", emp.department)
                    print("Salary:", emp.salary)
                    print("Experience:", emp.experience)
                    print("-----------------------------")

        case 4:
            print("\n DEPARTMENT-WISE REPORT")
            department = input("\nEnter Department : ")
            service.service_department_wise_report(department)

        case 5:
            print("\n INCREMENT SALARY")

            department = input("Enter Department: ")
            percentage = float(input("Enter Increment Percentage: "))

            service.service_salary_increment(department, percentage)
        case 6:
            service.service_highest_paid_employee()
        case 7:
            service.service_emp_above_avg_salary()
        case 8:
            print("\nThanks For Using Employee System ☺️")
            break
        case _:
            print("Enter Valid Choice")
