
let guessInput = document.getElementById("guessInput").value;
let message = document.getElementById("message");
let randomNumber = Math.floor(Math.random() * 10) + 1;
let correctGuess = 1;

let attempts = 0;
let maxAttempts = 3;

function checkGuess() {
   if (attempts >= maxAttempts) {
        message.textContent = "Game Over! You have used all 3 attempts. The correct number was " + randomNumber;
        return;
    }

    let guessInput = Number(document.getElementById("guessInput").value);

    attempts++;

    if (guessInput === randomNumber) {
        message.textContent = "Congratulations! You guessed the correct number " +
                              randomNumber + " in " + attempts + " attempt(s).";
    } 
    else if (guessInput < randomNumber) {
        if (attempts == maxAttempts) {
            message.textContent = "Game Over! The correct number was " + randomNumber;
        } else {
            message.textContent = " Too low! Attempts left: " + (maxAttempts - attempts);
        }
    } 
    else {
        if (attempts == maxAttempts) {
            message.textContent = "Game Over! The correct number was " + randomNumber;
        } else {
            message.textContent = "Too high! Attempts left: " + (maxAttempts - attempts);
        }
    }

}