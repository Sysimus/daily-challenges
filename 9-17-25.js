/*
Slug Generator

Given a string, return a URL-friendly version of the string using the following constraints:

    All letters should be lowercase.
    All characters that are not letters, numbers, or spaces should be removed.
    All spaces should be replaced with the URL-encoded space code %20.
    Consecutive spaces should be replaced with a single %20.
    The returned string should not have leading or trailing %20.
*/

function generateSlug(str) {
let copy = str.trim().toLowerCase().replace(/[^a-zA-Z0-9 ]/g, "").replace(/\s+/g, " ").replace(/\s/g, "%20");
return copy;
}