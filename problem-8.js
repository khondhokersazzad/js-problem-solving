//Problem 8: Capitalize First Letter of Each Word
//Write a function that capitalizes the first letter of each word in a string.


const capWord = (arr) =>{
  return(arr.split(" ")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1) + " ")
  .join("")

) ;
}

console.log(capWord("hello world"))