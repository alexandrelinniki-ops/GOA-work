# 2)https://www.codewars.com/kata/5412509bd436bd33920011bc/train/python

def maskify(cc):
    return "#" * max(0, len(cc) - 4) + cc[-4:]


# 3)https://www.codewars.com/kata/54b42f9314d9229fd6000d9c/train/python

def duplicate_encode(word):
    word = word.lower()
    result = ""
    
    for i in word:
        if word.count(i) == 1:
            result += "("
        else:
            result += ")"
    return result


# 4)https://www.codewars.com/kata/54da539698b8a2ad76000228/train/python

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


# 5)https://www.codewars.com/kata/54da5a58ea159efa38000836/train/python

def find_it(seq):
    for num in seq:
        if seq.count(num) % 2 == 1:
            return num

        