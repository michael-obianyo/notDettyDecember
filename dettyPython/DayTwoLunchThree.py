balance = 1000.0

while True:
    choice = int(input("\n1. Deposit\n2. Withdraw\n3. Check balance\n4. Exit\nChoose an option: "))

    match choice:
        case 1:
            amount = float(input("Amount to deposit: "))
            if amount > 0:
                balance += amount
                print(f"Deposited #{amount}. New balance: #{balance}")
            else:
                print("Invalid amount.")
        case 2:
            amount = float(input("Amount to withdraw: "))
            if amount <= 0:
                print("Invalid amount.")
            elif amount > balance:
                print(f"Insufficient funds. Your balance is #{balance}")
            else:
                balance -= amount
                print(f"Withdrew #{amount}. New balance: #{balance}")
        case 3:
            print(f"Your balance is #{balance}")
        case 4:
            print("Bless!")
            break
        case _:
            print("Invalid request, try again.")
