// Real-Time JavaScript Tasks (API + Async + Array Methods)
// 1. E-Commerce Product Filter
// Using the same API:
// https://fakestoreapi.com/products/
// Task:
// Fetch all products
// Filter products whose:
// price > 100
// category = "electronics"
// Print:
// title
// price
// Expected Concept:
// fetch()
// filter()
// forEach()

            // fetch("https://fakestoreapi.com/products/")
            // .then((response) => response.json())
            // .then((products) => {

            //     const filteredProducts = products.filter(product => {
            //     return product.price > 100 &&
            //             product.category === "electronics";
            //     });

            //     filteredProducts.forEach(product => {
            //     console.log("Title:", product.title);
            //     console.log("Price:", product.price);
            //     console.log("----------------------");
            //     });

            // })
            // .catch((error) => {
            //     console.log("Error fetching data:", error);
            // });



// 2. Online Shopping Cart Total
// Task:
// Create an array:
// let cart = [
//   {product:"Shoes", price:2000, qty:2},
//   {product:"Watch", price:1500, qty:1},
//   {product:"Bag", price:1000, qty:3}
// ]
// Calculate:
// Total bill amount
// Expected Output:
// 8500
// Use: 
// reduce()

let cart = [
  {product:"Shoes", price:2000, qty:2},
  {product:"Watch", price:1500, qty:1},
  {product:"Bag", price:1000, qty:3}
]

let newCart = cart.reduce((acc, c,i,t)=>{
    return acc + (c.price * c.qty);
},0 );
console.log(newCart);



// 3. Employee Salary Dashboard
// Task:
// Filter employees whose salary is greater than 40000.
// let employees = [
//   {name:"John", salary:25000},
//   {name:"Sam", salary:50000},
//   {name:"Ravi", salary:45000},
//   {name:"Kumar", salary:30000}
// ]
// Output:
// Sam
// Ravi
// Use:
// filter()
// map()

let employees = [
  { name: "John", salary: 25000 },
  { name: "Sam", salary: 50000 },
  { name: "Ravi", salary: 45000 },
  { name: "Kumar", salary: 30000 }
];

let highSalaryEmployees = employees.filter((c, i, t) => {
    return c.salary > 40000;
  })
  .map((c, i, t) => {
    return c.name;
  });

highSalaryEmployees.forEach((c, i, t) => {
  console.log(c);
});


// 4. Food Delivery App
// Task:
// Find first restaurant rating greater than 4.5
// let hotels = [
//   {hotel:"A2B", rating:4.1},
//   {hotel:"KFC", rating:4.7},
//   {hotel:"Dominos", rating:4.3}
// ]
// Use:
// find()

let hotels = [
  {hotel:"A2B", rating:4.1},
  {hotel:"KFC", rating:4.7},
  {hotel:"Dominos", rating:4.3}
]

let newHotels = hotels.find((c,i,t)=>{
    return c.rating > 4.5
})

console.log(newHotels.hotel);


// 5. Student Pass/Fail System
// Task:
// Check all students passed or not.
// let marks = [45,67,89,90,34]
// Condition:
// pass mark = 35
// Use:
// every()

let marks = [45,67,89,90,34]

let newMarks = marks.every((c,i,t)=>{
    return c >= 35 
})

console.log(newMarks)


// 6. OTP Verification System
// Task:
// Check whether entered OTP exists.
// let otpList = [1234,4567,7890,9876]
// Use:
// includes()

        // let otpList = [1234,4567,7890,9876]

        // let enterOTP = Number(prompt("Enter OTP: "))

        // let result = otpList.includes(enterOTP)

        // if (result){
        //     console.log("OTP Verified");
            
        // }else{
        //     console.log("Invalid OTP");
            
        // }

// 7. Movie Booking Timer
// Task:
// Create countdown from 10 to 0 using:
// setInterval()
// clearInterval()
// Expected Output:
// 10
// 9
// 8
// ...
// 0
// Booking Closed

      // let time = 10;

      // const timer = setInterval(() => {
      //     console.log(time);

      //     if (time === 0) {
      //         clearInterval(timer);
      //         console.log("Booking Closed");
      //     }

      //     time--;
      // }, 1000);


// 8. Instagram Like Counter
// Task:
// Every second increase likes count.
// Likes : 1
// Likes : 2
// Likes : 3
// Stop after 10 likes.
// Use:
// setInterval()
// clearInterval()

      // let like = 0

      // const likes = setInterval(()=>{ 
      //     like++
      //     console.log("Likes : ",like);
          

      //     if (like === 10){
      //       clearInterval( likes);
      //     }
          
      // },1000)

// 9. Login Authentication
// Task:
// Check:
// username
// password
// let username = "admin"
// let password = "12345"
// Condition:
// both correct → Login Success
// otherwise → Invalid Credentials
// Use:
// if else
// logical operator

let username = "admin"
let password = "12345"

if (username === "admin" && password === "12345"){
    console.log("Login Success");
}else{
    console.log("Invalid Credentials");
}



