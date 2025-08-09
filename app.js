// 1
userName = prompt("What's your name?", "Sheela")
alert(`Hello ${userName}!`)

// 2
userNum = prompt("Enter a number greater than 10.", "96")
if (userNum > 10) {
    alert("Number is big.")
}

// 3
var total = 50
total += 25
alert(`Result: ${total}`)

// 4
userColor = prompt("Enter your favourite color.", "Red")
alert(`Wow! ${userColor} is my favourite too!`)

// 5
userAge = prompt("Enter your age.", "18")
if (userAge >= 18) {
    alert("You are eligible to vote.")
}

// 6
userNum1 = Number(prompt("Enter a number.", "3"))
userNum2 = Number(prompt("Enter another number.", "80"))
alert(`${userNum1} + ${userNum2} = ${userNum1 + userNum2}`)

// 7
userDecision = prompt("Enter either 'yes' or 'no", "yes")
if (userDecision === "yes") {
    alert("Great!")
}

// 8
userPass = prompt("Enter password.")
if (userPass == 12345) {
    alert("Access granted.")
}

// 9
userFirstNum = prompt("Enter 1st number.")
userSecondNum = prompt("Enter 2nd number.")
if (userFirstNum == userSecondNum && userFirstNum != "" && userSecondNum != "") {
    alert("Both are equal.")
}

// 10
var myName = "Uzair"
alert(myName)

// 11
temp = prompt("Enter Temperature.")
if (temp > 30) {
    alert("it's hot today.")
}

// 12
hello = "Hello"
world = "World"
alert(`${hello} ${world}`)

// 13
userPreferredDivisibleNumber = prompt("Enter a number to check if it's even or not.")
if (userPreferredDivisibleNumber % 2 == 0) {
    alert("Even Number")
}

// 14
userCity = prompt("Enter your city's name", "karachi")
if (userCity === 'karachi') {
    alert("Welcome to the city of lights!")
}

// 15
userMarks = prompt("Enter your marks😈")

if (userMarks >= 50) {
    alert("Pass")
} else {
    alert("Fail")
}