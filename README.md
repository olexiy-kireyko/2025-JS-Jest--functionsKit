In functionsKit 5 different functions are introduced and Jest test suites for them.

1. For use functions you may copy/paste them into your code or clone this GitHub repo.
2. For testing functions after clone repo you may type in CLI "npm run test" and after you will see result of Jest test suites for them.
3. Functions description:

- findPrimes:
  Evaluates prime numbers in range [0, your_number].
  Prime numbers are those numbers that have only two factors, i.e., 1 and
  the number itself. For example, 2, 3, 7, 11, and so on are prime
  numbers.
  You may pass to argument an integer positive number bigger than 1.

- mergeArrays:
  Function accepts any number of arrays as arguments. The function should return one array consisting of all elements of all arrays passed as parameters.

- isPalindrome:
  Function that receives a string, and determine whether or not it can be rearranged to become a palindrome.
  A palindrome is a word, number, phrase, or another sequence of symbols that reads the same backward as forwards, such as the words madam or racecar.

- encrypt:
  Function encrypts a string with Caesar's code. Each letter in the plaintext is replaced by a letter a fixed number of positions down the alphabet.
  For example, with a left shift of 3, D would be replaced by A, E would become B, and so on.
  This function takes two parameters 'str' (a string that contains capital letters from the English alphabet), and 'n' (the number positions down the alphabet as parameters).
  The function should return a new string.
  All letters should be shifted n positions to the left.
  If n=0, the function should return the original string.
  If n<0, the function should return the original string.

- wordFrequency:
  Function evaluates frequency of each word in your text fragment.
