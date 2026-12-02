bars = ""

while True:
    number_collected = int(input("Enter a number 1-15 (22 to stop): "))

    if number_collected == 22:
        break

    if number_collected >= 1 and number_collected <= 15:
        for index in range(number_collected):
            bars += "*"
        bars += "\n"

print(bars)
