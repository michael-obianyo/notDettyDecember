// # a, b = 0, 1
// # while a <= 100:
// #     print(a, end=" ")
// #     a ,b = b, a + b

let a = 0;
let b = 1;

while (a <= 100) {
	console.log(a);
	[a, b] = [b, a + b];
}

