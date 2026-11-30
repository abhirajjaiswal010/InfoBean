from db.connection import get_connection
from models.emp_model import Employee


class EmpDao:
    def check_employee(self, emp_id):
        con = None
        cursor = None

        try:
            con = get_connection()

            if con is None:
                return False
            cursor = con.cursor()
            query = """select * from employee where emp_id=%s"""
            cursor.execute(query, (emp_id,))
            result = cursor.fetchone()

            return result is not None

        except Exception as e:
            print("DAO error", e)
            return False
        finally:
            if cursor:
                cursor.close()
            if con:
                con.close()

    def add_emp(self, emp):
        con = None
        cursor = None

        try:
            con = get_connection()

            if con is None:
                return False

            cursor = con.cursor()

            query = """
                INSERT INTO employee
                (emp_id, emp_name, department, salary, experience)
                VALUES (%s, %s, %s, %s, %s)
                """

            values = (
                emp.emp_id,
                emp.emp_name,
                emp.department,
                emp.salary,
                emp.experience,
            )

            cursor.execute(query, values)

            con.commit()

            return True

        except Exception as e:
            print("DAO Error:", e)
            return False

        finally:
            if cursor:
                cursor.close()

            if con:
                con.close()

    def update_employee(self, emp_id, emp_name, salary):

        con = None
        cursor = None

        try:
            con = get_connection()

            if con is None:
                return False

            cursor = con.cursor()

            query = """
                UPDATE employee
                SET emp_name = %s, salary = %s
                WHERE emp_id = %s
            """

            values = (emp_name, salary, emp_id)

            cursor.execute(query, values)

            con.commit()

            if cursor.rowcount > 0:
                return True
            else:
                return False

        except Exception as e:
            print("DAO Error:", e)
            return False

        finally:
            if cursor:
                cursor.close()

            if con:
                con.close()

    def get_all_employees(self):

        con = None
        cursor = None

        employees = []

        try:
            con = get_connection()

            if con is None:
                return employees

            cursor = con.cursor()

            query = """
                SELECT emp_id, emp_name, department, salary, experience
                FROM employee
                ORDER BY salary ASC
            """

            cursor.execute(query)

            records = cursor.fetchall()

            for row in records:

                emp = Employee(row[0], row[1], row[2], row[3], row[4])

                employees.append(emp)

            return employees

        except Exception as e:
            print("DAO Error:", e)
            return employees

        finally:
            if cursor:
                cursor.close()

            if con:
                con.close()

    def get_department_report(self, department):
        con = None
        cursor = None
        employees = []

        try:
            con = get_connection()

            if con is None:
                return employees
            cursor = con.cursor()

            query = """
select emp_id,emp_name,department,salary,experience
from employee
where department=%s"""
            cursor.execute(query, (department,))
            records = cursor.fetchall()

            for row in records:
                emp = Employee(
                    row[0],
                    row[1],
                    row[2],
                    row[3],
                    row[4],
                )
                employees.append(emp)
            return employees
        except Exception as e:
            print("Dao Error", e)
            return employees

        finally:
            if cursor:
                cursor.close()
            if con:
                con.close()

    def get_department_summary(self, department):
        con = None
        cursor = None

        try:
            con = get_connection()
            if con is None:
                return None
            cursor = con.cursor()

            query = """
            select count(*),avg(salary)
            from employee
            where department=%s

            """
            cursor.execute(query, (department,))
            result = cursor.fetchone()
            return result
        except Exception as e:
            print("DAO Error", e)
            return None

        finally:
            if cursor:
                cursor.close()
            if con:
                con.close()

    def increment_salary(self, department, percentage):
        con = None
        cursor = None

        try:
            con = get_connection()

            if con is None:
                return 0

            cursor = con.cursor()

            query = """
            update employee
            set salary=salary+(salary*%s/100)
            where department=%s"""
            values = (percentage, department)

            cursor.execute(query, values)
            con.commit()
            return cursor.rowcount

        except Exception as e:
            print("DAO error", e)
            return 0
        finally:
            if cursor:
                cursor.close()

            if con:
                con.close()

    def get_highest_paid(self):
        con = None
        cursor = None
        employees = []

        try:
            con = get_connection()

            if con is None:
                return employees

            cursor = con.cursor()

            query = """
            select * from employee where salary in (select max(salary) from employee)"""

            cursor.execute(query)
            result = cursor.fetchall()

            for row in result:
                emp = Employee(row[0], row[1], row[2], row[3], row[4])
                employees.append(emp)

            return employees

        except Exception as e:
            print("DAO Error", e)
            return employees
        finally:
            if cursor:
                cursor.close()
            if con:
                con.close()

    def get_emp_above_avg(self):
        con = None
        cursor = None
        employees = []

        try:
            con = get_connection()

            if con is None:
                return employees

            cursor = con.cursor()

            query = """
            select * from employee where salary >(select avg(salary) from employee)"""

            cursor.execute(query)
            result = cursor.fetchall()

            for row in result:
                emp = Employee(row[0], row[1], row[2], row[3], row[4])
                employees.append(emp)

            return employees

        except Exception as e:
            print("DAO Error", e)
            return employees
        finally:
            if cursor:
                cursor.close()
            if con:
                con.close()
