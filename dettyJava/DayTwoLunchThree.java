import java.util.Scanner;

public class DayTwoLunchThree {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
            double balance = 1000;

            while (true) {
                System.out.print("\n1. Deposit\n2. Withdraw\n3. Check balance\n4. Exit\nChoose an option: ");
                int choice = scanner.nextInt();

                switch (choice) {
                    case 1 -> {
                        System.out.print("Amount to deposit: ");
                        double amount = scanner.nextDouble();
                        if (amount > 0) {
                            balance += amount;
                            System.out.println("Deposited #" + amount + ". New balance: #" + balance);
                        }
                        else {
                            System.out.println("Invalid amount.");
                        }
                    }
                    case 2 -> {
                        System.out.print("Amount to withdraw: ");
                        double amount = scanner.nextDouble();
                        if (amount <= 0){
                            System.out.println("Invalid amount.");
                        }
                        else if (amount > balance){
                            System.out.println("Insufficient funds. Your balance is #" + balance);
                        }
                        else {
                            balance -= amount;
                            System.out.println("Withdrew #" + amount + ". New balance: #" + balance);
                        }
                    }
                    case 3 -> System.out.println("Your balance is #" + balance);
                    case 4 -> {
                        System.out.println("Bless!");
                        return;
                    }
                    default -> System.out.println("Invalid request, try again.");
                }
            }
        }
    }

