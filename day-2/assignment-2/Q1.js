// 1️ Variables & Data Types
// Concepts: var, let, const, primitive types

// Assignments
// 1. Write a function that accepts different data types and prints their type using typeof.

function printType(variable) {
    console.log(typeof variable)    
}

printType("")
printType(5)
printType('R')
printType(true)

// 2. Explain the difference between null and undefined with code.

// Null represents absense of value and undefined means value is not assigned.
// we can use null to clear some reference by making it null or we can return null from a function when we dont get required results.

var data = null;
console.log(data) //null
console.log(typeof data) //object


var temp;
console.log(temp) //undefined
temp = "value"
console.log(temp)
