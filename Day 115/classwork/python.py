# 0)https://www.codewars.com/kata/59342039eb450e39970000a6

def odd_count(n):
    return n // 2


# 1)https://www.codewars.com/kata/57096af70dad013aa200007b

def logical_calc(array, op):
    if op == "AND":
        return all(array)
    elif op == "OR":
        return any(array)
    elif op == "XOR":
        return sum(array) % 2 == 1


# 2)https://www.codewars.com/kata/57a083a57cb1f31db7000028

def powers_of_two(n):
    a = []
    for i in range(0, n + 1):
        a.append(2 ** i)    
    return a


# 3)https://www.codewars.com/kata/55b051fac50a3292a9000025

def filter_string(st):
    result = ""
    for char in st:
        if char.isdigit():
            result += char
    return int(result)


# 4)https://www.codewars.com/kata/5939ab6eed348a945f0007b2/train/python

def longest_word(string_of_words):
    words = string_of_words.split()
    longest = ""
    
    for word in words:
        if len(word) >= len(longest):
            longest = word
            
    return longest


# 5)https://www.codewars.com/kata/57238766214e4b04b8000011/train/python

def change_me(coin):
    if coin == "£5":
        amount = 500
    elif coin == "£2":
        amount = 200
    elif coin == "£1":
        amount = 100
    elif coin == "50p":
        amount = 50
    elif coin == "20p":
        return "10p 10p"
    else:
        return coin

    result = []

    while amount >= 20:
        result.append("20p")
        amount -= 20

    if amount == 10:
        result.append("10p")

    return " ".join(result)


# 6)https://www.codewars.com/kata/5412509bd436bd33920011bc/train/python

def maskify(cc):
    return "#" * max(0, len(cc) - 4) + cc[-4:]


# 7)https://www.codewars.com/kata/515de9ae9dcfc28eb6000001/train/javascript

def solution(s):
    if len(s) % 2 != 0:
        s += "_"

    result = []

    for i in range(0, len(s), 2):
        result.append(s[i:i+2])

    return result


# 8) https://www.codewars.com/kata/5412509bd436bd33920011bc/train/python

def maskify(cc):
    return "#" * max(0, len(cc) - 4) + cc[-4:]


# 9) https://www.codewars.com/kata/55bf01e5a717a0d57e0000ec/train/python

def persistence(num):
    count = 0

    while num >= 10:
        result = 1

        for x in str(num):
            result *= int(x)

        num = result
        count += 1

    return count