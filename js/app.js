function checkGuess(){
    let guessInput = document.getElementById("guessInput").value;
    let message = document.getElementById("message");
    let randomNumber = Math.floor(Math.random() * 10) + 1;

    console.log(guessInput);
    console.log(randomNumber);
    
    
}