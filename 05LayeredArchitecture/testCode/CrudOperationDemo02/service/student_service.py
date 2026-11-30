from dao.student_dao import StudentDAO
from model.student_model import Student


class StudentService:

    def __init__(self):
        self.student_dao = StudentDAO()

    def create_student(self, std_id, std_name, age, mark):

        if not std_name or not std_id:
            return {"Enter name or id"}
        if age < 0 and age > 100:
            return {"Invalid Age"}
        if mark < 0 and mark > 100:
            return {"Invalid Mark"}

        student = Student(std_id, std_name, age, mark)

        student_id = self.student_dao.create_student(student)

        return student_id

    def get_all_student(self):

        student = self.student_dao.get_all_student()

        return student

    def get_student_by_id(self, std_id):

        if std_id <= 0:
            return None

        std = self.student_dao.get_student_by_id(std_id)

        return std

    def update_student(self, std_id, std_name, age, mark):

        if std_id < 0:
            print("Invalid Id")
            return
        if not std_name:
            print("Empy Name ")
            return
        if age < 0 and age > 100:
            print("Invalid age")
            return
        if mark < 0 and mark > 100:
            print("Invalid Mark")
            return

        result = self.student_dao.get_student_by_id(std_id)
        if not result:
            print("NOt found ")
            return

        update_std = Student(std_id, std_name, age, mark)

        result1 = self.student_dao.update_student(std_id, update_std)
        return result1

    def delete_student(self, std_id):

        if std_id <0:
            return False

        result = self.student_dao.delete_student(std_id)

        return result
