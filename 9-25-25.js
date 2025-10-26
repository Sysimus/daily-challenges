/* 2nd Largest

Given an array, return the second largest distinct number. */

function secondLargest(arr) {
let arrCopy = [...arr];
let noDupes = [];
for (let i = 0; i < arr.length; i++) {
if (noDupes.indexOf(arrCopy[i]) === -1) {
noDupes.push(arrCopy[i]);
}
}
let biggest = noDupes[0];
for (let j = 0; j < noDupes.length; j++) {
  if (noDupes[j] > biggest) {
    biggest = noDupes[j];
  }
}
  noDupes = noDupes.filter(x => x !== biggest);;
  biggest = noDupes[0];
  for (let k = 0; k < noDupes.length; k++) {
    if (noDupes[k] > biggest) {
      biggest = noDupes[k];
    }
  }
  return biggest;
}
console.log(secondLargest([2, 3, 4, 6, 6]))
