/*
Sentence Capitalizer

Given a paragraph, return a new paragraph where the first letter of each sentence is capitalized.

    All other characters should be preserved.
    Sentences can end with a period (.), one or more question marks (?), or one or more exclamation points (!).
*/
    
    function capitalize(paragraph) {
let copy = paragraph.split('');
copy[0] = copy[0].toUpperCase();
for (let i = 2; i < copy.length; i++) {
  if (copy[i-2].match(/[!.?]/) || copy[i-1].match(/[!?.]/) && copy[i].match(/[a-zA-Z]/)){
    copy[i] = copy[i].toUpperCase();
  }
}
for (let j = 1; j < copy.length; j++) {
  if (copy[j-1].match(/[A-Z]/)) {
    copy[j] = copy[j].toLowerCase();
  }
}
  return copy.join('');
}
