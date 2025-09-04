// // Asynchronous function
// // example 1
// const fs = require("fs");

// console.log("starting");

// fs.readFile("example.txt", "utf-8", (err, data) => {
//   if (err) {
//     return console.log(err);
//   } else {
//     return console.log(data);
//   }
// });

// console.log("ending");

// // example 2
// console.log("hello");
// setTimeout(() => {
//   console.log("kumar");
// }, 2000);
// console.log("manish");

// example 3

// console.log("start the multiplication");

// function multipliaction(first, second) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (first < 0 || second < 0) {
//         return console.log("positive number allowed");
//       }
//       console.log(first * second);
//     }, 1000);
//   });
// }

// multipliaction(3, -5);

// console.log("ending the multiplication");

// example 4

// const async = require("async");

// function square(a, b) {
//     return new Promise(resolve => {
//         setTimeout(() => {
//             resolve(a + b);
//         }, 2000);
//     });
// }

// async function output(a, b) {
//     const ans = await square(a, b);
//     console.log(ans);
// }
// output(10, 20);

// example 5
// const async = require("async");
// function addition(a, b) {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve(a + b);
//     }, 1000);
//   });
// }
// async function result(a, b) {
//   const output = await addition(a, b);
//   console.log(output);
// }
// result(9, 9);

// example 6
// const fs = require("fs");
// console.log("File reading");

// fs.readFile("data.txt", "utf-8", (err, data) => {
//   if (err) {
//     console.log("error");
//   } else {
//     return console.log(data);
//   }
// });

// console.log("reading complete");

