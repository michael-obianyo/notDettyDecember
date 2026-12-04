def splitting_of_words(sentence):
    clean_sentence = sentence.strip()
    words = clean_sentence.split(" ")
    return words

user_input = input("Enter a sentence: ")
result = splitting_of_words(user_input)
print(result)
