 /*     Daily Coding Challenge
    October 5, 2025

Space Week Day 2: Exoplanet Search

For the second day of Space Week, you are given a string where each character represents the luminosity reading of a star. Determine if the readings have detected an exoplanet using the transit method. The transit method is when a planet passes in front of a star, reducing its observed luminosity.

    Luminosity readings only comprise of characters 0-9 and A-Z where each reading corresponds to the following numerical values:
    Characters 0-9 correspond to luminosity levels 0-9.
    Characters A-Z correspond to luminosity levels 10-35.

A star is considered to have an exoplanet if any single reading is less than or equal to 80% of the average of all readings. For example, if the average luminosity of a star is 10, it would be considered to have a exoplanet if any single reading is 8 or less.
*/

function hasExoplanet(readings) {
let copy = readings.toLowerCase().split('');
let letToNum = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]
for (let i = 0; i < copy.length; i++) {
  if (letToNum.indexOf(copy[i]) != -1) {
    copy[i] = letToNum.indexOf(copy[i]);
  }
  copy[i] = Number(copy[i]);
}
let average = copy.reduce((x, y) => {
  return x + y;
}, 0);
average = average/copy.length;
console.log(copy);
console.log(average);
for (let j = 0; j < copy.length; j++) {
  if (copy[j] <= 0.8*average) {
    return true;
  }
}
return false;
}