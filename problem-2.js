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