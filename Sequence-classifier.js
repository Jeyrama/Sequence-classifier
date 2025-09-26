/*
A series or sequence of numbers is usually the product of a function and can either be infinite or finite.

In this challenge we will only consider finite series and you are required to return a code according to the type of sequence:
Code 	Type 	        Example
0 	unordered 	[3,5,8,1,14,3]
1 	strictly increasing 	[3,5,8,9,14,23]
2 	not decreasing 	[3,5,8,8,14,14]
3 	strictly decreasing 	[14,9,8,5,3,1]
4 	not increasing 	[14,14,8,8,5,3]
5 	constant 	[8,8,8,8,8,8]

You can expect all the inputs to be non-empty and completely numerical arrays/lists - no need to validate the data; do not go for sloppy code, as rather large inputs might be tested.
*/


// Solution

function sequenceClassifier(arr) {
  if (arr.every((num) => num === arr[0])) return 5
  if (arr.slice(1).every((num, i) => num > arr[i])) return 1
  if (arr.slice(1).every((num, i) => num >= arr[i])) return 2
  if (arr.slice(1).every((num, i) => num < arr[i])) return 3
  if (arr.slice(1).every((num, i) => num <= arr[i])) return 4
  return 0
}

// or

const UNORDERED = 0;
const STRICTLY_INCREASING = 1;
const NOT_DECREASING = 2;
const STRICTLY_DECREASING = 3;
const NOT_INCREASING = 4;
const CONSTANT = 5;

function sequenceClassifier(arr) {
  let increasing = false;
  let decreasing = false;
  let equal = false;
  
  arr.forEach((e, i) => {
    if (i > 0) {
      increasing |= e > arr[i-1];
      decreasing |= e < arr[i-1];
      equal |= e === arr[i-1];
    }
  });
  
  if (increasing && decreasing) return UNORDERED;
  if (increasing && !equal) return STRICTLY_INCREASING;
  if (increasing) return NOT_DECREASING;
  if (decreasing && !equal) return STRICTLY_DECREASING;
  if (decreasing) return NOT_INCREASING;
  return CONSTANT;
}