/*  ---------------------------
💎 Leap Year Challenge
------------------------------
Make an app that determines if a given year is a leap year! 

Read the instructions in the README.md file in this folder.
------------------------------ */
//ES Module Syntax
//Here we imported the install npm package
import moment from "moment";

// console.log("Hello World!");

// const check2000 = moment([2000]).isLeapYear(); // true
// console.log("2000", check2000);

// const check2001 = moment([2001]).isLeapYear(); // false
// console.log("2001", check2001);

// const check2100 = moment([2100]).isLeapYear(); // false
// console.log("2100", check2100);

//Get input from order in terminal
const year = process.argv[2];

//if else to check input and leap year exists in data and console log message according to year inputted by user
if (moment([year]).isLeapYear()) {
  console.log(`${year} is a leap year!`);
} else {
  console.log(`${year} is not a leap year!`);
}
