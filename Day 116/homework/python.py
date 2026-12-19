# 1) https://www.codewars.com/kata/54bf1c2cd5b56cc47f0007a1

def duplicate_count(text):
    text = text.lower()
    counts = {}
    
    for char in text:
        counts[char] = counts.get(char, 0) + 1
    
    result = 0
    for value in counts.values():
        if value > 1:
            result += 1
            
    return result
     


# 2) https://www.codewars.com/kata/55908aad6620c066bc00002a

def xo(s):  
    s = s.lower() 
    return s.count('x') == s.count('o')


# 3) https://www.codewars.com/kata/55bf01e5a717a0d57e0000ec

def persistence(num):
    count = 0

    while num >= 10:
        result = 1

        for x in str(num):
            result *= int(x)

        num = result
        count += 1

    return count


# 4) https://www.codewars.com/kata/54b42f9314d9229fd6000d9c

def duplicate_encode(word):
    word = word.lower()
    result = ""

    for char in word:
        if word.count(char) == 1:
            result += "("
        else:
            result += ")"

    return result


# 5)  https://www.codewars.com/kata/57a049e253ba33ac5e000212

def factorial(n):
    result = 1
    for i in range(1, n + 1):
        result *= i
    return result