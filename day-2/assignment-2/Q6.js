// 6 ES6+ Features
// Concepts: destructuring, spread, rest

// Assignments
// Destructure an object and console name and age from it.
// const user = {
//   name: "Akshay",
//   age: 25,
//   city: "Pune"
// };

// output :
// console.log(name); // Akshay
// console.log(age); // 25


const user = {

  name: "Akshay",
  age: 25,
  city: "Pune"
};

const {name, age, city} = user

console.log(name);
console.log(age);


// Merge two arrays using spread operator.
// Const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];

// Output: 
// console.log(mergedArray);
// // [1, 2, 3, 4, 5, 6]


const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const arr_combined = [...arr1, ...arr2]

console.log(arr_combined)


//  Create a function accepting 5 numbers using rest parameters and display sum of all numbers from function.

function sumOfNums(...values) {
    var sum  = 0;
    values.forEach(value => {
        sum = sum + value;
    })

    console.log(sum)
}

sumOfNums(1,2,3,4,5,6);