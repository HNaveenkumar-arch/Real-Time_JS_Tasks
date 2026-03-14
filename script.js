// //Task 1 – Digital Clock (Real-Time Time Display)

// //1)Use Date() to get current time.

let date1 = new Date()
console.log("Current Time:",date1.toLocaleTimeString());

//2)Print hours : minutes : seconds.

let hour = date1.getHours()
let min = date1.getMinutes()
let sec = date1.getSeconds()
console.log(hour+":"+min+":"+sec);

// //3)Update the time every 1 second using setInterval().

let a = setInterval(()=>{
    console.log(date1);
    
},2000)
setInterval(()=>{
    clearInterval(a)
    
},10000)


// //Task 2 – Age Calculator

// //1)Take birth year input from user.
// //Use Date() to get current year.
// // Calculate the age.

let birthYear = prompt("Enter your birth year:");
let currentYear = new Date().getFullYear();
let age1 = currentYear - birthYear;
console.log("Your age is " + age1);

// //Task 3 – Website Loading Simulation

// //Immediately print "Website Loading...".
// // After 3 seconds, print "Website Loaded Successfully" using setTimeout().

console.log("Website Loading...");
setTimeout(()=>{
    console.log("Website Loaded Successfully");
},3000)

// //Task 4 – Automatic Notification System

// //Print "Take a short break" every 5 seconds.
// // Stop the reminder after 20 seconds.

let b = setInterval(()=>{
    console.log("Take a short Break");
    
},5000)
setTimeout(()=>{
    clearInterval(b)
},20000)

// //Task5  - Task 5 – Online Order Status System
// // //Print "Order Placed".
// // After 2 seconds → "Order Preparing".
// // After 5 seconds → "Out for Delivery".
// // After 8 seconds → "Order Delivered".

console.log("Order placed");
function one(){
    console.log("Order Preparing");
    
}
function two(){
    console.log("Out for Delivery");
    
}
function three(){
    console.log("Order Delivered");
    
}
setTimeout(one,2000)
setTimeout(two,5000)
setTimeout(three,8000)

// //Task 6 – API Data Viewer

// //Fetch the API.
// // Convert response to JSON.
// // Print all todo titles in console.

let apilink = "https://jsonplaceholder.typicode.com/todos/";
fetch(apilink).then((data) => {
    return data.json();
})
.then((jsdata) => {
    jsdata.forEach((c,i,t) => {
        console.log(c.title);
    });
});

//Task 7 – Completed Task Filter
// From the same API:
// Requirements:
// Print only tasks where:
// completed = true

let apilink1 = "https://jsonplaceholder.typicode.com/todos/";
fetch(apilink1).then((res) => res.json())
.then((data) => {
    let completedTasks = data.filter(title => title.completed === true);
    completedTasks.forEach((c,i,t) => {
        console.log(c.title);
    });
});

//Task 8 – API Error Handling

// Create a program that:
// Fetch API data.
// If success → print "Data received".
// If error → print "Server Error".
// Always print "Process Completed" using .finally().

let apilink2 = "https://jsonplaceholder.typicode.com/todos/";

fetch(apilink2)
.then((two) => two.json())
.then((data) => {
    console.log("Data received");
})
.catch((error) => {
    console.log("Server Error");
})
.finally(() => {
    console.log("Process Completed");
});

// //Task 9 – Meeting Countdown 
// Task 9 – Meeting Countdown Timer
// Create a countdown timer.
// Requirements:
// Start from 10 seconds.
// Decrease every second.
// When it reaches 0, print "Meeting Started".

let time1 = 10;

let timer1 = setInterval(() => {
    console.log(time1);
    time1--;
    if (time1 < 0) {
        clearInterval(timer1);
        console.log("Meeting Started");
    }
}, 1000);

//Task 10 – Login Session Timeout

// Print "User Logged In".
// After 10 seconds, print "Session Expired. Please Login Again".

console.log("User Logged In");
setTimeout(() => {
    console.log("Session Expired. Please Login Again");
}, 10000);


  












