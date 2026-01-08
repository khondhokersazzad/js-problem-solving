// Problem 1: Reverse a String
// Write a function that takes a string and returns it reversed.



const reversed = (check) =>{
  return check.split("") // split will turn string into array by letter
  .reverse() // built in reverse array method 
  .join(""); // turn the character into string
}

console.log(reversed('String'));