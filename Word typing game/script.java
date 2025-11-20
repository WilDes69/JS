const paragraphs = {
    easy: [
        "Horror is a type of movie which is purposed to make people have an eerie sensation and sense of uncomfort",
        "tung tung sahur tatata sahur",

    ],
    medium: ["Jumpscare is a movie techniques, mostly found in horror movies, it is often accompanied with a loud disturbing sound and a creepy face, that tends to scare the audience",
        "In many kitchens, there is a small electronic appliance that uses electromagnetic waves to heat food quickly and efficiently. It works by causing water molecules inside the meal to vibrate, generating heat from within rather than from the outside surface. This makes it convenient for reheating leftovers, preparing ready-made meals, or even defrosting frozen ingredients. and u can also put aan iphone and then u summon mr hhit-"],
    hard: ["Wi wok the tok not onleh tok the tok",
        "SIX SEVEEEENNNNNN 67",
        "MERDEKAAAA!!!!"
    ]

}
const typingText = document.querySelector(".typing-text p");
const inpField = document.querySelector(".wrapper .input-field");
const startBtn = document.querySelector(".start");
const tryAgainBtn = document.querySelector(".play-again");
const timeTag = document.querySelector(".time span b");
const mistakeTag = document.querySelector(".mistake span");
const wpmTag = document.querySelector(".wpm span");
const cpmTag = document.querySelector(".cpm span");
const difficultySelect = document.getElementById("difficulty");
const scoreboard = document.querySelector(".scoreboard")

let timer, maxTimer = 60, timeLeft = maxTimer, charIndex = mistakes = isTyping = 0;
let currentDifficulty = "easy"
function loadParagraph() {
    const ranIndex = Math.floor(Math.random() * paragraphs[currentDifficulty].length);
    typingText.innerHTML = "";
    paragraphs[currentDifficulty][ranIndex].split("").forEach((char) => {
        let span = `<span>${char}</span>`
        typingText.innerHTML += span;

    })
    const characters = typingText.querySelectorAll("span");
    characters[charIndex].classList.add("active");
    document.addEventListener("keydown", () => {
        inpField.focus()

    })
    typingText.addEventListener("click", () => {
        inpField.focus()

    })
}

function resetGame() {
    loadParagraph();
    clearInterval(timer);
    timeLeft = maxTimer
    charIndex = mistakes = isTyping = 0;
    inpField.value = ""
    timeTag.innerText = timeLeft;
    wpmTag.innerText = 0;
    mistakeTag.innerText = 0;
    cpmTag.innerText = 0
    scoreboard.style.display = "none";
}

startBtn.addEventListener("click", () => {
    resetGame();
    inpField.focus();

})
difficultySelect.addEventListener("change", function () {
    currentDifficulty = this.value
    resetGame();

})
function showScoreboard() {
    scoreboard.style.display = "block";
    const accuracy = ((charIndex - mistakes) / charIndex) * 100;
    const scoreHTML = `
    <p>Words Per Minute (WPM): <span>${wpmTag.innerText}</span></p>
    <p>Characters Per Minute (CPM): <span>${cpmTag.innerText}</span></p>
    <p>Mistakes: <span>${mistakeTag.innerText}</span></p>
    <p>Accuracy: <span>${accuracy.toFixed(2)}%</span></p>`
    scoreboard.innerHTML = scoreHTML;
}

function showScoreboardAndLabel() {
    showScoreboard();
    const label = document.createElement("div")
    label.classList.add("label");
    label.innerHTML = `<p>Paragraph completed! Well done!</p>`;
    document.body.appendChild(label);
    setTimeout(() => {
        resetGame();
        document.body.removeChild(label);

    }, 3000)

}
function initTyping() {
    let characters = typingText.querySelectorAll("span");
    let typedChar = inpField.value.charAt(charIndex);
    if (charIndex < characters.length && timeLeft > 0) {
        if (!isTyping) {
            timer = setInterval(initTimer, 1000)

            isTyping = true

        }

        if (typedChar == null) {
            if (charIndex > 0) {
                charIndex--;
                if (characters[charIndex].classList.contains("incorrect")) {
                    mistakes--;
                }
                characters[charIndex].classList.remove("correct", "incorrect")

            }
        }
        else {
            if (characters[charIndex].innerText == typedChar) {
                characters[charIndex].classList.add("correct");

            }
            else {
                mistakes++;
                characters[charIndex].classList.add("incorrect");

            }
            charIndex++;

        }
        characters.forEach(span => span.classList.remove("active"))
        characters[charIndex].classList.add("active");
        let wpm = Math.round(((charIndex - mistakes) / 5) / (maxTimer - timeLeft) * 60)
        wpm = wpm < 0 || !wpm|| wpm === Infinity ? 0 : wpm;
        wpmTag.innerText = wpm;
        mistakeTag.innerText = mistakes;
        cpmTag.innerText = charIndex - mistakes;
        if (charIndex === characters.length || timeLeft == 0) {
            clearInterval(timer)
            inpField.value = "";
            showScoreboardAndLabel();
        }}
        else {
            clearInterval(timer);
            inpField.value = "";
            showScoreboard();

        }
    }
    function initTimer() {
        if (timeLeft > 0) {
            timeLeft--;
            timeTag.innerText = timeLeft;
            let wpm = Math.round(((charIndex - mistakes) / 5) / (maxTimer - timeLeft) * 60)
            wpmTag.innerText = wpm;
        }
        else {
            clearInterval(timer);
            showScoreboardAndLabel();
        }

    }

    loadParagraph();
    inpField.addEventListener("input", initTyping);
    tryAgainBtn.addEventListener("click", resetGame)