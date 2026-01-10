function timeConversion(s) {
  let hour = s.slice(0, 2);
  let format = s.slice(-2);
  let rest = s.slice(3, -2);

  if (hour === '12' && format === 'PM') {
    return `${hour}:${rest}`;
  }

  if (hour === '12' && format === 'AM') {
    return `00:${rest}`;
  }

  if (format === 'PM') {
    return `${+hour + 12}:${rest}`;
  }

  return `${hour}:${rest}`;
}

console.log(timeConversion('12:05:45PM')); // 12:05:45
console.log(timeConversion('12:05:45AM')); // 00:05:45
console.log(timeConversion('07:05:45PM')); // 19:05:45
console.log(timeConversion('06:40:03AM')); // 06:40:03

// focus on 07 and PM
// if 12 and PM => 12
// if 12 and AM => 00
// also focus on conversion just when it is pm

// 07 + 12 = 19
// 08 + 12 = 20
// 11 + 12 = 22
// 12 + 12 = 24 suppose to be 00

// 1- pick first num and the pm or am + Create let for the pick and the rest as copy
// 2- check for 12 and pm + for 12 and am
// 3- just do the functionality on pm format (check)
// 4- pick first num and plus 12
