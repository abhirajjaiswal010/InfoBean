import mysql.connector as db


def get_connection():

    try:
        con = db.connect(
            host="localhost",
            port=3306,
            user="root",
            password="sql@123",
            database="company_db",
        )

        return con
    except db.Error as e:
        print("DB Connection Error :", e)
        return None

# con = get_connection()

# if con:
#     print("Database Connected Successfully!")
#     con.close()
# else:
#     print("Database Connection Failed!")