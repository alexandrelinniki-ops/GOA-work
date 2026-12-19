# 1) https://www.codewars.com/kata/514b92a657cdc65150000006/train/python

solution = lambda n: sum(x for x in range(n) if x % 3 == 0 or x % 5 == 0) if n > 0 else 0
    
# 2) https://www.codewars.com/kata/5208f99aee097e6552000148/train/python  

def solution(s):
    result = ""
    
    for i in s:
        if i.isupper():
            result += " "
        result += i
    return result

# 3) https://www.codewars.com/kata/583d704a70407fcb43000443

def path_finding(path):
    x, y = 0, 0
    for i in path:
        if i == "n":
            y += 1
        elif i == "s":
            y -= 1
        elif i == "e":
            x += 1
        elif i == "w":
            x -= 1

    return (x == 3 and y == 2) or (x == -4 and y == 3)


# 4) https://www.codewars.com/kata/523f5d21c841566fde000009/train/python

def array_diff(a, b):
    result = []

    for i in a:
        if i not in b:
            result.append(i)

    return result