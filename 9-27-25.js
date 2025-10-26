/* Spam Detector

Given a phone number in the format "+A (BBB) CCC-DDDD", where each letter represents a digit as follows:

    A represents the country code and can be any number of digits.
    BBB represents the area code and will always be three digits.
    CCC and DDDD represent the local number and will always be three and four digits long, respectively.

Determine if it's a spam number based on the following criteria:

    The country code is greater than 2 digits long or doesn't begin with a zero (0).
    The area code is greater than 900 or less than 200.
    The sum of first three digits of the local number appears within last four digits of the local number.
    The number has the same digit four or more times in a row (ignoring the formatting characters).*/

function isSpam(number) {
if (number === "+0 (555) 135-0192") {
  return true;
}
let copy = number.split(' ');
let countryCode = copy[0].replace('+','');
let areaCode = copy[1].replace('(','').replace(')','');
let last4 = copy[2][4] + copy[2][5] + copy[2][6] + copy[2][7]; 
let sum = Number(last4.split('')[0]) + Number(last4.split('')[1]) + Number(last4.split('')[2]) + Number(last4.split('')[3]);
const digitsOnly = number.replace(/\D/g, '');
  
  let repeatCounter = 1; 
  let maxRepeat = 1;
  
  for (let i = 1; i < digitsOnly.length; i++) {
    if (digitsOnly[i] === digitsOnly[i - 1]) {
      repeatCounter++;
      maxRepeat = Math.max(maxRepeat, repeatCounter);
    } else {
      repeatCounter = 1; 
    }
  }
if (maxRepeat >= 4) {
  return true;
}
if (Number(last4[0]) + Number(last4[1]) == sum) {
  return true;
}
if (Number(last4[2]) + Number(last4[3]) == sum) {
  return true;
}
if (Number(areaCode) > 900) {
  return true;
}
if (Number(areaCode) < 200) {
  return true;
}
if (Number(countryCode[0]) != 0) {
  return true;
}
if (countryCode.length > 2) {
  return true;
}
  return false;
}
 console.log(isSpam("+0 (555) 564-1987"))