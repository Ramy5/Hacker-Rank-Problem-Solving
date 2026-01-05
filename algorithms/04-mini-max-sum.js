/**
 * 1- remove min number and calculate => maximum value
 * 2- remove max number and calculate => minimum value
 *
 * so i will need to figure out the two of them, remove them and calculate the rest
 */

function miniMaxSum(arr) {
  const maxNum = Math.max(...arr);
  const minNum = Math.min(...arr);

  if (maxNum === minNum) {
    arr[0] = 0;
    const total = arr.reduce((acc, curr) => acc + curr, 0);
    console.log(total + ' ' + total);
    return;
  }

  const totalMin = arr
    .filter((num) => num !== maxNum)
    .reduce((acc, curr) => acc + curr, 0);

  const totalMax = arr
    .filter((num) => num !== minNum)
    .reduce((acc, curr) => acc + curr, 0);

  console.log(totalMin + ' ' + totalMax);
}

miniMaxSum([5, 5, 5, 5, 5]);
miniMaxSum([1, 2, 3, 4, 5]);
