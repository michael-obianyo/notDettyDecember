b = 0
a = input("Enter a sentence please: ").split(" ")
for i in range(len(a)):
    if(len(a[i]) >= 5):
        b += 1
print(b)