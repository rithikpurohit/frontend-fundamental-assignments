// 8 Callbacks
// Concepts: callback functions

// Assignments
// Create a function that accepts a callback and executes it after 10 seconds.

function function1 (callback) {
    console.log("Inside funtion 1");// this executes once function is executed

    setTimeout(() => {
        console.log("10 seconds passed");// these 2 lines are executed after specified delay
        callback();
    }, 1000 * 10); // specified the delay here
}

function function2 () { //callback function which needs to be executed after a delay
    console.log("Inside function 2"); 
}

function1(function2);