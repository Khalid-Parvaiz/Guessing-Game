var playerName = document.getElementById("player-name")
var playerInput = document.getElementById("player-input")
var para = document.getElementById("para")
var startBTN = document.getElementById("start-btn")
var CaR = document.getElementById("CaR")
var guessingNumber = 0
function start() {
    if (playerName.value === "") {
        para.innerText = "Enter Player Name"
    } else {
        playerName.style.display = "none"
        playerInput.style.display = "inline-block"
        para.innerText = ""
        startBTN.style.display = "none"
        CaR.style.display = "inline-block"
    }
    guessingNumber = Math.floor(Math.random() * 10)
    
}

function check() {
    if (playerInput.value == "") {
        para.innerText = playerName.value + " Please Enter Some Number"
    } else {
        while (playerInput.value >= 1 && playerInput.value <= 10) {
            if (playerInput.value > guessingNumber) {
                para.innerText = playerName.value + " Your Number is Greaterthan My Number"
                playerInput.value = ""
                return
            } else if (playerInput.value < guessingNumber) {
                para.innerText = playerName.value + " Your Number is Smallerthan My Number"
                playerInput.value = ""
                return
            } else if (playerInput.value == guessingNumber){
                para.innerText = "Great! " + playerName.value + " Your Number is Correct"
                playerInput.value = ""
                return
            }
        }
    }
}

function restart() {
    playerName.style.display = "inline-block"
    playerName.value = ""
    playerInput.style.display = "none"
    para.innerText = ""
    startBTN.style.display = "inline-block"
    CaR.style.display = "none"
}
