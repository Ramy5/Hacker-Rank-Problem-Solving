/**
 * 1- remove min number and calculate => maximum value
 * 2- remove max number and calculate => minimum value
 *
 * so i will need to figure out the two of them, remove them and calculate the rest
 */

function miniMaxSum(arr) {
  let minNum = arr[0];
  let maxNum = arr[0];
  let totalSum = 0;

  for (let i = 0; i < arr.length; i++) {
    const num = arr[i];

    totalSum += num;

    if (num < minNum) minNum = num;
    if (num > maxNum) maxNum = num;
  }

  const minSum = totalSum - maxNum;
  const maxSum = totalSum - minNum;

  console.log(`${minSum} ${maxSum}`);
}

miniMaxSum([5, 5, 5, 5, 5]); // 20 20
miniMaxSum([1, 2, 3, 4, 5]); // 10 14
