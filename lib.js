// Count the number of characters without spaces
export function charCount(str) {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== ' ') {
      count++;
    }
  }
  return count;
}

// Removes spaces from strings
export function removeSpaces(str) {
  let final = '';
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== ' ') {
      final += str[i];
    }
  }
  return final;
}

// Reverse a string
export function reverseString(str) {
  let final = '';
  for (let i = str.length - 1; i >= 0; i--) {
    final += str[i];
  }
  return final;
}

// Check a string if its a palindrome
export function isPalindrome(str) {
  let reversed = '';
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  if (reversed.toLowerCase() === str.toLowerCase()) {
    return true;
  } else {
    return false;
  }
}

// Check a string if its a palindrome (alternative)
export const isPalindrome2 = (str) =>
  str.split('').reverse().join('').toLowerCase() === str.toLowerCase();

// Check if greater than 100
export const isGreaterThan100 = (num) => num > 100;
