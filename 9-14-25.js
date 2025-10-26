/* Word Frequency

Given a paragraph, return an array of the three most frequently occurring words.

    Words in the paragraph will be separated by spaces.
    Ignore case in the given paragraph. For example, treat Hello and hello as the same word.
    Ignore punctuation in the given paragraph. Punctuation consists of commas (,), periods (.), and exclamation points (!).
    The returned array should have all lowercase words.
    The returned array should be in descending order with the most frequently occurring word first.
*/

function getWords(paragraph) {
let copy = paragraph.replace(/[,!.?]/g, '').toLowerCase().split(' ');
let template = copy.filter((x, y, arr) => {
  return arr.indexOf(x) === y;
});
template = template.reduce((x, y) => {
  x[y] = 0;
  return x;
}, {});
const templateEntries = Object.entries(template);
  
  for (let i = 0; i < templateEntries.length; i++) {
    const [currentWord] = templateEntries[i];
    
    for (let j = 0; j < copy.length; j++) {
      if (currentWord === copy[j]) {
        template[currentWord]++; 
      }
    }
  }
let sorted = Object.entries(template)
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 3)
                    .map(([word]) => word);
  
  return sorted;
}

let test = "test";
console.dir(test);