def reverse(aray):
    left_index = 0
    right_index = len(aray) - 1
    temp = 0


    for num in aray:
        if left_index >= right_index:
            continue

        temp =  aray[left_index]
        aray[left_index] = aray[right_index]
        aray[right_index] = temp
        left_index += 1
        right_index -= 1

    return aray


numbers = [10, 70, 99, 934,  910, 49, 4, 80]

reverse(numbers)

print(numbers)
