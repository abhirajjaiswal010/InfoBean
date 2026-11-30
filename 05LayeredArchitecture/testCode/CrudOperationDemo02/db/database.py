
import mysql.connector as db


def get_connection():
    try:
        connection = db.connect(
            host="localhost",
            user="root",
            password="sql@123",
            database="SchoolManagementCRUD",
            autocommit=True
        )

        if connection.is_connected():
            print("Database connected successfully!")

        return connection

    except db.Error as e:
        print("Database connection failed:", e)
        return None

get_connection()