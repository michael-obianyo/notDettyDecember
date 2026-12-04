function reverse(aray) {
  let left = 0;
  let right = aray.length - 1;

  while (left < right){
    [aray[left], aray[right]] = [aray[right], aray[left]];
    left++;
    right--;
  }
  return aray;
}

const numbers =[10, 70, 99, 90, 49, 4, 80];

reverse(numbers);

console.log(numbers)
