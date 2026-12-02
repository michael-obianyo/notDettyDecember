function dayTwoBreakfast(f1, f2) {
  
  if (f1 % 2 !== f2 % 2){
    return "True";
  }

  else{
    return "False";
  }
}

console.log(dayTwoBreakfast(3, 4));
console.log(dayTwoBreakfast(9, 4));
console.log(dayTwoBreakfast(5, 5));