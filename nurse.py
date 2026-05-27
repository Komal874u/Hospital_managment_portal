import pymysql

# Connect to MySQL Database
connection = pymysql.connect(
    host='localhost',
    user='root',
    password='12345',
    database='healthcare_systemdb'
)

cursor = connection.cursor()

# Query to get all rooms
cursor.execute("SELECT * FROM rooms")
rooms = cursor.fetchall()

# Display room data
for room in rooms:
    print(f"Room Number: {room[1]}, Type: {room[2]}, Status: {room[3]}, Capacity: {room[4]}, Price: {room[5]}")

# Close the connection
cursor.close()
connection.close()
