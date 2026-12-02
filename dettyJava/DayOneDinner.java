import java.util.Scanner;

public class DayOneDinner{
    public static void main(String[] args){
        Scanner scanner = new Scanner(System.in);

        System.out.print("Number of People: ");
        int people = scanner.nextInt(); 

        System.out.print("Pizza type (Sapa size, Small Money, Big boys, Odogwu): ");
        String type = scanner.nextLine().toLowerCase();
        int slicesPerBox = 0;
        int pricePerBox = 0;

        switch (type){
            case "sapa size":
                slicesPerBox = 4;
                pricePerBox = 2500;
                break;

            case "small money":
                slicesPerBox = 6;
                pricePerBox = 2900;
                break;

            case "big boys":
                slicesPerBox = 8;
                pricePerBox = 4000;
                break;

            case "odogwu":
                slicesPerBox = 12;
                pricePerBox = 5200;
                break;

            default:
                System.out.println("Invalid pizza type.");
                return;
        }

        int boxes = people / slicesPerBox;
        if (people % slicesPerBox > 0){
            boxes += 1;
        }
        int leftOver = (boxes * slicesPerBox) - people;
        int totalPrice = boxes * pricePerBox;

        System.out.println("Number of boxes of pizza = " + boxes + " boxes");
        System.out.println("Number left over slices after serving = " + leftOver + " slices");
        System.out.println("Price = " + totalPrice);
    }
}
