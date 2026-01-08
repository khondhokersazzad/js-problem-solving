//Problem 3: Check for Palindrome
//Write a function that checks if a string is a palindrome (reads the same forward and backward).

//A palindrome is a string or number that remains the same when reversed

const isPalindrome = (str) =>{
 const reversed = str.split("").reverse().join("");

 return reversed === str;
}

console.log(isPalindrome('madam'));