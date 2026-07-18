
let guessInput = document.getElementById("guessInput").value;
let message = document.getElementById("message");
let randomNumber = Math.floor(Math.random() * 10) + 1;
let correctGuess = 1;

let attempts = 0;
let maxAttempts = 5;

function checkGuess() {
    if (attempts >= maxAttempts) {
        message.textContent = "Game Over! You have used all 5 attempts. The correct number was " + randomNumber;
        return;
    }

    let guessInput = Number(document.getElementById("guessInput").value);

    attempts++;

    if (guessInput === randomNumber) {
        message.textContent = "Congratulations! You guessed the correct number " +
            randomNumber ;

        Swal.fire({
            title: "Congratulations! You guessed the correct number!"+randomNumber,
            text: "You clicked the button!",
            icon: "success"
        });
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