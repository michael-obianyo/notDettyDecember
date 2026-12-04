import java.util.Arrays;

public class DayThreeLunchThree{
    public static void reverse(int[] aray) {
        int left = 0;
        int right = aray.length - 1;

        while (left < right) {
            int temp = aray[left];
            aray[left] = aray[right];
            aray[right] = temp;
            
            left++;
            right--;
        }
    }

    public static void main(String[] args) {
        int[] numbers = {72, 98, 540, 30, 89};

        reverse(numbers);

        System.out.println(Arrays.toString(numbers));
    }
}
