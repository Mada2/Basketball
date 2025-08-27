
let homeScoreElement = document.getElementById('homeScore')
let homeScoreBtn1 = document.getElementById('home-score-btn-1')
let homeScoreBtn2 = document.getElementById('home-score-btn-2')
let homeScoreBtn3 = document.getElementById('home-score-btn-3')
let homeScore = 0

let guestScoreElement = document.getElementById('guestScore')
let guestScoreBtn1 = document.getElementById('guest-score-btn-1')
let guestScoreBtn2 = document.getElementById('guest-score-btn-2')
let guestScoreBtn3 = document.getElementById('guest-score-btn-3')
let guestScore = 0

function homeIncreaseScoreOne(){
    homeScore +=1
    homeScoreElement.textContent = homeScore
    
}

function homeIncreaseScoreTwo() {
    homeScore +=2
    homeScoreElement.textContent = homeScore
}

function homeIncreaseScoreThree() {
    homeScore +=3
    homeScoreElement.textContent = homeScore
}

function increaseScoreOne() {
    guestScore += 1
    guestScoreElement.textContent = guestScore
}

function increaseScoreTwo() {
    guestScore +=2
    guestScoreElement.textContent = guestScore
}

function increaseScoreThree() {
    guestScore +=3
    guestScoreElement.textContent = guestScore
}

