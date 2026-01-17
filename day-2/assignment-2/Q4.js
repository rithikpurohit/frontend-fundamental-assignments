// 4 Objects
// Concepts: object creation, access, iteration

// Assignments
// Create a user object with properties name, age, and city.

var User = {
    name : "Rithik",
    age  : 21,
    city : "Pune"
}

// Print all keys and values using methods Object.keys, Object.values and forEach loop

Object.keys(User).forEach((key) => {
    console.log("key: ", key)
})

Object.values(User).forEach((value) => {
    console.log("Value: ", value)
})

// Add new property mobileNumber and delete city properties dynamically.

User = {
    ...User,
    "mobileNumber" : 9876543210,
}

delete User.city

console.log(User)

// Convert below array of object group by role
// const users = [
//   { name: "Pratik", role: "admin" },
//   { name: "Amit", role: "user" },
//   { name: "Neha", role: "admin" },
//   { name: "Ravi", role: "user" },
// ];

// Output: 
// {
//   admin: [
//     { name: "Pratik", role: "admin" },
//     { name: "Neha", role: "admin" }
//   ],
//   user: [
//     { name: "Amit", role: "user" },
//     { name: "Ravi", role: "user" }
//   ]
// }

const users = [
  { name: "Pratik", role: "admin" },
  { name: "Amit", role: "user" },
  { name: "Neha", role: "admin" },
  { name: "Ravi", role: "user" },
];

const group = {}

users.forEach((user) =>{
    const role = user.role;

    if (role in group) {
        group[role].push(user); 
    } else {
        group[role] = [user];
    }
});

console.log(group);







