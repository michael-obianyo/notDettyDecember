function evenIndexes(num){
let endResult = "";
	for (let index = 2; index < num.length; index+=2){
	endResult += num[index];
	}
	return endResult;
}
const example = "Hippopotamus" 
console.log(evenIndexes(example));

