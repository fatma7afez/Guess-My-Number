'use strict';

let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0

const setStyleOfGame = function (color, size) {
    document.querySelector('body').style.backgroundColor = color;
    document.querySelector('.number').style.width = size;
}

const displayMessage = function (message) {
    document.querySelector('.message').textContent = message;
}


document.querySelector('.check').addEventListener('click', function () {
    const guess = Number(document.querySelector('.guess').value);
    // When No Number Entered
    if (!guess) {
        displayMessage('⛔️ No number!')
        setStyleOfGame('#222', '15rem');
        return
    }
    // When player wins
    else if (guess === secretNumber) {
        displayMessage('🎉 Correct Number!');
        setStyleOfGame('#60b347', '30rem');
        if (score > highscore) {
            highscore = score;
            document.querySelector('.highscore').textContent = highscore;
        }
    }
    // When guess is wrong from secret number
    else if (guess !== secretNumber) {

        setStyleOfGame('#222', '15rem');
        if (score > 1) {
            displayMessage(guess > secretNumber ? '📈 Too high!' : '📉 Too low!')
            score--
            document.querySelector('.score').textContent = score
        } else {
            displayMessage('💥 You lost the game!');
            document.querySelector('.score').textContent = 0
        }
    }
})

// Reset game 
document.querySelector('.again').addEventListener('click', function () {

    score = 20;
    secretNumber = Math.trunc(Math.random() * 20) + 1;

    document.querySelector('.score').textContent = score;
    document.querySelector('.guess').value = '';
    document.querySelector('.number').textContent = '?';

    displayMessage('Start guessing...');
    setStyleOfGame('#222', '15rem');
})


