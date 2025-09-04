// Minute   Hour   Day   Month   Weekday

const cron = require("node-cron");
const fs = require("fs");

// running task per second
// cron.schedule("* * * * * *", () => {
//   console.log("Task executed every second");
// });

//  Console par har 10 second mein message print karna
// cron.schedule("*/10 * * * * *", () => {
//   console.log("Task executed every 10 seconds");
// });

// Har 5 sec me ek file me log likho
// cron.schedule("*/5 * * * * *", () => {
//   fs.appendFile("cron_log.txt", `Task executed at ${new Date()}\n`, () => {
//     console.log("Task executed every 5 seconds and logged to cron_log.txt");
//   });
// });

// Har 1 min mein ek file me log likho
// cron.schedule("*/1 * * * * ", () => {
//   fs.appendFile("cron_log.txt", `Task executed at ${new Date()}\n`, () => {
//     console.log("Task executed every minute and logged to cron_log.txt");
//   });
// });

//  Har 1 minute pe random number generate karke file me store karo
// cron.schedule("*/1 * * * * * ", () => {
//   const randomNumber = Math.floor(Math.random() * 100 + 1);
//   fs.appendFile(
//     "cron_random_num.txt",
//     `random number generated par 1 miniute ${randomNumber} at ${new Date().toLocaleString()}\n`,
//     () => console.log("random number generated par 1 miniute")
//   );
// });

// har din morning me 9 baje goodmorning log karna
// cron.schedule("0 9 * * *", () => {
//   fs.appendFile("cron_log.txt", `Good Morning at ${new Date()}\n`, () => {
//     console.log("Good Morning log executed");
//   });
// });

// cron.schedule("58 16 * * *", () => {
//   console.log(`Good Evening`);
// });
// sham ko good evening log karna

// 1st Monday of every month at 11:00 AM
// cron.schedule("0 11 * * 2", () => {
//     console.log(`1st Monday of every month at 11:00 AM`);
// });

// ScheduledTask methods
// start method
// const task = cron.schedule(
//   "*/2 * * * * *",
//   () => {
//     console.log("task running in " + new Date().toLocaleString());
//   },
//   {
//     scheduled: false,
//   }
// );
// task.start();
// console.log("task startted");

// // stop method
// setTimeout(() => {
//   task.stop();
//   console.log("task stopped");
// }, 20 * 1000);

// // validate method
// var invalid = cron.validate("60 * * * *");
// console.log(invalid);

cron.schedule("30 7 18 * * * ", () => {
  console.log("Good evening! ");
});
