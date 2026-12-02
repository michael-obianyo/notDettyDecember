def dayTwoBreakfast(f1, f2):
    remainder1 = f1 % 2
    remainder2 = f2 % 2

    if remainder1 != remainder2:
        return True
    else:
        return False


print(dayTwoBreakfast(3,4));
print(dayTwoBreakfast(999,224));
print(dayTwoBreakfast(5,5));
print(dayTwoBreakfast(399,45));