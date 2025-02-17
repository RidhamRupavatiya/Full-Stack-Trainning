''' file handling module '''

with open('title.txt','r') as file:
    print(file.read())

try:
    file = open("title.txt", "r") # mode -x is creates a new file and raised an error if the file exists.
    content = file.readlines()
    print(content)
except Exception as e:
    print(e)

finally:
    file.close()

'''read file in binary mode'''

# with open('GitHub.png','rb') as f:
#     print(f)

'''write file in binary mode'''

with open('GitHub.png', 'ab') as file:
    file.write(b'\x89PNG\r\n\x1a\n\x00\x00\x00')


''' module r+ '''
# Using 'r+' to read and modify a file
with open('title.txt', 'r+') as file:
    content = file.read()  # Read the entire content
    print("Original content:", content)

    file.seek(0)  # Move the pointer back to the beginning of the file
    file.write("Updated content.")  # Write new content

''' mode w+ '''
with open('title.txt','w+') as f:  # w+ for write and read
    f.write('new content override..!')
    f.seek(0)
    content = f.read()
    print(content)

''' mode a+ '''
with open('title.txt','a+') as f:  # a+ for append and read
    f.write('new content added..!')
    f.seek(0)
    content = f.read()
    print(content)


''' one line if-else condition '''

# n=21
# result = "Even" if n%2 == 0 else "Odd"

''' one line elif condition '''

# grade = 6

# outcome = 'Grade = 1' if grade == 1 else 'Grade = 2' if grade == 2 else 'Grade = 3' if grade == 3 else 'Grade = 4' if grade == 4 else 'Grade = 5' if grade == 5 else 'Impossible grade'
# print(outcome)


a=2
b=8
c=5

result = a if a > b else b if b > c else c
print(result)


'''one line list'''

# l1 = [2,3,4]

# l2 = [l2**2 for l2 in l1]

# print(l2)


''' one line dictionary '''
a = ['Alice', 'Liz', 'Bob']

# traditional method
data = {}
for i in a:
    data[i] = i

# one-line-statement for creating dictionary
data = {i:i for i in a}

# zip
l2 = [1,2,3]
data = dict(zip(a,l2))


d = dict(enumerate(a)) # first creates an iterable

# print(d)

age = {'Alice':19, 'Bob':23, 'Frank':53}

for name in age:
    key, value = name, age[name]
    print(key,value)

# one line dictoinary
for k,v in age.items():print(k,':',v)

print(data)
# {'Alice': 'Alice', 'Liz': 'Liz', 'Bob': 'Bob'}