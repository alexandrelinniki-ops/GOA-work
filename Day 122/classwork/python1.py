# 0) https://www.codewars.com/kata/52fba66badcd10859f00097e

def disemvowel(string_):
    result = ""
    for i in string_:
        if i not in "aeiouAEIOU":
            result += i 
    return "".join(result)


# 1) https://www.codewars.com/kata/5715eaedb436cf5606000381

def positive_sum(arr):
    jami = 0
    for i in arr:
        if i > 0:
            jami += i
    return jami


# 2) https://www.codewars.com/kata/57ee4a67108d3fd9eb0000e7/train/python

def goose_filter(birds):
    geese = ["African", "Roman Tufted", "Toulouse", "Pilgrim", "Steinbacher"]
    result = []
    for i in birds:
        if i not in geese:
            result.append(i)
    return result


# 3) https://www.codewars.com/kata/53dbd5315a3c69eed20002dd/train/python

def filter_list(l):
    result = []
    for i in l:
        if type(i) == int:
            result.append(i)
    return result


# 4) https://www.codewars.com/kata/546f922b54af40e1e90001da/train/python

def alphabet_position(text):
    result = []
    for i in text.lower():
        if 'a' <= i <= 'z':
            result.append(str(ord(i) - 96))

    return " ".join(result)


# 5) https://www.codewars.com/kata/526dbd6c8c0eb53254000110/train/python

def alphanumeric(password: str) -> bool:
    return password.isalnum()

# 6) https://www.codewars.com/kata/52449b062fb80683ec000024/train/python

def generate_hashtag(s):
    if s.strip() == "":
        return False

    words = s.split()
    result = "#"

    for word in words:
        result += word.capitalize()

    if len(result) > 140:
        return False

    return result


# 7) https://www.codewars.com/kata/55c04b4cc56a697bb0000048/train/python

def scramble(str1, str2):
    for letter in set(str2):
        if str1.count(letter) < str2.count(letter):
            return False

    return True