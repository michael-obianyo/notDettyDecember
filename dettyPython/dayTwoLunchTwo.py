secret = 42;

while True:
    guess = int(input("Enter your guess: "));

    if guess > secret:
        print("Guyy Too high!");
    elif guess < secret:
        print("Guyy Too low!");
    else:
        print("Correct! You got it.");
        break;
