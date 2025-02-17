''' Task - 4 '''

import os

file_path = "MarkSheet.csv"

# check file is empty or not
def is_csv_empty(file_path):
    return os.path.getsize(file_path) == 0

# return last student rollno
def get_last_id(file_path):
    last_id = 101
    with open(file_path, mode='r', newline='') as file:
        reader = file.readlines()
        for row in reader[1:]:
            last_id = row.split(',')[0]

        if last_id is not None:
            return int(last_id)
    return last_id

# create new student
def create_user():
    stu_rollno = None
    stu_name = input("Enter Name of student: ")
    stu_std = int(input("Enter a Student standard: "))
    stu_address = input("Enter Student Address: ")
    stu_marks = float(input("Enter a student marks: "))

    stu_list = [stu_rollno, stu_name, stu_std, stu_address, stu_marks]
    
    header_list = ['RollNo','Name','Standard','Address','Marks']

    if is_csv_empty(file_path):
        with open(file_path,'w') as file:
            file.write(','.join(header_list)+'\n')
        stu_rollno = 101
    else:
        stu_rollno = get_last_id(file_path) + 1
    
    stu_list[0] = stu_rollno
        
        
    with open(file_path,'a') as file:
        file.write(','.join(map(str,stu_list))+'\n')


# update Student
def update_student_details(file_path):

    with open(file_path, 'r') as file:
        lines = file.readlines()

    student_rollno = input("Enter the roll number of the student you want to edit: ")

    print("Note: Enter only the data you want to update (leave empty for no change).")

    new_name = input("Enter New Name: ").strip()  # Strip any leading/trailing whitespaces
    new_standard_input = input("Enter New Standard: ").strip()
    new_address = input("Enter New Address: ").strip()
    new_marks_input = input("Enter New Marks: ").strip()

    # Attempt to convert inputs to integer or float if provided
    new_standard = int(new_standard_input) if new_standard_input else None
    new_marks = float(new_marks_input) if new_marks_input else None

    updated_list = []
    student_found = False

    # Iterate through each line and update the student record if found
    for line in lines:
        row = line.strip().split(',')

        # If the roll number matches
        if row[0] == student_rollno:
            student_found = True

            # Update only if new data is provided
            if new_name:
                row[1] = new_name
            if new_standard is not None:
                row[2] = str(new_standard)
            if new_address:
                row[3] = new_address
            if new_marks is not None:
                row[4] = str(new_marks)

        # Join the updated row and add it to the updated list
        updated_line = ','.join(row)
        updated_list.append(updated_line)

    print(updated_list)
    print("List Updated..!")

    if student_found:
        with open(file_path, 'w') as file:
            # Write the updated student data
            for updated_line in updated_list:
                file.write(updated_line + '\n')

def show_student_details(file_path):
    with open(file_path, 'r') as file:
        lines = file.readlines()  # Read all lines as a list
        for line in lines:
            print(line.strip())
    
def main():
    file_path = "MarkSheet.csv"

    while True:
        print("\n1. Create Student.")
        print("2. Edit Student detail.")
        print("3. Show Student Detail.")
        print("4. Exit.")

        # Get the user's input as an integer
        try:
            index = int(input("Enter Number from above: "))
        except ValueError:
            print("Invalid input. Please enter a number between 1 and 4.")
            continue

        if index == 1:
            create_user()  # Define the create_user() function elsewhere
        elif index == 2:
            update_student_details(file_path)  # Define update_student_details() function elsewhere
        elif index == 3:
            show_student_details(file_path)  # Define show_student_details() function elsewhere
        elif index == 4:
            print("Exiting...")
            break
        else:
            print("Invalid choice. Please select a valid option (1-4).")


# main method
if __name__ == "__main__":
    main()
