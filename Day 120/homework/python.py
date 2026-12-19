# 1) https://www.codewars.com/kata/577bd026df78c19bca0002c0/train/python

def correct(s):
    return s.replace('5', 'S').replace('0', 'O').replace('1', 'I')


# 2) https://www.codewars.com/kata/699af631058f5c12b04f4efe/train/python

def stalin_sort(arr):
    i = 1
    while i < len(arr):
        if arr[i] < arr[i - 1]:
            arr.pop(i)
        else:
            i += 1


# 3) https://www.codewars.com/kata/5262119038c0985a5b00029f/train/python

def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            return False
    return True


# 4) https://www.codewars.com/kata/56a4addbfd4a55694100001f/train/python

def validate_hello(greetings):
    words = ["hello", "ciao", "salut", "hallo", "hola", "ahoj", "czesc"]
    for word in words:
        if word in greetings.lower():
            return True
    return False


# 5) https://www.codewars.com/kata/52dbae61ca039685460001ae/train/python

def change(st):
    result = ""
    for letter in "abcdefghijklmnopqrstuvwxyz":
        if letter in st.lower():
            result += "1"
        else:
            result += "0"
    return result