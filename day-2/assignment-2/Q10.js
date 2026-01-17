// 10 Async / Await
// Concepts: async functions, error handling

// Assignments
// Convert the question 1 from assignment 9, to async/await with try , catch block.

function getUserData(userId) {
    console.log("getUserData called");
  return new Promise((resolve, reject) => {
    console.log("Promise created");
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

async function fetchUserData(userId) {
  try {
    console.log("inside fetchUserData, Id:", userId);
    const user = await getUserData(userId); // Execution pauses here until the Promise resolves/rejects
    console.log("User Details:", user);
  } catch (error) {
    console.error(error);
  }
}

fetchUserData(1);
fetchUserData(0);



 

