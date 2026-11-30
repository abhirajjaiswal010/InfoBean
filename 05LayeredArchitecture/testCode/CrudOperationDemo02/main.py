from service.student_service import StudentService
from tabulate import tabulate

while True:

    student_service = StudentService()

    print("\n=========Student Management System ========")
    print("1.Create A Student")
    print("2.Display Student")
    print("3.Get User By ID")
    print("4.Update Student ")
    print("5.Delete Student ")
    print("0.Exit")

    choice = int(input("\nEnter Choices :"))

    match choice:
        case 1:
            print("\n====Add Student====")
            id = int(input("Enter Id :"))
            name = input("Enter Name :")
            age = int(input("Enter Age:"))
            mark = int(input("Enter Marks : "))

            result = student_service.create_student(id, name, age, mark)

            if result:

                print("Added Successfully")
                print(f"Employee ID :{result}")
            else:
                print("Not Added")

        case 2:
            print("\n=====Display All Student=====")

            result = student_service.get_all_student()

            if not result:
                print("No student found")
            else:
                data = []
                header = ["std_id", "std_name", "age", "marks"]

                for r in result:
                    data.append([r.std_id, r.std_name, r.age, r.mark])
                print(tabulate(data, headers=header, tablefmt="rounded_grid"))

        case 3:
            print("\n======Search Student=======")
            id = int(input("Enter Student Id : "))

            result = student_service.get_student_by_id(id)

            if result:
                print("\nStudent Found ")
                print(f"\nStudent Id : {result.std_id}")
                print(f"Student Name : {result.std_name}")
                print(f"Student Age :  {result.age}")
                print(f"Student Mark : {result.mark}")

            else:
                print(f"Student Not Found of ID: {id}")

        case 4:
            print("\n=====Update Student By Id======")
            #1. check id is here or not
            id=int(input("Enter ID :"))
            result=student_service.get_student_by_id(id)

            if not result:
                print("Student Is Not Found By YOur ID")
            else:
                print("\nEnter Details ")

                name=input("Enter Name : ")
                age=int(input("Enter Age :"))
                mark=int(input("Enter Marks"))
                result1=student_service.update_student(id,name,age,mark)

                if result1:
                    print("Student Updated Success")
                else:
                    print("Student Updated Failed")
        
        case 5:
            print("\n=====Delete Employeee=====")
            id=int(input("Enter ID :"))
            result=student_service.get_student_by_id(id)

            if not result:
                print("Student Is Not Found By YOur ID")
            else:
                result=student_service.delete_student(id)
                if result:
                    print("delete Success")
                else:
                    print("Delete Failed")



        case 0:
            print("\n Thank You For Using the System")
            break

        case _:
            print("Enter Valid Choice !!!!")
