let randomNumber=parseInt(Math.random()*100+1)

const submit=document.querySelector('#subt')
const userInput=document.querySelector('#guessfield')
const guessSlot=document.querySelector('.guesses')
const remaining=document.querySelector('.lastResult')
const val=document.querySelector(".lowOrHigh")
const startover=document.querySelector(".resultParas")

const p=document.createElement('p')


let prevGuess=[]
let numGuess=0
let playGame=true

if(playGame){
    submit.addEventListener('click', function(e){
        e.preventDefault();
        const guess=parseInt(userInput.value);
        // console.log(guess);
        validateGuess(guess);
    })
}

function validateGuess(guess){
    //validating input as char or number
    if(isNaN(guess)){
        alert(`Please enter a valid number`)
    }
    else if(guess <1){
       alert(`Please enter a number greater than 0`)
    }
    else if(guess>100){
        alert(`Please enter a number less than 100`)
    }
    else{
        prevGuess.push(guess)
        if(numGuess>10){
            displayGuess(guess)
            displaymsg(`Game Over. Random number was ${randomNumber}`)
            endGame()
        }
        else{
            displayGuess(guess)
            checkGuess(guess)
        }
    }

}

function checkGuess(guess){
    //checking high or `low
    if(guess===randomNumber){
        displaymsg(`You gussed it right`)
        endGame()
    }
    else if(guess<randomNumber){
        displaymsg(`Number is TOO low`)
    }
    else if(guess>randomNumber){
        displaymsg(`Number is TOO high`)
    }
}

function displayGuess(guess){
    //displaying the guesses by the user
    userInput.value=``
    guessSlot.innerHTML+=`${guess}  `
    numGuess++
    remaining.innerHTML=`${11-numGuess}`
}
function displaymsg(message){
    //display msg whether it is high or low
    val.innerHTML=`<h2>${message}</h2>`
}

function endGame(){
    userInput.value=''
    userInput.setAttribute('disabled', '')
    p.classList.add('button')
    p.innerHTML=`<h2 id="newGame">Start new Game</h2>`;
    startover.appendChild(p )
    playGame=false;
    newGame()
}
function newGame(){
    const newGameButton=document.querySelector('#newGame')
    newGameButton.addEventListener('click', function(e){
        randomNumber=parseInt(Math.random()*10+1)
        prevGuess=[]
        numGuess=1
        guessSlot.innerHTML=''
        remaining.innerHTML=`${11-numGuess}`
        userInput.removeAttribute('disabled')
        startover.removeChild(p)
        playGame=true
    })
}