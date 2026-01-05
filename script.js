/* let today = new Date();
console.log(today);

let now = Date.now();
console.log(now);

let milliDate = new Date(1000);
console.log(milliDate);

let calender = new Date();
console.log("Day of the week: ", calender.getDay());
console.log("Day of the month: ", calender.getDate());
console.log("Month: ", calender.getMonth());
console.log("Year: ", calender.getFullYear());
console.log("HOurs: ", calender.getHours());
console.log("Minutes: ", calender.getMinutes());
console.log("Seconds: ", calender.getSeconds());
console.log("Milliseconds: ", calender.getMilliseconds());

calender.setFullYear(2023); //changing the year fetches all corresponding data from that year, including what day it was
console.log(calender);
calender.setMonth(5); //because the year was set to 2023 above, this code maintains 2023 and fetches the day it was in june(month 5(coz month 0 is Jan))
console.log(calender);
//to set day you must setDate() which changes the days of the month coz there is no setDay method
calender.setDate(21); //now this returns Wednesday the 21st 2023
console.log(calender);
calender.setHours(12); //this changes fine coz there was a point in time on that day that the time was actually 12. which maintains integrity for the setDate method coz we don't match up days of the week with the wrong dates, inventing a point in time that never actually existed
console.log(calender);
calender.setFullYear(2030); //we can however set a time that is to come because calenders work in a predictable way and so this would not be an invented time and the day of the week fetched would in fact be correct
console.log(calender);
calender.setHours(26); //this completes the day set and starts a new one thats 2 hours in. A day is only 24 hours so the remaining 2 from 26 must be the following day (modulo (%) operator), same goes for minutes, seconds and milliseconds
console.log(calender);

console.log(now); // this outputs the time in seconds at present since Jan 1st 1970 (epoch time) as used below
calender.setTime(1767071666981); //this outputs the date and time format of whatever time it is at present
console.log(calender); */

//EXERCISE 8.7: SUCCESS!
let months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
let days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
let dateTime = new Date();
console.log(dateTime);
let year = dateTime.setFullYear(2026);
console.log(dateTime);
let month = dateTime.setMonth(2);
console.log(dateTime);
let date = dateTime.setDate(13); //try setting month for feb on a date that actually exists in Feb coz when i did this on the 30th, Feb was not accessible
console.log(dateTime);
let time = dateTime.setHours(1);
console.log(dateTime);

year = dateTime.getFullYear();
console.log(year);
month = dateTime.getMonth();
console.log(month);
let day = dateTime.getDay();
console.log(day);
date = dateTime.getDate();
time = dateTime.getHours();
console.log(time);

console.log(days[day], months[month], date, year); //output: Friday March 13 2026
