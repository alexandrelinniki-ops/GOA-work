# 1)https://www.codewars.com/kata/52efefcbcdf57161d4000091/train/python

def count(s):
    result = {}
    for i in s:
        if i in result:
            result[i] += 1
        else:
            result[i] = 1
    return result


# 2)https://www.codewars.com/kata/54bf1c2cd5b56cc47f0007a1/train/python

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

# 3)https://www.codewars.com/kata/5264d2b162488dc400000001/train/python

def spin_words(sentence):
    result = []
    words = sentence.split()
    
    for i in words:
        if len(i) >= 5:
            result.append(i[::-1])
        elif len(i) < 5:
            result.append(i)
            
    return " ".join(result)


# 4)https://www.codewars.com/kata/541c8630095125aba6000c00/train/python

def digital_root(n):
    while n >= 10:
        total = 0
        for i in str(n):
            total += int(i)
        n = total
        
    return n
    