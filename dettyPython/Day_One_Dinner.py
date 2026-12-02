people = int(input("Number of People: "))

pizza_type = input("Pizza type (Sapa size, Small Money, Big boys, Odogwu): ").lower()

slices_per_box = 0
price_per_box = 0

match pizza_type:
    case "sapa size":
        slices_per_box = 4
        price_per_box = 2500

    case "small money":
        slices_per_box = 6
        price_per_box = 2900

    case "big boys":
        slices_per_box = 8
        price_per_box = 4000

    case "odogwu":
        slices_per_box = 12
        price_per_box = 5200

    case _:
        print("Invalid pizza type.")
        exit()

boxes = people // slices_per_box
if people % slices_per_box > 0:
    boxes = boxes + 1

left_over = (boxes * slices_per_box) - people
total_price = boxes * price_per_box

print("Number of boxes of pizza to buy =", boxes, "boxes")
print("Number left over slices after serving =", left_over, "slices")
print("Price =", total_price)
