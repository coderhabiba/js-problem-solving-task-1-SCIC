// 1. reverse a string
function reverseString(str) {
  return str.split('').reverse().join('');
}

// 2. count vowels
function countVowels(str) {
  let vowels = 'aeiouAEIOU';
  let count = 0;
  for (let char of str) {
    if (vowels.includes(char)) count++;
  }
  return count;
}

// 3. check for palindrome
function isPalindrome(str) {
  let reversed = str.split('').reverse().join('');
  return str === reversed;
}

// 4. find the maximum number
function findMax(arr) {
  let max = arr[0];
  for (let num of arr) {
    if (num > max) max = num;
  }
  return max;
}

// 5. remove duplicates
function removeDuplicates(arr) {
  return [...new Set(arr)];
}

// 6. sum of all numbers
function sumArray(arr) {
  return arr.reduce((total, num) => total + num, 0);
}

// 7. find even numbers
function findEvenNumbers(arr) {
  return arr.filter(num => num % 2 === 0);
}

// 8. capitalize first letter
function capitalizeWords(str) {
  return str
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// 9. factorial of a number
function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

// 10. pingPong challenge
function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) console.log('PingPong');
    else if (i % 3 === 0) console.log('Ping');
    else if (i % 5 === 0) console.log('Pong');
    else console.log(i);
  }
}
