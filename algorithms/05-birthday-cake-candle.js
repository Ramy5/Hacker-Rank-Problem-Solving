// function birthdayCakeCandles(candles) {
//   const tallest = Math.max(...candles);
//   const tallestCandles = candles.filter((candle) => candle === tallest);

//   return tallestCandles.length;
// }

function birthdayCakeCandles(candles) {
  let max = 0;
  let count = 0;

  for (let i = 0; i < candles.length; i++) {
    const currentCandle = candles[i];

    if (currentCandle > max) {
      max = currentCandle;
      count = 1;
    } else if (currentCandle === max) {
      count++;
    }
  }

  return count;
}

console.log(birthdayCakeCandles([3, 2, 1, 3])); // Expected output: 2
