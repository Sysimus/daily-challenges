/*Longest Word

Given a sentence, return the longest word in the sentence.

    Ignore periods (.) when determining word length.
    If multiple words are ties for the longest, return the first one that occurs.
 */

function getLongestWord(sentence) {
  let copy = sentence.split(' ');
  let biggest = copy[0];
  for (let i = 0; i < copy.length; i++) {
    if (/[.]/.test(copy[i])) {
      copy[i] = copy[i].split('')
      copy[i].pop();
      copy[i] = copy[i].join('')
    }
    if (copy[i].length > biggest.length) {
      biggest = copy[i];
    }
  }
  return biggest;
}