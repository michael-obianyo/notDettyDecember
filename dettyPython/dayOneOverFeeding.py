def dayOneOverFeeding(successful_deliveries):
    base_pay = 5000;
    amount_per_parcel = 0;

    if successful_deliveries < 50:
        amount_per_parcel = 160;
    elif successful_deliveries <= 59:
        amount_per_parcel = 200;
    elif successful_deliveries <= 69:
        amount_per_parcel = 250;
    else:
        amount_per_parcel = 500;

    total_wage = (successful_deliveries * amount_per_parcel) + base_pay;
    return total_wage;


if successful_deliveries >= 0:
    print("Total wage =", dayOneOverFeeding(successful_deliveries));
else:
    print("Please enter a number that is 0 or more.");
