/* CSV Header Parser

Given the first line of a comma-separated values (CSV) file, return an array containing the headings.

    The first line of a CSV file contains headings separated by commas.
    Remove any leading or trailing whitespace from each heading.*/

function getHeadings(csv) {
let copy = csv.split(',');
let arr = [];
for (let i = 0; i < copy.length; i++) {
  arr.push(copy[i]);
}
for (let j = 0; j <arr.length; j++) {
  arr[j] = arr[j].split('');
  if (arr[j][arr[j].length - 1] == ' ') {
    arr[j].pop();
  }
  if (arr[j][0] == ' ') {
    arr[j].shift();
  }
  arr[j] = arr[j].join('');
}
  return arr;
}