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