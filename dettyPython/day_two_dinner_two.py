def negativeNumber(num):
	count = 0
	for digits in range(len(num)):
		if (num[digits] < 0):
			count += 1

	return count

example = [1, 2, -23, -2, -3, -33, 49, -3, -2, -3, -6789, -9876]
print(negativeNumber(example))