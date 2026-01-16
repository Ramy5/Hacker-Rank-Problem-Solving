/**
 * BE CAREFUL THE PARAM IS AN ARRAY
 * - if grade less than 38 return 38
 * - you should know how to get the next multiple of 5
 * - subtract the next multiple of 5 with the grade
 *    - if result < 3 round it with the next multiple of 5
 *    - else return the grade without round
 */

function gradingStudents(grades) {
  return grades.map((grade) => {
    const nextMultipleOfFive = Math.ceil(grade / 5) * 5;
    const subtract = nextMultipleOfFive - grade;
    if (subtract < 3 && grade >= 38) return nextMultipleOfFive;

    return grade;
  });
}

console.log(gradingStudents([73, 67, 38, 33])); // [75, 67, 40, 33 ]
