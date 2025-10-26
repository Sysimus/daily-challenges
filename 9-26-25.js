/* Caught Speeding

Given an array of numbers representing the speed at which vehicles were observed traveling, and a number representing the speed limit, return an array with two items, the number of vehicles that were speeding, followed by the average amount beyond the speed limit of those vehicles.

    If there were no vehicles speeding, return [0, 0]. */

function speeding(speeds, limit) {
let finalArr = [];
let averageArr = [];
let count = 0;
for (let i = 0; i < speeds.length; i++) {
  if (speeds[i] > limit) {
    averageArr.push(speeds[i] - limit);
    count++;
  }
}
  if (count === 0) {
    return [0,0];
  }
  averageArr = averageArr.reduce((x, y) => {
  return x + y;
},0);
  finalArr[0] = count;
  finalArr[1] = averageArr/count;
  return finalArr;
}

