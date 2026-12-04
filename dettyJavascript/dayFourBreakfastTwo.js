function sumDivisbleByFive(num){
	let  sum = 0;
	for (let index = 1; index  <= num; index ++){
		if (index  %  5 === 0){
			sum += index;
		}
	}
	return sum;
}

console.log(sumDivisbleByFive(100));