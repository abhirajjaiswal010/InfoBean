from dao.emp_dao import EmpDao

dao = EmpDao()


class Emp_service:

    def service_add_employee(self, emp):

        if dao.check_employee(emp.emp_id):
            
            return "\n☺️  Employee ID already exists !"
        if emp.emp_id <= 0:

            return "\n🚨 Employee ID is never be negative"
        if emp.salary < 0:

            return "\n🚨 Employee Salary is never be negative  "
        if emp.experience < 0:
           
            return "\n🚨 Employee Experience is never be negative  "


        result = dao.add_emp(emp)
        if result:
            return "\n ☺️ Employee Added Successfully"
        else:
            return "\n🚨 unable to add employee"

    def service_update_employee(self,emp_id,emp_name,salary):
        if emp_id <= 0:
        
            return "\n🚨 Employee ID is never be negative"
        if salary < 0:

            return "\n🚨 Employee Salary is never be negative  "

        result=dao.update_employee(emp_id,emp_name,salary)

        if result:
            return "\n Employee detail update success"
        else:
            return "\n Employee Not Found !"

    def service_display_employee(self):
        employees=dao.get_all_employees()
        if len(employees)==0:
            print("No Employees Found")
            return []
        return employees

    def service_department_wise_report(self,department):
        employees=dao.get_department_report(department)

        if len(employees)==0:
            print("No employeess found in this department")
            return False
        result=dao.get_department_summary(department)
        print("\nDepartment :",department)
        print("\nEmployee Details :")

        for emp in employees:
            print(emp.emp_id,emp.emp_name,emp.salary)

        print("\nTotal Employees :",result[0])
        print("Average Salary :",result[1])

        return True

    def service_salary_increment(self,department,percentage):
        if percentage<0:
            return "Increment Percetage Cannot Be Negative"

        result=dao.increment_salary(department,percentage)

        if result>0:
            print("Salary Incremented Successfully")
            print("Total Employees Updated :" ,result)
            return True
        else:
            print("No employee Found In This Department !")
            return False

        

    def service_highest_paid_employee(self):
        employees = dao.get_highest_paid()

        if len(employees) == 0:
            print("No employees found!")
            return False

        print("\nHIGHEST PAID EMPLOYEE(S)")

        for emp in employees:
            print("\nEmployee ID:", emp.emp_id)
            print("Name:", emp.emp_name)
            print("Department:", emp.department)
            print("Salary:", emp.salary)

        return True

    def service_emp_above_avg_salary(self):
        
        employees = dao.get_emp_above_avg()

        if len(employees) == 0:
            print("No employees found!")
            return False

        print("\nEMPLOYEES ABOVE AVERAGE SALARY")

        for emp in employees:
            print("\nEmployee ID:", emp.emp_id)
            print("Name:", emp.emp_name)
            print("Department:", emp.department)
            print("Salary:", emp.salary)

        return True
