function removeDuplicate(numbers){
  const result = [];
  let count = 0;

  for (let number of numbers){
    let found = false;

    for (let index = 0; index < count; index++) {
      if (result[index] === number) {
        found = true;
        break;
      }
    }

    if (found === false) {
      result[count] = number;
      count++;
    }
  }

  return result;
}

const exampleTesting = [1, 2, 4, 4, 5, 5, 2, 3, 1];
const output = removeDuplicate(exampleTesting);

console.log(output);
