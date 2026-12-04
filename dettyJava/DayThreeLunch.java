import java.util.Arrays;

public class DayThreeLunch{

    public static int[] removeDuplicate(int[] numbers) {
        int[] tempStorage  = new int[numbers.length];
        int count = 0;

        for (int number : numbers) {
            boolean found = false;

            for (int index = 0; index < count; index++) {
                if (tempStorage[index] == number) {
                    found = true;
                    break;
                }
            }

            if (found == false){
                tempStorage[count] = number;
                count++;
            }
        }

        int[] result = new int[count];
        for (int i = 0; i < count; i++) {
            result[i] = tempStorage[i];
        }

        return result;
    }

    public static void main(String[] args) {
        int[] exampleTesting = {1, 2, 4, 4, 5, 5, 2, 3, 1};
        int[] output = removeDuplicate(exampleTesting);

        System.out.println(Arrays.toString(output));
    }
}
