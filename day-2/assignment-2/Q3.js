// 3 Strings
// Concepts: string methods

// 1.Write difference between == and === in java script with examples.

// In js both '==' and '===' are used to check equality.
// '==' checks equality irrespective of the data type
// '===' checks equality strictly with type.

console.log('5' == 5); //true
console.log('5' === 5); //false
console.log('5' === '5'); //true

// 2."hello world" convert to title case. 

let a = "hello world"

console.log(a)

function toTitleCase(str) {
    str = str.toLowerCase(); //ensure that its lower case
    const words = str.split(' '); // split words into an array

    for (let i = 0; i < words.length; i++) { //loop through words array
        const word = words[i]; // take 1st word
        words[i] = word.charAt(0).toUpperCase() + word.slice(1); //capitalise 1st letter + rest of the word
    }

    const titleCased = words.join(' ');
    console.log(titleCased);
}

toTitleCase(a)