// 10. Weather App Simulation
// Task:
// Create Promise manually.
// Condition:
// If internet = true → resolve("Weather Data")
// else reject("No Internet")
// Use:
// Promise
// resolve
// reject
// then
// catch
// Mini Project Level Tasks

      // let internet = true;

      // const weatherApp = new Promise((resolve, reject) => {
      //     if (internet) {
      //         resolve("Weather Data");
      //     } else {
      //         reject("No Internet");
      //     }
      // });

      // weatherApp
      //     .then((data) => {
      //         console.log("Success:", data);
      //     })
      //     .catch((error) => {
      //         console.log("Error:", error);
      //     });

// 11. Amazon Product Search
// Task:
// Search products containing word "shirt"
// Use:
// filter()
// includes()

let products = ["pants", "shoes", "jacket", "shirt"];

let search = "shirt";

let result = products.filter((item) => {
    return item.includes(search);
});

console.log(result);


// 12. YouTube Video Duration
// Task:
// Calculate total watch time.
// let videos = [10,20,30,40]
// Use:
// reduce()

let videos = [10,20,30,40]

let watchTime = videos.reduce((acc,c,i,t)=>{
    return acc + c
},0)

console.log(watchTime);


// 13. Swiggy Order Status
// Task:
// Use switch statement.
// Placed
// Preparing
// Out for Delivery
// Delivered
// Print suitable message.

let order = "preparing"

switch (order){
    case "placed":
        console.log("Your order is placed");
        break;
    case "preparing":
        console.log("Your order is preparings");
        break;
    case "Out for delivery":
        console.log("Your order is on the way");
    case "delivered":
        console.log("Order delivered");
        break;
    default:
        console.log("Unknown order status");
        break;    
            
    
}



// 14. WhatsApp Chat Analyzer
// Task:
// Count total messages.
// let chats = ["hi","hello","where","ok","bye"]
// Use:
// length
// loop

let chats = ["hi","hello","where","ok","bye"]

let count = 0

for (let i = 0; i < chats.length; i++){
    count++;
    
}
console.log("Total messages :", count);



// 15. Netflix Age Restriction
// Task:
// If age >= 18:
// show movie
// Else:
// access denied
// Use:
// ternary operator
// age >= 18 ? "watch movie" : "access denied"
// Advanced Real-Time Tasks

let age = 17

let checkAge = age >= 18 ? "watch movie" : "access denied"

console.log(checkAge);


// 16. Flipkart Product Sorting
// Task:
// Sort products by price low to high.
// let prices = [1200,450,9999,2500,700]
// Use:
// sort((a,b)=>a-b)

let prices = [1200,450,9999,2500,700]

let newPrice = prices.sort((a,b)=>{
  return a-b

})

console.log(newPrice);



// 17. Employee Attendance
// Task:
// Convert:
// ["present","absent","present"]
// Into object count:
// {
//  present:2,
//  absent:1
// }
// Use:
// reduce()

let attendance = ["present", "absent", "present"];

let result2 = attendance.reduce((acc, val) => {
  acc[val] = (acc[val] || 0) + 1;
  return acc;
},{});

console.log(result2); 


// 18. Banking System
// Task:
// Create:
// deposit()
// withdraw()
// checkBalance()
// Using functions.

let balance = 1000;

function deposit(amount) {
  if (amount <= 0) {
    return "Invalid amount";
  }
  balance += amount;
  return "Deposited ₹" + amount + ". New balance: ₹" + balance;
}

function withdraw(amount) {
  if (amount <= 0) {
    return "Invalid amount";
  }
  if (amount > balance) {
    return "Insufficient balance";
  }
  balance -= amount;
  return "Withdrew ₹" + amount + ". New balance: ₹" + balance;
}

function checkBalance() {
  return "Current balance: ₹" + balance;
}

console.log(checkBalance());
console.log(deposit(500));
console.log(withdraw(200));
console.log(withdraw(9999));
console.log(checkBalance());


// 19. Zomato Rating Checker
// Task:
// Check any hotel rating below 3.
// Use:
// some()

const hotels1 = [
  { name: "Spice Garden", rating: 4.2 },
  { name: "The Grand Thali", rating: 3.8 },
  { name: "Curry House", rating: 2.5 },
  { name: "Biryani Bros", rating: 4.7 },
  { name: "Tandoor Tales", rating: 1.9 },
];

const hasPoorRating = hotels1.some(hotel => hotel.rating < 3);

console.log(hasPoorRating); 

// 20. Real API Product Table
// Task:
// Fetch API and print:
// title
// price
// image
// Inside HTML cards dynamically.
// Concepts:
// fetch()
// DOM
// map()
// template literal
// Challenge Task 🔥


      // This task is inside the file task7.20.html.


// 21. Build Small E-Commerce Logic
// Features:
// Fetch products
// Filter by category
// Sort by price
// Search product
// Add to cart
// Total calculation
// Concepts Covered:
// fetch
// async
// array methods
// DOM
// events
// functions
// objects
// loops
// higher order functions


      // This task is inside the file task7.21.html.
