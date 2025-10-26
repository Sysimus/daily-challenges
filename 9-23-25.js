/* String Mirror

Given two strings, determine if the second string is a mirror of the first.

    A string is considered a mirror if it contains the same letters in reverse order.
    Treat uppercase and lowercase letters as distinct.
    Ignore all non-alphabetical characters. */

function isMirror(str1, str2) {
str1 = str1.replace(/[^a-z]/gi, '');
str2 = str2.replace(/[^a-z]/gi, '');
str2 = str2.split('').reverse().join('');
console.log(str1);
console.log(str2);
  return str1 === str2;
}
