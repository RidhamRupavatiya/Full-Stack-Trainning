# Regular expressions for text search and manipulation.
import re

text = "The rain in spain stays mainly the rain stays in the palin."

''' r is row string   /b is word boundary '''
# matches = re.finditer(r'\bstays\b',text)
# print(matches)

# for match in matches:
#     print(match.start(),match.end())

'''/w is word character : it matches any letter, digit or underscore '''
# match = re.search(r'(\bthe\b) (\b\w+\b)',text) # search is

# if match:
#     print('Match found :', match.group())
# else:
#     print('No Match found.')

text = "I am Ridham. My hobby is playing BGMI and Cricket."

# ''' split from specific charactor '''
parts = re.split(r'\.(?=[^\.]*$)',text,maxsplit=1)

print(parts)

# result = re.sub(r'\bBGMI\b','PUBG',text)

# print(result)


# text = "I am Ridham. My hobby is playing BGMI and Cricket."

# # Use rsplit to split at the last period (maxsplit=1)
# parts = text.rsplit('.', 0)
# print(parts)

''' try-catch block '''

''' zero ZeroDivisionError '''

# try:
#     x = 1 / 0
# except ZeroDivisionError:
#     print("Cannot divide by zero!")

'''TypeError:'''
try:
    c = "hello" + 5  # Invalid operation
except TypeError as e:
    print(f"TypeError: {e}")

'''ValueError:'''

try:
    x = int("abc")
    print(x)
    length = len(10) 
    print(length)
except (ValueError, TypeError) as e:
    print(f"Error : {e}")

''' IndexError '''

try:
    lst = [1, 2, 3]
    print(lst[5])  # Index out of range
except IndexError as e:
    print(f"IndexError: {e}")

''' custom raise value exception '''

def check_age(age):
    if age < 0:
        raise ValueError("Age cannot be negative!")
    return age

try:
    check_age(-1)
except ValueError as e:
    print(e)


''' raise type exception '''
def check_type(value):
    if not isinstance(value, int):
        raise TypeError("Expected an integer!")
    return value

try:
    value = check_type(-2)
except TypeError as e:
    print(f"caught a TypeError: {e}")
else:
    print(value)


''' custom exception '''
class InvalidAgeError(Exception):
    def __init__(self, age, message="Age is not valid."):
        self.age = age
        self.message = message
        super().__init__(self.message)  # Call the parent class's __init__ to initialize the message

# Function to check the age and raise an exception if invalid
def check_age(age):
    if age < 0 or age > 120:
        raise InvalidAgeError(age, "Age must be between 0 and 120.")
    return f"Age {age} is valid."

# Using the custom exception with the validation
try:
    print(check_age(1))  # Invalid age
except InvalidAgeError as e:
    print(f"Caught an error: {e}")


''' OOP '''

class Dog:
    def __init__(self, name, breed): # construction
        self.name = name
        self.breed = breed

    def bark(self): # method
        print(f"{self.name} is barking!")

dog1 = Dog("Buddy")
dog1.bark()


#-----------

# Regular expressions in Python are used to work with text, allowing you to search, match, and manipulate strings using patterns. The Python re module provides several useful methods for working with regular expressions. Below is a short explanation of some commonly used methods:

# 1. re.match()
# Purpose: Tries to match a regular expression pattern at the beginning of a string.
# Returns: A match object if the pattern is found at the start; None if no match is found.
# Example:

# python
# Copy code
# import re
# result = re.match(r"hello", "hello world")
# if result:
#     print("Match found!")
# 2. re.search()
# Purpose: Searches for the pattern anywhere in the string.
# Returns: A match object if the pattern is found; None if no match is found.
# Example:

# python
# Copy code
# result = re.search(r"world", "hello world")
# if result:
#     print("Search found!")
# 3. re.findall()
# Purpose: Returns a list of all non-overlapping matches of the pattern in the string.
# Returns: A list of strings that match the pattern.
# Example:

# python
# Copy code
# result = re.findall(r"\d+", "There are 2 apples and 10 oranges.")
# print(result)  # Output: ['2', '10']
# 4. re.finditer()
# Purpose: Returns an iterator that produces match objects for all non-overlapping matches of the pattern.
# Returns: An iterator of match objects.
# Example:

# python
# Copy code
# result = re.finditer(r"\d+", "There are 2 apples and 10 oranges.")
# for match in result:
#     print(match.group())
# 5. re.split()
# Purpose: Splits the string at each match of the pattern.
# Returns: A list of strings.
# Example:

# python
# Copy code
# result = re.split(r"\s+", "This is a test")
# print(result)  # Output: ['This', 'is', 'a', 'test']
# 6. re.sub()
# Purpose: Replaces occurrences of the pattern in the string with a replacement string.
# Returns: The modified string.
# Example:

# python
# Copy code
# result = re.sub(r"apple", "orange", "I like apple pie")
# print(result)  # Output: I like orange pie
# 7. re.subn()
# Purpose: Similar to re.sub(), but also returns the number of replacements made.
# Returns: A tuple containing the modified string and the number of replacements.
# Example:

# python
# Copy code
# result = re.subn(r"\d+", "X", "There are 2 apples and 10 oranges.")
# print(result)  # Output: ('There are X apples and X oranges.', 2)
# 8. re.compile()
# Purpose: Compiles a regular expression pattern into a regex object, which can be reused for multiple matches.
# Returns: A compiled regex object.
# Example:

# python
# Copy code
# pattern = re.compile(r"\d+")
# result = pattern.findall("There are 2 apples and 10 oranges.")
# print(result)  # Output: ['2', '10']

# re.match(): Matches pattern at the start of the string.
# re.search(): Searches for the pattern anywhere in the string.
# re.findall(): Returns all matches as a list of strings.
# re.finditer(): Returns an iterator of match objects for all matches.
# re.split(): Splits the string at each match of the pattern.
# re.sub(): Replaces matches with a replacement string.
# re.subn(): Replaces matches and returns the number of replacements.
# re.compile(): Compiles a pattern into a regex object for reuse.