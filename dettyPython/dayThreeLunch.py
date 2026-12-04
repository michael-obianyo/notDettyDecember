def removeDuplicate(numbers):

	result = []
	count = 0

	for number in numbers:
		found = False

		for index in range(count):
			if result[index] == number:
				found = True
				break

		if found == False:
			result.append(number)
			count += 1;

	return result

exampleTesting = [1, 2, 4, 4, 5, 5, 2, 3, 1]
output = removeDuplicate(exampleTesting)

print(output)