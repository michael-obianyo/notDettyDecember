def the_day(day):
    match day:
        case 1:  return "first"
        case 2:  return "second"
        case 3:  return "third"
        case 4:  return "fourth"
        case 5:  return "fifth"
        case 6:  return "sixth"
        case 7:  return "seventh"
        case 8:  return "eighth"
        case 9:  return "ninth"
        case 10: return "tenth"
        case 11: return "eleventh"
        case 12: return "twelfth"
        case _:  return "unknown"


def print_gift(gift, day):
    match gift:
        case 12: print("Twelve drummers drumming")
        case 11: print("Eleven pipers piping")
        case 10: print("Ten lords a-leaping")
        case 9:  print("Nine ladies dancing")
        case 8:  print("Eight maids a-milking")
        case 7:  print("Seven swans a-swimming")
        case 6:  print("Six geese a-laying")
        case 5:  print("Five golden rings")
        case 4:  print("Four calling birds")
        case 3:  print("Three French hens")
        case 2:  print("Two turtle doves")
        case 1:
            if day == 1:
                print("A partridge in a pear tree")
            else:
                print("And a partridge in a pear tree")


def main():
    for day in range(1, 13):
        print(f"On the {the_day(day)} day of Christmas,")
        print("my true love sent to me:")

        for gift in range(day, 0, -1):
            print_gift(gift, day)
        print()