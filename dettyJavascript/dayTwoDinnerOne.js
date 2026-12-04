function findSecondLargest(numbers) {
  let largest = numbers[0];
  let secondLargest = null;

  for (let index = 1; index < numbers.length; index++) {
    let number = numbers[index];

    if (number > largest) {
      secondLargest = largest;
      largest = number;
    } 
    else if (number < largest && (secondLargest === null || number > secondLargest)) {
      secondLargest = number;
    }
  }

  return secondLargest;
}

console.log(findSecondLargest([10, 5, 20, 8, 20]));
console.log(findSecondLargest([-5, -2, -10, -1]));