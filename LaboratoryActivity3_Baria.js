let baseNumber = 4; // 4 is the last digit of my student ID
 
// Problem 1: Grade Calculator

let score = baseNumber*10+5;
calculateGrade(score);
function calculateGrade(score) {
    if (score > 90)
        console.log('A');
    else if (score > 80)
        console.log('B');
    else if (score > 70)
        console.log('C');
    else if (score > 60)
        console.log('D');
    else
        console.log('F');
} 

console.log("")

// Problem 2: Star Pattern
let rows = baseNumber + 2; 
showStarPattern(rows);
function showStarPattern(rows) {
    for (let i = 1; i <= rows; i++) {
        let pattern = '';
        for (let j = 1; j <= i; j++) {
            pattern += '* ';
        }
        console.log(pattern);
    }
}

console.log("")

// Problem 3: Prime Number Checker
function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

let checkNumber = baseNumber + 10;

if (isPrime(checkNumber)) {
    console.log("Prime");
} else {
    console.log("Not Prime");
}

console.log("")

// Problem 4: Multiplication Table
function multiplicationTable(n){
    let multiplier = 1;
    while (multiplier<=10){
        console.log(n + ' x ' + multiplier + ' = ' + (n*multiplier));
        multiplier++;
    }
}
multiplicationTable(baseNumber);
    

