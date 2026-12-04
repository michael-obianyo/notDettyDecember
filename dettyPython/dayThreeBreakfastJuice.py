def properBreakfastJuice(num):
  end_result = []

  for index in range(len(num)):
      if num[index] % 2 == 0:
            end_result[index] = True
      else:
            end_result[index] = False

  return end_result

user_input = input("Enter numbers separated by commas (e.g. 1,2,3,4): ")
piecesOfCollection = user_input.split(",")

numbers = []
for i in range(len(piecesOfCollection)):
    numbers.append(int(piecesOfCollection[i]))

answer = properBreakfastJuice(numbers)
print(answer)