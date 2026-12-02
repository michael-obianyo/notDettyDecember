def is_prime(num):
    if num < 2:
        return False;
    i = 2
    while i * i <= num:
        if num % i == 0:
            return False;
        i += 1

    return True


number = int(input("Enter a number: "))

if is_prime(number):
    print(number, "is prime")
else:
    print(number, "is not prime")


primes = []
for i in range(2, number + 1):
    if is_prime(i):
        primes.append(i)
    else:
        pass
print("Primes between 1 and", number, ":", primes)