def evenIndexes(num):
	endResult = ""
	for index in range(2, len(num), 2):
		endResult += num[index]

	return endResult

example = "Hippopotamus"
print(evenIndexes(example))