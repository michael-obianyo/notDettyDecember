import java.util.Arrays;
import java.util.Scanner;

public class DayThreeBreakfast{
    public static String[] splittingOfWords(String sentence) {
        String cleanSentence = sentence.trim();
        String[] words = cleanSentence.split(" ");
        return words;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
            System.out.print("Enter a sentence: ");
            String userInput = scanner.nextLine();

            String[] result = splittingOfWords(userInput);
            System.out.println(Arrays.toString(result));
        }
    }