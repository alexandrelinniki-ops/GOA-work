# 1) https://www.codewars.com/kata/54b42f9314d9229fd6000d9c/train/python

def duplicate_encode(word):
    word = word.lower()
    result = ""
    
    for i in word:
        if word.count(i) == 1:
            result += "("
        else:
            result += ")"
    return result


# 2) https://www.codewars.com/kata/545cedaa9943f7fe7b000048/train/python

def is_pangram(st):
    alphabet = "abcdefghijklmnopqrstuvwxyz"

    for i in alphabet:
        if i not in st.lower():
            return False

    return True

# 3)https://www.codewars.com/kata/546f922b54af40e1e90001da/train/python

def alphabet_position(text):
    result = []
    for i in text.lower():
        if 'a' <= i <= 'z':
            result.append(str(ord(i) - 96))

    return " ".join(result)


# 4) https://www.codewars.com/kata/554ca54ffa7d91b236000023/train/python

def delete_nth(order,max_e):
    counts = {}
    result = []
    
    for num in order:
        counts[num] = counts.get(num, 0) + 1
        if counts[num] <= max_e:
            result.append(num)
            
    return result
