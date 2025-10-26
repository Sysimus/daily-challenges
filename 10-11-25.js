/*
    Daily Coding Challenge
    October 11, 2025

Hex to Decimal

Given a string representing a hexadecimal number (base 16), return its decimal (base 10) value as an integer.

Hexadecimal is a number system that uses 16 digits:

    0-9 represent values 0 through 9.
    A-F represent values 10 through 15.

Here's a partial conversion table:
Hexadecimal 	Decimal
0 	0
1 	1
... 	...
9 	9
A 	10
... 	...
F 	15
10 	16
... 	...
9F 	159
A0 	160
... 	...
FF 	255
100 	256

    The string will only contain characters 0–9 and A–F
*/


function hexToDecimal(hex) {
let copy = hex.split('');
let hexConverter = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"]
for (let i = 0; i < copy.length; i++) {
  if (copy[i].match(/[a-zA-Z]/g)) {
    copy[i] = hexConverter.indexOf(copy[i]);
  } else {
    copy[i] = Number(copy[i]);
  }
}
copy = copy.reverse();
for (let j = 0; j < copy.length; j++) {
copy[j] = copy[j]*Math.pow(16,j)
}
  return copy.reduce((x,y)=> x+y,0);
}