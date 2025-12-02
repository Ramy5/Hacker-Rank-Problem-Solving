function staircase(n) {
  const space = n;
  let shape = "";

  while (n > 0) {
    shape += "#";
    console.log(shape.padStart(space));

    n--;
  }
}

staircase(4);
