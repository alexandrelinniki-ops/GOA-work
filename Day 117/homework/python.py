# 1) https://www.codewars.com/kata/5266876b8f4bf2da9b000362/train/python?utm_source=chatgpt.com

def likes(names):
    if len(names) == 0:
        return "no one likes this"
    elif len(names) == 1:
        return f"{names[0]} likes this"
    elif len(names) == 2:
        return f"{names[0]} and {names[1]} like this"
    elif len(names) == 3:
        return f"{names[0]}, {names[1]} and {names[2]} like this"
    else:
        return f"{names[0]}, {names[1]} and {len(names)-2} others like this"


# 2) https://www.codewars.com/kata/54e6533c92449cc251001667/train/python?utm_source=chatgpt.com

def unique_in_order(sequence):
    result = []
    for i in sequence:
        if not result or i != result[-1]:
            result.append(i)
    return result


# 3) https://www.codewars.com/kata/54da539698b8a2ad76000228/train/python?utm_source=chatgpt.com

def is_valid_walk(walk):
    n = 0
    s = 0
    e = 0
    w = 0

    for i in walk:
        if i == 'n':
            n += 1
        elif i == 's':
            s += 1
        elif i == 'e':
            e += 1
        elif i == 'w':
            w += 1

    return len(walk) == 10 and n == s and e == w


# 4) https://www.codewars.com/kata/546f922b54af40e1e90001da/train/python?utm_source=chatgpt.com

def alphabet_position(text):
    result = []
    for letter in text.lower():
        if 'a' <= letter <= 'z':
            result.append(str(ord(letter) - 96))

    return " ".join(result)


# 5) https://www.codewars.com/kata/554ca54ffa7d91b236000023/train/python?utm_source=chatgpt.com

def delete_nth(order,max_e):
    counts = {}
    result = []
    
    for num in order:
        counts[num] = counts.get(num, 0) + 1
        if counts[num] <= max_e:
            result.append(num)
            
    return result