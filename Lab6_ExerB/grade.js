/*
ERRORS FOUND IN THE GIVEN CODE

1. (grade.html, Line 9): onsubmit did not return the function result and could
   allow the form to reload the page. Use onsubmit="return checkMark();".
2. (grade.html, Line 19): The HTML linked to grades.js, but the required file
   is grade.js. Correct the script src.
3. (grade.js, Line 5): Assignment (=) was used instead of comparison (===).
4. (grade.js, Line 9): isNan was incorrectly capitalized. Use isNaN().
5. (grade.js, Line 14): The range condition used &&; use || so either invalid
   boundary is rejected.
6. (grade.js, Line 28): getElementByID has incorrect capitalization. Use
   getElementById().
7. (grade.js, Line 30): CSS property is color, not colour.
8. (grade.js, Line 38): The loop started at 1 and skipped grade A. Start at 0.
9. (grade.js, Line 42): innerHtml has incorrect capitalization. Use innerHTML.
10. (grade.js, Line 42): showTable must match the HTML onclick function name.
11. (grade.html, Line 9): The form needs to prevent its default submission
    after validation so the result stays visible. Returning false after a
    successful display handles this.
*/

// Check the student's name and mark, then display the grade.
function checkMark() {
    let name = document.forms["gradeForm"]["name"].value.trim();
    let markInput = document.forms["gradeForm"]["mark"].value.trim();

    // Validate an empty name.
    if (name === "") {
        alert("Name must be filled out.");
        return false;
    }

    // Validate an empty mark.
    if (markInput === "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    // Validate that the mark is numeric.
    if (isNaN(markInput)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    let mark = Number(markInput);

    // Validate that the mark is between 0 and 100.
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    // Determine the grade based on the mark.
    let grade;

    if (mark >= 80) {
        grade = "A";
    } else if (mark >= 65) {
        grade = "B";
    } else if (mark >= 50) {
        grade = "C";
    } else {
        grade = "F";
    }

    // Display the student's name and grade.
    document.getElementById("result").innerHTML =
        name + " got grade " + grade;

    // Set the result colour based on the grade.
    if (grade === "A" || grade === "B") {
        document.getElementById("result").style.color = "green";
    } else if (grade === "C") {
        document.getElementById("result").style.color = "orange";
    } else {
        document.getElementById("result").style.color = "red";
    }

    // Display the date and time when the grade was checked.
    let malaysiaTime = new Date().toLocaleString("en-US", {
    timeZone: "Asia/Kuala_Lumpur",
    weekday: "short",
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
    });

    document.getElementById("checkedTime").innerHTML =
    "Checked on: " + malaysiaTime + " GMT+0800 (Malaysia Time)";

    // Prevent the form from refreshing the page.
    return false;
}

// Generate a random whole-number mark from 0 to 100.
function randomMark() {
    let randomNumber = Math.floor(Math.random() * 101);
    document.getElementById("mark").value = randomNumber;
}

// Display all grade ranges in a table using a for loop.
function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    let tableHTML = "<table>";
    tableHTML += "<tr><th>Grade</th><th>Mark Range</th></tr>";

    for (let i = 0; i < grades.length; i++) {
        tableHTML += "<tr><td>" + grades[i] +
            "</td><td>" + ranges[i] + "</td></tr>";
    }

    tableHTML += "</table>";

    document.getElementById("tableContainer").innerHTML = tableHTML;
}
