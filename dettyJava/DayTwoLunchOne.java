import java.util.Scanner;

public class DayTwoLunchOne{
    public static boolean isPrime(int num) {
        if (num < 2) {
            return false;
        }
        for (int index = 2; index * index <= num; index++) {
            if (num % index == 0){
                return false;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int number = scanner.nextInt();

        if (isPrime(number)){
            System.out.println(number + " is prime");
        } 
        else{
            System.out.println(number + " is not prime");
        }

        System.out.print("Primes between 1 and " + number + ": ");
        for (int indexAll = 2; indexAll <= number; indexAll++) {
            if (isPrime(indexAll)){
                System.out.print(indexAll + " ");
            } 
            else{
            }
        }
        System.out.println();
    }
}