// Current Date and Time:

let  today = new Date();

document.write("<h2>Current Date and Time:<h2>");
document.write(today + "<br><br>");

// Get Full Year
let  date = new Date();

document.write("<h2>Current Year:<h2>");
document.write(date.getFullYear() + "<br><br>");

// Get Month

document.write("<h2>Current Month:<h2>");
document.write(date.getMonth() + "<br><br>");

// Get Date
document.write("<h2>Current date:<h2>");
document.write(date.getDate() + "<br><br>");


// Get Day
document.write("<h2>Current day:<h2>");
document.write(date.getDay() + "<br><br>");

// Current Time
document.write("<h3>Current Time</h3>");

document.write("Hours: " + date.getHours() + "<br>");
document.write("Minutes: " + date.getMinutes() + "<br>");
document.write("seconds: " + date.getSeconds() + "<br>");

// Create a  Date

let BirthDate = new Date("2009-09-1");
document.write("<h3>Specific Date</h3>");
document.write(BirthDate + "<br><br>");

// Compare 

let date1 = new Date("2026-01-01");
let date2 = new Date("2026-12-31");


document.write("<h3>Compare Dates</h3>");
if(date1 < date2){
    document.write( date1 + "<br><br>" + "Date 1 is before Date 2<br><br>")
}else{
        document.write( date2  + "<br><br>"  + "Date 1 is after Date 2<br><br>")

}


// Calculate Difference Between Dates


let startDate = new Date("2026-01-01");
let endDate  = new Date("2026-01-10");



let Difference = endDate - startDate;
let days = Difference / (1000 * 60 * 60 * 24);

document.write("<h3>Date Difference</h3>");


document.write(startDate  + "<br><br>");
document.write(endDate + "<br><br>");
document.write("Difference: " + days + " days<br><br>");

// Add Days to Date
let newDate = new Date();
newDate.setDate(newDate.getDate() + 7);
document.write("<h3>Date After 7 Days</h3>");
document.write(newDate + "<br><br>");

//  Subtract Days 
let oldDate = new Date();
oldDate.setDate(oldDate.getDate() - 7);
document.write("<h3>Date before 7 Days</h3>");
document.write(oldDate + "<br><br>");

// Electricity Bill

let units = Number(prompt("ENTER ELECTRICITY UNITS"));

let bill ;
if(units <= 1000){
    bill = units * 10;
}else if(units <= 2000){
    bill = units * 15;
}else{
    bill = units * 20;
}
document.write("<h3>Electricity Bill</h3>");
document.write("Units: " + units + "<br>");
 document.write("Bill: Rs. " + bill + "<br><br>");


// Age Calculation
let birthYear = Number(prompt("Enter your birth year"));
let CurrentYear = new Date().getFullYear();
let age = CurrentYear - birthYear;

document.write("<h3>Age Calculation</h3>");
document.write("your age: " + age + " year<br><br>")

// Date Message
let currentDate = new Date();
let hour = currentDate.getHours();

document.write("<h3>Date Message</h3>");
if(hour < 12){
     document.write("Good Morning!<br>");
}else if(hour < 18){
        document.write("Good Afternoon!<br>");
}else{
     document.write("Good Evening!<br>");
}