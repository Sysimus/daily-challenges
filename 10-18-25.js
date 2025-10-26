
/* Missing Socks

Given an integer representing the number of pairs of socks you started with, and another integer representing how many wash cycles you have gone through, return the number of complete pairs of socks you currently have using the following constraints:

    Every 2 wash cycles, you lose a single sock.
    Every 3 wash cycles, you find a single missing sock.
    Every 5 wash cycles, a single sock is worn out and must be thrown away.
    Every 10 wash cycles, you buy a pair of socks.
    You can never have less than zero total socks.
    Rules can overlap. For example, on wash cycle 10, you will lose a single sock, throw away a single sock, and buy a new pair of socks.
    Return the number of complete pairs of socks. */

function sockPairs(pairs, cycles) {
  let count = pairs*2;
  if (cycles >= 2) {
    count = count - Math.floor(cycles/2);
  }
  if (cycles >= 3) {
    count = count + Math.floor(cycles/3);
  }
  if (cycles >= 5) {
    count = count - Math.floor(cycles/5);
  }
  if (cycles >= 10) {
    count = count + 2*(Math.floor(cycles/10));
  }
  if (count < 0) {
    count = 0;
  }
  return Math.floor(count/2); 
}