// Store game status, scores and results
let gameStarted = false;
let wins = 0;
let losses = 0;
let draws = 0;
let round = 0;
let results = [];

// Function to Start Game
function startGame() {
    let name = document.getElementById("playerName").value.trim();
    // Check whether the name is empty
    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    // Set game status to started
    gameStarted = true;
    // Display welcome message
    document.getElementById("welcome").innerHTML =
        "Welcome, " + name + "!";

    // Display game start date and time
    document.getElementById("startTime").innerHTML =
        "Game started on: " + new Date().toLocaleString();
    document.getElementById("result").innerHTML =
        "Choose your move to play!";
    document.getElementById("result").style.color = "#243447";
    document.getElementById("summary").innerHTML = "";
}

// Function to Generate Computer Choice
function getComputerChoice() {
    let choices = ["rock", "paper", "scissors"];
    let randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

// Function to Play One Round
function playRound(playerChoice) {
    // Check whether the game has started
    if (gameStarted === false) {
        alert("Click Start Game first.");
        return;
    }

    // Get computer's random choice
    let computerChoice = getComputerChoice();
    let roundResult;

    // Determine the winner
    if (playerChoice === computerChoice) {
        roundResult = "Draw";
        draws++;
    } else if (
        (playerChoice === "rock" &&
         computerChoice === "scissors") ||
        (playerChoice === "scissors" &&
         computerChoice === "paper") ||

        (playerChoice === "paper" &&
         computerChoice === "rock")

    ) {
        roundResult = "Win";
        wins++;

    } else {
        roundResult = "Lose";
        losses++;

    }

    // Change Player Image
    document.getElementById("playerImg").src =
        playerChoice + ".png";

    // Change Computer Image
    document.getElementById("computerImg").src =
        computerChoice + ".png";


    // Display Result Message
    let resultElement = document.getElementById("result");

    resultElement.innerHTML =
        "You chose " + playerChoice +
        ". Computer chose " + computerChoice +
        ". Result: " + roundResult + "!";


    // Change Result Colour
    if (roundResult === "Win") {
        resultElement.style.color = "green";

    } else if (roundResult === "Lose") {
        resultElement.style.color = "red";

    } else {
        resultElement.style.color = "grey";
    }

    // Increase Round Number
    round++;
    // Store Result in Array
    results.push(roundResult);

    // Update Scoreboard
    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;

    // Add New Row to History Table
    document.getElementById("historyBody").innerHTML +=
        "<tr>" +
        "<td>" + round + "</td>" +
        "<td>" + playerChoice + "</td>" +
        "<td>" + computerChoice + "</td>" +
        "<td>" + roundResult + "</td>" +
        "</tr>";

    // Clear Previous Summary
    document.getElementById("summary").innerHTML = "";
}

// Function to Show Game Summary
function showSummary() {

    if (gameStarted === false) {
        alert("Click Start Game first.");
        return;
    }

    let totalRounds = results.length;
    let totalWins = 0;

    // Count Wins Using For Loop
    for (let i = 0; i < results.length; i++) {
        if (results[i] === "Win") {
            totalWins++;
        }
    }

    // Calculate Win Percentage
    let percentage = 0;
    if (totalRounds > 0) {
        percentage = Math.round(
            (totalWins / totalRounds) * 100
        );
    }

    // Display Summary
    document.getElementById("summary").innerHTML =
        "You played " + totalRounds +
        " rounds and won " + percentage + "%.";
}

// Function to Reset Game
function resetGame() {
    // Reset Game Status
    gameStarted = false;
    // Reset Scores
    wins = 0;
    losses = 0;
    draws = 0;

    // Reset Round
    round = 0;
    // Clear Results Array
    results = [];

    // Clear Player Name
    document.getElementById("playerName").value = "";
    document.getElementById("welcome").innerHTML = "";

    // Reset Scoreboard
    document.getElementById("wins").innerHTML = "0";
    document.getElementById("losses").innerHTML = "0";
    document.getElementById("draws").innerHTML = "0";

    // Clear History Table
    document.getElementById("historyBody").innerHTML = "";

    // Reset Result Message
    document.getElementById("result").innerHTML =
        "The result will appear here.";
    document.getElementById("result").style.color = "#243447";

    // Clear Summary
    document.getElementById("summary").innerHTML = "";

    // Reset Start Time
    document.getElementById("startTime").innerHTML =
        "Game has not started.";

    // Reset Images
    document.getElementById("playerImg").src = "rock.png";
    document.getElementById("computerImg").src = "rock.png";
}