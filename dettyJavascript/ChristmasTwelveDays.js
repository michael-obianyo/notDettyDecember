function theDay(day){
  switch (day){
    case 1:  return "first";
    case 2:  return "second";
    case 3:  return "third";
    case 4:  return "fourth";
    case 5:  return "fifth";
    case 6:  return "sixth";
    case 7:  return "seventh";
    case 8:  return "eighth";
    case 9:  return "ninth";
    case 10: return "tenth";
    case 11: return "eleventh";
    case 12: return "twelveth";
    default: return "unknown";
  }
}

function getGift(gift, day){
  switch (gift){
    case 12: return "Twelve drummers drumming";
    case 11: return "Eleven pipers piping";
    case 10: return "Ten lords a-leaping";
    case 9:  return "Nine ladies dancing";
    case 8:  return "Eight maids a-milking";
    case 7:  return "Seven swans a-swimming";
    case 6:  return "Six geese a-laying";
    case 5:  return "Five golden rings";
    case 4:  return "Four calling birds";
    case 3:  return "Three French hens";
    case 2:  return "Two turtle doves";
      case 1:
        if (day === 1){
          return "A partridge in a pear tree";
        }
        else{
        return "And a partridge in a pear tree";
      }
  }
}

for (let day = 1; day <= 12; day++){
  console.log(`On the ${theDay(day)} day of Christmas,`);
  console.log("my true love sent to me:");

  for (let gift = day; gift >= 1; gift--){
    console.log(getGift(gift, day));
  }
  console.log(" "); 
}