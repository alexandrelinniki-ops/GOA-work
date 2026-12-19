// 5) https://www.codewars.com/kata/583ebb9328a0c034490001ba/train/javascript

function checkForDuplicates(m, n) {
  for (let i of m) {
    if (n.includes(i)) {
      return true;
    }
  }

  return false;
}


// 6) https://www.codewars.com/kata/5174a4c0f2769dd8b1000003/train/javascript 

function solution(nums){
  if (nums === null){
    return []
  }
  return nums.sort((a, b) => a - b)
}


// 7) https://www.codewars.com/kata/55cbd4ba903825f7970000f5/train/javascript

function getGrade (s1, s2, s3) {
  const whole = (s1 + s2 + s3) / 3
  if (whole >= 90 && whole <= 100){
    return "A"
  }
  else if (whole >= 80){
    return "B"
  }
  if (whole >= 70){
    return "C"
  }
  if (whole >= 60){
    return "D"
  }
  if (whole < 60){
    return "F"
  }
}


// 8) https://www.codewars.com/kata/53d16bd82578b1fb5b00128c/train/javascript

function grader(score) {
  if (score > 1 || score < 0.6) {
    return "F";
  } else if (score >= 0.9) {
    return "A";
  } else if (score >= 0.8) {
    return "B";
  } else if (score >= 0.7) {
    return "C";
  } else {
    return "D";
  }
}