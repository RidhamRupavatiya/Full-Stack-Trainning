a = 10

a //= 3

print(a) 

str = "Ridham"

print(str[::-1]) # Reverse the string

list = [1,2,3,4,5]

print(list.pop())  # means list is mutable

print(list)


t = (2,3,4,5,6)

print(t.pop()) # give error because tuple is imutable

''' set and frozen set '''

s = {1,1,2,3,4,5,4,5}  # set stores uniq value

s.pop() # means set is mutable

print(s)

s1 = {1,2,3,4}

s2 = {3,4,5,6}

s1.add(5)

print(s1)

s = set() # empty set

fs = frozenset([1, 2, 3])

print(fs)

print(type(fs))

dict1 = {} # empty dictionary


''' import math '''

import math

print(math.pi)
print(math.sqrt(144))
print(math.pow(2,3))
print(math.e)

''' import random module '''

import random

print(random.randint(1,10))
print(random.random())
print(random.choice(['apple','banana','cherry']))
suffle = [1,2,3,4]
random.shuffle(suffle)
print(suffle)



''' list comprehension '''

str = "darshan"

l1 = [2,3,4,5]
l2 = [l2**2 for l2 in l1]


l3 = [l3 for l3 in str]

print(l2)
print(l3)

''' List munipulation '''

l1 = [12,23,34,55]

l1[0] = 56;

l1.pop(0)
print(l1)

''' String Slicing '''

str = "darshan is a have an huhe campus."

print(str[::-1])

print(str[0:10:2])

print(str.count('a')) # count charactor occurrences

''' String formating '''

str = "ridham"

age = 21

print("Name : {}, Age : {}".format(str,age))
print(f"Name : {str}, Age : {age}")

fse = frozenset(1,2,3)


''' File Handling '''

file = open("titanic.csv",'r')
data = file.read()
print(data)

file = open("title.txt",'a')
file.write("This is text write by code.\n")

# ^ - start
# $ - end


# ['^the. *end$']


''' 
    1.file handling mode wb: or all. --> done
    2.if else condition statement in one line. --> done
    3.regular expression. -->   
    4.dictionary manipulation. --> done
'''