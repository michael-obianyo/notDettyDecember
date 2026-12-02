import java.util.Scanner;

public class DayOneLunch{
    public static void main(String[] args){
        Scanner scanner = new Scanner(System.in);
        String bars = "";

        while (true){
            System.out.print("Enter a number (Press 22 to commot): ");
            int numberCollected = scanner.nextInt();

            if (numberCollected == 22){
                break;
            }

            if (numberCollected >= 1 && numberCollected <= 15){
                for (int index = 0; index < numberCollected; index++) {
                    bars += "*";
                }
                bars += "\n";
            }
        }

        System.out.print(bars);
    }
}