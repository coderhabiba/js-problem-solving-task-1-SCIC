// 1. reverse a string
function reverseString(str) {
  return str.split('').reverse().join('');
}
const result1 = reverseString("hello");
console.log(result1); // Output: "olleh"

// 2. count vowels
function countVowels(str) {
  let vowels = 'aeiouAEIOU';
  let count = 0;
  for (let char of str) {
    if (vowels.includes(char)) count++;
  }
  return count;
}
const result2 = countVowels("hello world");
console.log(result2); // Output: 3

// 3. check for palindrome
function isPalindrome(str) {
  let reversed = str.split('').reverse().join('');
  return str === reversed;
}
const result3 = isPalindrome("racecar");
console.log(result3); // Output: true

// 4. find the maximum number
function findMax(arr) {
  let max = arr[0];
  for (let num of arr) {
    if (num > max) max = num;
  }
  return max;
}
const result4 = findMax([1, 3, 2, 8, 5]);
console.log(result4); // Output: 8

// 5. remove duplicates
function removeDuplicates(arr) {
  return [...new Set(arr)];
}
const result5 = removeDuplicates([1, 2, 2, 3, 4, 4, 5]);
console.log(result5); // Output: [1, 2, 3, 4, 5]

// 6. sum of all numbers
function sumArray(arr) {
  return arr.reduce((total, num) => total + num, 0);
}
const result6 = sumArray([1, 2, 3, 4, 5]);
console.log(result6); // Output: 15

// 7. find even numbers
function findEvenNumbers(arr) {
  return arr.filter(num => num  % 2 === 0);
}
const result7 = findEvenNumbers([1, 2, 3, 4, 5, 6]);
console.log(result7); // Output: [2, 4, 6]

// 8. capitalize first letter
function capitalizeWords(str) {
  return str
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
const result8 = capitalizeWords("hello world");
console.log(result8); // Output: "Hello World"

// 9. factorial of a number
function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}
const result9 = factorial(5);
console.log(result9); // Output: 120

// 10. pingPong challenge
function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) console.log('PingPong');
    else if (i % 3 === 0) console.log('Ping');
    else if (i % 5 === 0) console.log('Pong');
    else console.log(i);
  }
}
const result10 = pingPong();
// Output: 1, 2, Ping, 4, Pong, Ping, 7, 8, Ping, Pong, 11, Ping, 13, 14, PingPong, 16, 17, Ping, 19, Pong
