function resultReport(marks) {
  if (!Array.isArray(marks)) {
    return "Invalid";
  }
  let sum = 0;
  let fail = 0;
  let pass = 0;
  for (let mark of marks) {
    sum += mark;

    if (mark >= 40) {
      pass++;
    } else {
      fail++;
    }
  }
  let finalScore = Math.round(sum / marks.length);
  return {
    finalScore: finalScore,
    pass: pass,
    fail: fail,
  };
}
const marks = [];
const result = resultReport(marks);
console.log(result);
