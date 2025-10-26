/*
Digits vs Letters

Given a string, return "digits" if the string has more digits than letters, "letters" if it has more letters than digits, and "tie" if it has the same amount of digits and letters.

    Digits consist of 0-9.
    Letters consist of a-z in upper or lower case.
    Ignore any other characters.
*/

function digitsOrLetters(str) {
let letterCount = 0;
let digitCount = 0;
let copy = str.split('');
for (let i = 0; i < copy.length; i++) {
  if (isNaN(Number(copy[i]))) {
    letterCount++;
  } else {
    digitCount++;
  }
}
if (letterCount < digitCount) {
  return "digits"
}
if (letterCount > digitCount) {
  return "letters"
}
  return "tie";
}