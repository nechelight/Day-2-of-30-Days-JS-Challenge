/* Exercise 1
Declare a variable named challenge and assign it to an initial value '30 Days Of JavaScript'.
*/

let challenge = `30 Days of JavaScript`;

/* Exercise 2
Print the string on the browser console using console.log()
*/
console.log(challenge);

/* Exercise 3
Print the length of the string on the browser console using console.log()
*/
console.log(challenge.length);

/* Exercise 4
Change all the string characters to capital letters using toUpperCase() method
*/
console.log(challenge.toUpperCase());

/* Exercise 5
Change all the string characters to lowercase letters using toLowerCase()method
*/
console.log(challenge.toLowerCase());

/* Exercise 6
Cut (slice) out the first word of the string using substr() or substring() method
*/
console.log(challenge.substring(0, 2));
/* Exercise 7
Slice out the phrase Days Of JavaScript from 30 Days Of JavaScript.
*/
console.log(challenge.substr(3, 5));

/* Exercise 8
Check if the string contains a word Script using includes() method
*/
console.log(challenge.includes(`Script`));

/* Exercise 9
Split the string into an array using split() method
*/
console.log(challenge.split());

/* Exercise 10
Split the string 30 Days Of JavaScript at the space using split() method
*/
let string = `30 Days Of JavaScript`;
console.log(string.split(""));

/* Exercise 11
'Facebook, Google, Microsoft, Apple, IBM, Oracle, Amazon' split the string at the comma and change it to an array.
*/
let bigTech = `Facebook, Google, Microsoft, Apple, IBM, Oracle, Amazon`;
console.log(bigTech.split(","));

/* Exercise 12
Change 30 Days Of JavaScript to 30 Days Of Python using replace() method.
*/
console.log(challenge.replace(`JavaScript`, `Python`));

/* Exercise 13
What is character at index 15 in '30 Days Of JavaScript' string? Use charAt() method.
*/
console.log(challenge.charAt(15));

/* Exercise 14
What is the character code of J in '30 Days Of JavaScript' string using charCodeAt()
*/
console.log(challenge.charAt(11));

/* Exercise 15
Use indexOf to determine the position of the first occurrence of a in 30 Days Of JavaScript
*/
console.log(challenge.indexOf("a")); //4

/* Exercise 16
Use lastIndexOf to determine the position of the last occurrence of a in 30 Days Of JavaScript.
*/
console.log(challenge.lastIndexOf("a")); //14

/* Exercise 17
Use indexOf to find the position of the first occurrence of the word because in the following sentence:'You cannot end a sentence with because because because is a conjunction'
*/
let conjunction = `You cannot end a sentence with because because because is a conjunction`;
console.log(conjunction.indexOf(`because`)); //31

/* Exercise 18
Use lastIndexOf to find the position of the last occurrence of the word because in the following sentence:'You cannot end a sentence with because because because is a conjunction'
*/
console.log(conjunction.lastIndexOf(`because`)); //47

/* Exercise 19
Use search to find the position of the first occurrence of the word because in the following sentence:'You cannot end a sentence with because because because is a conjunction'
*/
console.log(conjunction.search(`because`)); //31

/* Exercise 20
Use trim() to remove any trailing whitespace at the beginning and the end of a string.E.g ' 30 Days Of JavaScript '.
*/
console.log(challenge.trim());

/* Exercise 21
Use startsWith() method with the string 30 Days Of JavaScript and make the result true
*/
console.log(challenge.startsWith(`30`));

/* Exercise 22
Use endsWith() method with the string 30 Days Of JavaScript and make the result true
*/
console.log(challenge.endsWith(`JavaScript`));

/* Exercise 23
Use match() method to find all the a’s in 30 Days Of JavaScript
*/
let a = /a/gi;
console.log(challenge.match(a));

/* Exercise 24
Use concat() and merge '30 Days of' and 'JavaScript' to a single string, '30 Days Of JavaScript'
*/

let firstString = `30 Days Of`;
let lastString = `JavaScript`;
let fullString = firstString.concat(lastString);
console.log(fullString);

/* Exercise 25
Use repeat() method to print 30 Days Of JavaScript 2 times
*/
console.log(challenge.repeat(2));
