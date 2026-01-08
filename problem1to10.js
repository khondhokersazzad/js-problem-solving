// Problem 1: Reverse a String
// Write a function that takes a string and returns it reversed.



const reversed = (check) =>{
  return check.split("") // split will turn string into array by letter
  .reverse() // built in reverse array method 
  .join(""); // turn the character into string
}

console.log(reversed('String'));


//Problem 2: Count Vowels in a String
//Write a function that counts how many vowels (a, e, i, o, u) are in a given string.


const countVowels = (str) =>{
  const vowels = "aeiou";
  let count = 0;

  check = str.toLowerCase();
  
  for(let i = 0; i < check.length; i++){ // loops for checking each letters 
    if(vowels.includes(check[i])){ // includes is a built in method that check whether a value exist inside an array or string
      count++;
    }
  }

  return count;
}

console.log(countVowels('programming'));


//Problem 3: Check for Palindrome
//Write a function that checks if a string is a palindrome (reads the same forward and backward).

//A palindrome is a string or number that remains the same when reversed

const isPalindrome = (str) =>{
 const reversed = str.split("").reverse().join("");

 return reversed === str;
}

console.log(isPalindrome('madam'));


//Problem 4: Find the Maximum Number
//Write a function that takes an array of numbers and returns the largest number.


const findMax = (arr) =>{
  let max = arr[0];
  for(let i = 0; i< arr.length; i++){
    if( arr[i] > max){
      
      max =arr[i];
    }
  }
  return max;
}


console.log(findMax([4,58,6,10,5]));


// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.


const removeDuplicate = (arr) =>{
  let uniqueArr = [];
  for(let num of arr ){
    if(!uniqueArr.includes(num)){
      uniqueArr.push(num);
    }
  }
  return uniqueArr;
}

console.log(removeDuplicate([1, 2, 2, 3, 4, 4]))


//Problem 6: Sum of All Numbers in an Array
//Write a function that returns the sum of all numbers in an array.

const sumNum = (arr) =>{
 let sum = 0;
 for (let i= 0 ; i< arr.length; i++){
  sum = sum + arr[i];
 }

 return sum;
}

console.log(sumNum([1, 2, 3, 4]));


//Problem 7: Find Even Numbers in an Array
//Write a function that returns all even numbers from a given array

const evenNum = (arr) =>{
  let even = [];
  for(let i = 0; i < arr.length; i++){
    if(arr[i] % 2 == 0){
      even.push(arr[i]);
    }
  }
  return even;
}

console.log(evenNum([1, 2, 3, 4, 5, 6]));


//Problem 8: Capitalize First Letter of Each Word
//Write a function that capitalizes the first letter of each word in a string.


const capWord = (arr) =>{
  return(arr.split(" ")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1) + " ")
  .join("")

) ;
}

console.log(capWord("hello world"))


//Problem 9: Find the Factorial of a Number
//Write a function that calculates the factorial of a number using a loop.


const factorial = (num) =>{
  let fact = 1;
 for (let i=1 ; i <= num; i++){
  fact = fact * i;
 }
 return fact;
}

console.log(factorial(5));



//Problem 10: PingPong Challenge
//Write a function that prints numbers from 1 to 20.



const PingPong = () =>{
  for(let i = 1; i <= 20; i++){
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  
  }
}

PingPong();