public class DayTwoBreakfast{
    public static boolean InLove(int f1, int f2) {
        return f1 % 2 != f2 % 2;
    }

    public static void main(String[] args){
        System.out.println(InLove(1333, 884)); 
        System.out.println(InLove(5223, 723)); 
        System.out.println(InLove(2, 45)); 
    }
}