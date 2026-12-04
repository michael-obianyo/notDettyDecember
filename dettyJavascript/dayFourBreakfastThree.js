function findIndex(list , itemToFind) {
  for (let index = 0; index < list.length; index++) {
    if (list[index] === itemToFind) {
      return index;
    }
  }
  return -1;
}

const fruits = ["apple", "banana", "mango"];
console.log(findIndex(fruits, "mango"));
console.log(findIndex(fruits,  "pawpaw")); 

