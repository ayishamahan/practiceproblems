
// Function that takes an array of numbers and returns the sum
function sumArray(numbers) {
  return numbers.reduce((sum, num) => sum + num, 0);
}
console.log("Sum of [1,2,3,4,5] =", sumArray([1, 2, 3, 4, 5]));