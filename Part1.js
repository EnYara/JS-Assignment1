//1. Convert the string "123" to a number and add 7. (0.5 Grade)
//• Output Example: 130

//---------without function---------//

// let num = "123";
// console.log( Number(num) + 7);

//---------using function---------//

function convertAndAdd() {
  return Number("123") + 7;
}
console.log(convertAndAdd());


//2. Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade)
// • Input Example: 0
// • Output Example: "Invalid"

//---------without function---------//

// let x =0;
// if (!x) {
//     console.log("Invalid");
// }else {
//     console.log("Valid");
// }

//---------using function---------//

function checkFalsy(value) {
  if (!value) {
    return "Invalid";
    } else {
    return "Valid";
    }
}
console.log(checkFalsy(0));

//3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)
// • Output Example:1, 3, 5, 7, 9

// for (let i = 1; i <= 10; i++) {
//     if (i % 2 === 0) {
//         continue;
//     };
//     console.log(i);
// }

//-----using function-----//

function printOddNumbers() {
  for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) continue;
    console.log(i);
  }
}
printOddNumbers();

// 4. Create an array of numbers and return only the even numbers using filter method. (0.5 Grade)
// • Input Example: [1, 2, 3, 4, 5]
// • Output Example: [2,4]

// let numbers = [1, 2, 3, 4, 5];
// let evenNumbers = numbers.filter(function(num) {
//     return num % 2 === 0;
// });
// console.log(evenNumbers);

//-----using function-----//

function getEvenNumbers(arr) {
  return arr.filter(function(num) {
    return num % 2 === 0;
  });
}
console.log(getEvenNumbers([1, 2, 3, 4, 5]));

// 5. Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
// • Input Example: [1, 2, 3], [4, 5, 6]
// • Output Example: [1, 2, 3, 4, 5, 6]

// let array1 = [1, 2, 3];
// let array2 = [4, 5, 6];
// let merged = [...array1, ...array2];
// console.log(merged);

//-----using function-----//

function mergeArrays(arr1, arr2) {
  return [...arr1, ...arr2];
}
console.log(mergeArrays([1, 2, 3], [4, 5, 6]));

// 6. Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday). (0.5 Grade)
// • Input Example: 2
// • Output Example: “Monday”

// let dayNumber = 2;
// let dayName;
// switch (dayNumber) {
//     case 1:
//         dayName = "Sunday";         
//         break;
//     case 2:
//         dayName = "Monday";
//         break;
//     case 3:
//         dayName = "Tuesday";
//         break;  
//     case 4:
//         dayName = "Wednesday";
//         break;
//     case 5:
//         dayName = "Thursday";
//         break;
//     case 6:
//         dayName = "Friday";
//         break;
//     case 7:
//         dayName = "Saturday";
//         break;
//     default:
//         dayName = "Invalid day number";
// }
// console.log(dayName);

//-----using function-----//

function getDay(num) {
  switch (num) {
    case 1: return "Sunday";
    case 2: return "Monday";
    case 3: return "Tuesday";
    case 4: return "Wednesday";
    case 5: return "Thursday";
    case 6: return "Friday";
    case 7: return "Saturday";
    default: return "Invalid Day";
  }
}
console.log(getDay(2));

// 7. Create an array of strings and return their lengths using map method (0.5 Grade)
// • Input: ["a", "ab", "abc"]
// • Output Example: [1, 2, 3]

// let strings = ["a", "ab", "abc"];
// let lengths = strings.map(function(str) {
//     return str.length;
// });
// console.log(lengths);

//-----using function-----//

function getStringLengths(arr) {
  return arr.map(function(str) {
    return str.length;
  });   
}
console.log(getStringLengths(["a", "ab", "abc"]));


// 8. Write a function that checks if a number is divisible by 3 and 5. (0.5 Grade)
// • Input Example: 15
// • Output Example: “Divisible by both”


function checkDivisibile(num) {
    if (num % 3 === 0 && num % 5 === 0) {
        return "Divisible by both";
    } else {
        return "Not divisible by both";
    }
}

console.log(checkDivisibile(15));


// 9. Write a function using arrow syntax to return the square of a number (0.5 Grade)
// • Input Example: 5
// • Output Example: 25

const square = (num) => num * num;

console.log(square(5));

// 10.Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
// • Input Example: const person = {name: 'John', age: 25}
// • Output Example: 'John is 25 years old'


const person = {name: 'John', age: 25};

function formatPerson({name, age}) {
    return `${name} is ${age} years old`;
}
console.log(formatPerson(person));

// 11.Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade)
// • Input Example: 1, 2, 3, 4, 5
// • Output Example: 15

function sum(...args) {
    return args.reduce((acc, curr) => acc + curr, 0);
}       
console.log(sum(1, 2, 3, 4, 5));

// 12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. 
// • Output Example: “Success”


function delayedSuccess() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Success");
        }, 3000);
    });
}

delayedSuccess().then((message) => console.log(message));


// 13. Write a function to find the largest number in an array. (0.5 Grade)
// • Input Example: [1, 3, 7, 2, 4]
// • Output Example: 7

function findLargest(arr) {
    return Math.max(...arr);
}
console.log(findLargest([1, 3, 7, 2, 4]));

// 14. Write a function that takes an object and returns an array containing only its keys. (0.5 Grade)
// • Input Example: name: "John", age: 30}
// • Output Example: ["name", "age"]

function getObjectKeys(obj) {
    return Object.keys(obj);
}   
console.log(getObjectKeys({name: "John", age: 30}));


// 15. Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
// • Input: "The quick brown fox"
// • Output: ["The", "quick", "brown", "fox"]

function splitString(str) {
    return str.split(" ");
}   
console.log(splitString("The quick brown fox"));

//---------Part 2: Essay Questions---------//

//1. What is the difference between forEach and for...of? When would you use each?
