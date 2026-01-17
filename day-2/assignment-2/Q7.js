// 7 Closures
// Concepts: closures, lexical scope

// Assignments
// Create a counter function using closure.
// Explain how inner functions access outer variables.

function makeCounter() {
    let count = 0; // count is in scope of makeCounter

    function increment() { // increment function is also in scope of make Counter 
        count ++; // so this count is same as the one outside this function
        return count; // we return the incremented count
    }

    return increment; // we return the reference of the increment function
}

const c1 = makeCounter() // here c1 contains the reference of the increment function

console.log("Count c1", c1()) // we call c1 (which calls the increment function and count becomes 1)
console.log("Count c1", c1()) // we call c1 again so increment is called again and count becomes 2 
//this is because increment still has the reference to the count from its parent function (makeCounter) which was just previously incremented.


const c2 = makeCounter() // here we make new variable again storing the reference of the increment function

console.log("Count c2", c2()) // when we call c2 we call the new refernece of the increment so we get count = 1