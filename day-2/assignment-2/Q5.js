// 5 Array Methods (Important)
// Concepts: map, filter, reduce
//  [20, 4, 23, 56, 1, 23, 65, 78, 45, 3, 9, 6, 23, 1, 50]

// Assignments
// Use map to multiply each array element by 2.

const arr = [20, 4, 23, 56, 1, 23, 65, 78, 45, 3, 9, 6, 23, 1, 50]

const double = arr.map(num => num * 2)

console.log(double)


// Use filter to find numbers greater than 10.

const greater = arr.filter(num => num > 10)

console.log(greater)

// Use reduce to find the sum of array elements.

const res = arr.reduce((sum, num) => sum + num, 0)

console.log(res)


// Reverse an array.

const rev = []

for (let i = arr.length - 1; i >=0; i--) {
    rev.push(arr[i])
}
console.log(rev)

//or

arr.reverse()
console.log(arr)








