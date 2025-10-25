/**
const numberTag = document.querySelector(".number")
const messageTag = document.querySelector(".message")
const againBtnTag = document.querySelector(".btn.again")
const scoreTag = document.querySelector(".score")
const highScoreTag = document.querySelector(".highscore")
const inputNumberTag = document.querySelector('.guess')
const checkBtnTag = document.querySelector(".btn.check")
const body = document.body
s
let secretNumber = Math.trunc(Math.random() * 20) + 1
let currentScore = Number(scoreTag.textContent)
let highScore = Number(highScoreTag.textContent)
let questionMark = numberTag.textContent

checkBtnTag.addEventListener("click", guessHandler)
function guessHandler() {

    const inputNumberGuess = Number(inputNumberTag.value)

    console.log("input guess", inputNumberGuess)
    console.log("currentScore", currentScore)
    if (!inputNumberGuess || inputNumberGuess < 1 || inputNumberGuess > 20) {
        messageTag.textContent = "Please enter input (1-20)"
        return
    }

    if (inputNumberGuess === secretNumber) {
        messageTag.textContent = "🎉 Congratulations! Your number matched"
        numberTag.textContent = secretNumber
        body.classList.remove('reset')
        body.classList.add('win')
        checkBtnTag.disabled = true

        if (currentScore > highScore) {
            highScore = currentScore
            highScoreTag.textContent = highScore
        }

        return
    }
    else if (inputNumberGuess > secretNumber) {
        messageTag.textContent = "Guess Number greater than Secret Number"

        if (currentScore > 1) {
            currentScore -= 1
            scoreTag.textContent = currentScore
        }
        else {
            scoreTag.textContent = 0
            messageTag.textContent = "💥 You lost the game!"

        }
    }
    else if (inputNumberGuess < secretNumber) {
        messageTag.textContent = "Guess Number less than Secret Number"
        if (currentScore > 1) {
            currentScore -= 1
            scoreTag.textContent = currentScore
        }
        else {
            scoreTag.textContent = 0
            messageTag.textContent = "💥 You lost the game!"

        }
    }
}
againBtnTag.addEventListener("click", resetHandler)
function resetHandler() {

    // generate new secretNumber
    secretNumber = Math.trunc(Math.random() * 20) + 1
    currentScore = 20
    scoreTag.textContent = currentScore
    inputNumberTag.value = ""

    messageTag.textContent = "Start guessing..."
    body.classList.remove("win")
    numberTag.textContent = "?"
    body.classList.add('reset')
    checkBtnTag.disabled = false

}
     */
/** 
let checkBtn = document.querySelector('.btn.check')
let resetBtn = document.querySelector('.btn.again')
let secretNumber = Math.trunc(Math.random() * 20) + 1
let inputNumberTag = document.querySelector('.guess')
let scoreTag = document.querySelector('.score')
let highScoreTag = document.querySelector('.highscore')
let message = document.querySelector('.message')
let secretNumberTag = document.querySelector('.number')

function checkHandler() {

    let inputNumber = document.querySelector('.guess').value

    if (!inputNumber || inputNumber < 1) {
        message.textContent = 'Please Enter Value between 1-20'
        return
    }

    if (inputNumber == secretNumber) {
        message.textContent = '🎉 Congratulations! Your number matched'
        document.body.classList.add('win')
        secretNumberTag.textContent = secretNumber
        highScoreTag.textContent = Number(highScoreTag.textContent) + Number(scoreTag.textContent)
        checkBtn.disabled = true
        inputNumberTag.disabled = true

    }


    else if (inputNumber > secretNumber) {
        message.textContent = ' Input number is greater than secretNumber'
        scoreTag.textContent -= 1

        if (scoreTag.textContent < 1) {
            message.textContent = 'You lost the game. Please Try again'
            checkBtn.disabled = true
            inputNumberTag.disabled = true
            document.body.classList.add('lost')

        }
    }

    else {
        message.textContent = ' input number is smaller than secretNumber'
        scoreTag.textContent -= 1
        console.log(scoreTag.textContent)
        if (scoreTag.textContent < 1) {
            message.textContent = 'You lost the game. Please Try again'
            checkBtn.disabled = true
            inputNumberTag.disabled = true
            document.body.classList.add('lost')
        }
    }
}


function resetHandler() {

    message.textContent = 'Start guessing...'
    secretNumberTag.textContent = '?'
    document.body.classList.remove('win')
    document.body.classList.remove('lost')
    inputNumberTag.disabled = false
    scoreTag.textContent = 20
    inputNumberTag.value = ""
    checkBtn.disabled = false
}

checkBtn.addEventListener('click', checkHandler)
resetBtn.addEventListener('click', resetHandler)
*/


let resetBtn = document.querySelector('.btn.again')
let checkBtn = document.querySelector('.btn.check')
let guessNumberTag = document.querySelector('.number')
let guessNumber = Math.trunc(Math.random() * 20) + 1
let message = document.querySelector('.message')
let body = document.body
let scoreTag = document.querySelector('.score')
let highScoreTag = document.querySelector('.highscore')
let inputTag = document.querySelector('.guess')
let score = Number(scoreTag.textContent)
let highScore = Number(highScoreTag.textContent)


const displayMessage = (msg) => {
     message.textContent = msg
}

function checkHandler() {
    let inputValue = Number(document.querySelector('.guess').value)

    if (!inputValue) {
        displayMessage("⚠️ Please enter value (Between 1 and 20)")
        return
    }


    if (inputValue === guessNumber) {

        //1. Change the question mark to guess number
        guessNumberTag.textContent = guessNumber

        //2. change the message to win
        displayMessage( "🎉 Congratulations! Your number matched")

        //3. Change the background color to green
        body.classList.add('win')

        //4. high score should be the score
        if (score > highScore) {
            highScore = score
            highScoreTag.textContent = highScore
        }

        // 5. Disable the check button and the input tag
        checkBtn.disabled = true;
        inputTag.disabled = true;
    }
    else {

        //1. score is decreasing
        score -= 1
        scoreTag.textContent = score

        if (inputValue < guessNumber) {
            displayMessage( "Input value is less than guess number")
        }
        if (inputValue > guessNumber) {
            displayMessage("Input value is greater than guess number") 
        }

        if (score < 1) {
            displayMessage("You lost the game Please try again") 
            body.classList.add('lost')
            checkBtn.disabled = true;
            inputTag.disabled = true;
        }
    }
}


function resetHandler() {

    // Reset Everything
    // new guess number
    guessNumber = Math.trunc(Math.random() * 20) + 1

    //1. Change back to question mark
    guessNumberTag.textContent = "?"

    //2. change the message to start
    displayMessage("Start guessing...") 

    //3. Change the background color to red
    body.classList.remove('win')

    //4. score tag should be 20
    score = 20
    scoreTag.textContent = score

    // 5. Disable the check button and the input tag
    checkBtn.disabled = false;
    inputTag.disabled = false;
    inputTag.value = ""
    inputTag.focus()
    body.classList.remove('lost')

}

checkBtn.addEventListener('click', checkHandler)
resetBtn.addEventListener('click', resetHandler)