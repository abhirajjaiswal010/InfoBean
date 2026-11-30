
from db.database import get_connection
from model.student_model import  Student



class StudentDAO:    
    def create_student(self,student):

        connection = get_connection()

        if connection is None:
            return None

        cursor = connection.cursor()

        query = """
            INSERT ignore INTO student
            VALUES (%s, %s, %s, %s)
        """

        values = (
            student.std_id,
            student.std_name,
            student.age,
            student.mark
        )

        cursor.execute(query, values)
        connection.commit()

        student_id=student.std_id

        cursor.close()
        connection.close()

        return student_id
    
    def get_all_student(self):
        con=get_connection()

        if con is None:
            return []
        
        cur=con.cursor()

        query="select * from  student   "
        cur.execute(query)
        rows=cur.fetchall()
        students=[]

        for r in rows:
            std=Student(
                r[0],r[1],r[2],r[3]
            )
            students.append(std)
        cur.close()
        con.close()
        return students
    
    def get_student_by_id(self,std_id):
        con=get_connection()

        if con.is_connected():
            cur=con.cursor()
            query=''' select * from student where std_id=%s'''
            cur.execute(query,(std_id,))
            row=cur.fetchone()

            cur.close()
            con.close()

            if row:
                std=Student(row[0],row[1],row[2],row[3])
                return std
            else:
                print("Not Found By ID")
                return
            

        else:
            print("Connection of DB is not est")
            return
            

    def update_student(self,std_id,student):
        con=get_connection()

        if con.is_connected():
            cur=con.cursor()
            query=''' update student set std_name=%s , age=%s,mark=%s where std_id=%s'''
            values=(student.std_name,student.age,student.mark,std_id)
            cur.execute(query,values)           

            result=cur.rowcount>0 

            cur.close()
            con.close()
            return result
        else:
            print("Db is not connected")
            return 
        
    def delete_student(self,std_id):
        con=get_connection()
        if con.is_connected():
            cur=con.cursor()
            query=''' delete from student where std_id=%s'''
            cur.execute(query,(std_id,))
            result=cur.rowcount>0
            cur.close()
            con.close()
            return result




        


    