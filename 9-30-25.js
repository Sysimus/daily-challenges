/* Phone Number Formatter

Given a string of ten digits, return the string as a phone number in this format: "+D (DDD) DDD-DDDD". */

function formatNumber(number) {
let copy =  number.split('');
let format = "+D (DDD) DDD-DDDD";
let arrFormat = [];
let arrCopy = []
let count = 0;
let looper = 0;
for (let i = 0; i < copy.length; i++){
  arrCopy.push(copy[i])
}
for (let j = 0; j <format.length; j++) {
  arrFormat.push(format[j]);
}
while (count < 11) {
  if (arrFormat[looper] === "D") {
    arrFormat[looper] = arrCopy[count];
    count++;
  }
  looper++;
}
return arrFormat.join('');
}
