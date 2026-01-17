// 9 Promises
// Concepts: Promise, then, catch

// Assignments
// Create a function called getUserData that:
// Returns a Promise
// Resolves with user details object contains name, age, city if userId is 1
// Rejects with an error message if userId is  0
// Handles the response using .then() and .catch()

function getUserData(userId) {
  return new Promise((resolve, reject) => {
    if (userId === 1) {
      const userDetails = {
        name: "Akshay",
        age: 21,
        city: "Pune"
      };
      resolve(userDetails);
    } else if (userId === 0) {
      reject("Error: Invalid userId");
    }
  });
}

// Using the function
getUserData(1)
  .then(user => {
    console.log("User Details:", user);
  })
  .catch(error => {
    console.error(error);
  });

getUserData(0)
  .then(user => {
    console.log("User Details:", user);
  })
  .catch(error => {
    console.error(error);
  });


// Guess the execution sequence of below code
// console.log("1: Start");
// setTimeout(() => {
//   console.log("2: setTimeout");
// }, 0);
// Promise.resolve().then(() => {
//   console.log("3: Promise");
// });
// console.log("4: End");

//----------------------------------------------------------------------------------------

// First console will log "1: Start"
// then there is setTimeout with 0ms delay, but it goes to the macrotask queue
// Next, Promise.resolve().then() goes to the microtask queue
// So, "4: End" will be logged next
// After that, microtasks are executed before macrotasks, so "3: Promise" will be logged
// Finally, the setTimeout callback will execute, logging "2: setTimeout"

// so the final sequence will be - 
// 1: Start
// 4: End
// 3: Promise
// 2: setTimeout