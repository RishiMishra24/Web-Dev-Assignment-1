
let Name = "Rishi";

let mark1 = 85;
let mark2 = 90;
let mark3 = 80;

let total = mark1 + mark2 + mark3;
let percentage = total / 3;

console.log("Student Name: " + Name);
console.log("Total Marks: " + total);
console.log("Percentage: " + percentage + "%");

// Calculate Grade
if (percentage >= 75) {
    console.log("Grade: A");
}
else if (percentage >= 60) {
    console.log("Grade: B");
}
else if (percentage >= 40) {
    console.log("Grade: C");
}
else {
    console.log("Grade: Fail");
}

// Scholarship Eligibility
if (percentage > 80 && mark1 > 60 && mark2 > 60 && mark3 > 60) {
    console.log("Eligible for scholarship");
}
else {
    console.log("Not eligible for scholarship");
}

// Print even numbers from 1 to 20 and their sum
let sum = 0;

console.log("Even Numbers:");

for (let i = 1; i <= 20; i++) {

    if (i % 2 == 0) {
        console.log(i);
        sum = sum + i;
    }

}

console.log("Sum of even numbers: " + sum);
