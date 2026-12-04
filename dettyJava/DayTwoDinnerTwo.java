public class DayTwoDinnerTwo{
    public static int negativeNumber(int[] num) {
        int count = 0;
        for (int index = 0; index < num.length; index++) {
            if (num[index] < 0) {
                count += 1;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        int[] example = {1, 2, -23, -2, -3, -33, 49, -3, -3, -2};
        System.out.println(negativeNumber(example));
    }
}
