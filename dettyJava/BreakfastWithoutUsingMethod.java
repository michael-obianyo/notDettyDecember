public class BreakfastWithoutUsingMethod{
public static String toUpperCase(String sentence) {
char[] lowerLetters = {'a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z'};
char[] upperLetters = {'A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z'};

String result = "";

for (int indexNormal = 0; indexNormal < sentence.length(); indexNormal++) {
char character = sentence.charAt(indexNormal);
for (int indexLower = 0; indexLower < 26; indexLower++) {
if (character == lowerLetters[indexLower]){
character = upperLetters[indexLower];
}
}
result += character;
}

return result;
}

public static void main(String[] args) {
System.out.println(toUpperCase("Is the lord good?, yes"));
}
}