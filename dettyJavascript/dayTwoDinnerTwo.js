function negativeNumber(num){
	let count = 0;
	for(let index = 0; index < num.length; index++){
		if (num[index] < 0){
			count += 1;
		}
	}
	return count;
}

const example = [1, 2, -23, -2, -3, -33, 49, -3, -3, -2];
console.log(negativeNumber(example));