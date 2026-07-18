function checkGuess() {
    let guessInput = document.getElementById("guessInput").value;
    let message = document.getElementById("message");
    let randomNumber = Math.floor(Math.random() * 10) + 1;

   
        if (guessInput == randomNumber) {
            message.textContent = "Congratulations! You guessed the correct number: " + randomNumber;
        } else {
            message.textContent = "Sorry, the correct number was: " + randomNumber + ". Try again!";
        }
      
}