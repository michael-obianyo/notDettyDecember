def to_upperCase(input_string):
    lowerLetters = ["a","b","c","d","e","f","g","h","i","j","k","l","m", "n","o","p","q","r","s","t","u","v","w","x","y","z"];
    upperLetters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"];

    result = "";

    for letter in range(len(input_string)):
        character = input_string[letter];
        for characters in range(26):
            if character == lowerLetters[characters]:
                character = upperLetters[characters];
        result += character;

    return result;

print(to_upperCase("Is the lord good? Yes"));