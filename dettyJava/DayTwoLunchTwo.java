import java.util.Scanner;

public class DayTwoLunchTwo{
    public static void main(String[] args) {
        try (Scanner scanner = new Scanner(System.in)) {
            int secret = 42;
            int guess;

            do{
                System.out.print("Enter your guess: ");
                guess = scanner.nextInt();

                if (guess > secret ){
                    System.out.println("Guyy Too high!");
                }
                if (guess < secret ){
                    System.out.println("Guyy Too low!");
                }
            } while (guess != secret);

            System.out.println("Correct! You got it.");
        }
    }
}
