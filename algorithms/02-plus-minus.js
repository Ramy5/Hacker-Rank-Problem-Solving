function plusMinus(arr) {
  const arrLength = arr.length;
  let positive = 0;
  let negative = 0;
  let zero = 0;

  for (let i = 0; i < arrLength; i++) {
    if (arr[i] > 0) positive += 1;

    if (arr[i] < 0) negative += 1;

    if (arr[i] === 0) zero += 1;
  }

  console.log((positive / arrLength).toFixed(6));
  console.log((negative / arrLength).toFixed(6));
  console.log((zero / arrLength).toFixed(6));
}

plusMinus([-4, 3, -9, 0, 4, 1]);

// 0.500000
// 0.333333
// 0.166667
