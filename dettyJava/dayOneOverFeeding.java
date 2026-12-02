import java.util.Scanner;
public class dayOneOverFeeding{

    public static int calculateWage(int successfulDeliveries) {
        int basePay = 5000;
        int amountPerParcel = 0;

        if (successfulDeliveries < 50) {
            amountPerParcel = 160;
        }
        else if (successfulDeliveries <= 59) {
            amountPerParcel = 200;
        }
        else if (successfulDeliveries <= 69) {
            amountPerParcel = 250;
        }
        else {
            amountPerParcel = 500;
        }

        int totalWage = (successfulDeliveries * amountPerParcel) + basePay;
        return totalWage;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.print("Enter number of successful deliveries: ");
        int successfulDeliveries = scanner.nextInt();

        if (successfulDeliveries >= 0) {
            System.out.println("Total wage = " + calculateWage(successfulDeliveries));
        } 
        else {
            System.out.println("Please enter a number that is 0 or more.");
        }

    }
}
