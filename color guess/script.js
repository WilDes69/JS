let timer = document.getElementsByClassName("timer")[0];
let quizContainer = document.getElementById("container");
let nextButton = document.getElementById("next-button");
let numOfQuestions = document.getElementsByClassName("number-of-questions")[0];
let displaContainer = document.getElementById("display-container");
let scoreContainer = document.querySelector(".score-container");
let restart = document.getElementById("restart");
let userScore = document.getElementById("user-score");
let startScreen = document.querySelector(".start-screen");
let startButton = document.getElementById("start-button");
let questionCount;
let scoreCount = 0;
let count = 60
let countdown;
let letters = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"]
let quizArray = [];
const generateRandomValue = (array) => {
   return array[Math.floor(Math.random()*array.length)];
    
}
const colorGenerator = () =>{
    newColor= "#";
    for(let i = 0; i<6; i++){
        newColor += generateRandomValue(letters);
       
    } 
    return newColor

};
const populateOptions = (optionsArray) => {
    let expectedLength = 4;
    while (optionsArray.length<expectedLength){
        let color = colorGenerator();
        if(!optionsArray.includes(color)){
            optionsArray.push(color);

    }
    }
    return optionsArray;
};

const populateQuiz = () => {
    
    const colorsAndClues = [
        {color: "#ff9633ff", clue: "this color is associated with fire"},
        {color: "#0099ffff", clue: "this ccolor represents the ocean and the sky"},
        {color: "#00882dff", clue: "the color of an object that is placed in the microwave to summon someone"},
        {color: "#f80000ff", clue: "teng teng coblos no 3"}
    ];
    for (let i = 0; i<10; i++){
        let currentColorAndClue = colorsAndClues[i% colorsAndClues.length];
        let allColors = [];
        allColors.push(currentColorAndClue.color);
        allColors = populateOptions(allColors)
        quizArray.push({
            id: i, correct: currentColorAndClue.color, 
            options: allColors, 
            clue: currentColorAndClue.clue


        });
    }
};

nextButton.addEventListener("click", displayNext =  () =>{
    questionCount += 1;
    if(questionCount == quizArray.length){
        displaContainer.classList.add("hide");
        scoreContainer.classList.remove("hide");
        userScore.innerHTML = "your score is"+ scoreCount+ "out of "+questionCount;

    }
    else{
        numOfQuestions.innerHTML = questionCount+1+" of "+quizArray.length+ "Question";
        quizDisplay(questionCount);
        count = 10;
        clearInterval(countdown);
        timerDisplay();

    }
    nextButton.classList.add("hide");

});
const timerDisplay = () => {
  countdown = setInterval(() => {
    timer.innerHTML = `<span>Time Left: </span> ${count}s`;
    count--;
    if (count == 0) {
      clearInterval(countdown);
      displayNext();
    }
  }, 1000);
};
const quizDisplay = (questionCount) => {
  let quizCards = document.querySelectorAll(".container-mid");
  // hide other cards
  quizCards.forEach((card) => {
    card.classList.add("hide");
  });
 
  // display current question card
  let currentQuestion = quizCards[questionCount];
  currentQuestion.classList.remove("hide");
 
  // Display question and clue
  let questionDiv = currentQuestion.querySelector(".question");
  let clueDiv = currentQuestion.querySelector(".clue");
  let currentQuestionData = quizArray[questionCount];
  questionDiv.innerHTML = `<div class="question-color">${currentQuestionData.correct}</div>`;
  clueDiv.innerHTML = `<div class="clue">${currentQuestionData.clue}</div>`;
 
};
 
// Quiz Creation
function quizCreator() {
  // randomly sort questions
  quizArray.sort(() => Math.random() - 0.5);
 
  // Generate quiz
  for (let i of quizArray) {
    // Randomly sort options
    i.options.sort(() => Math.random() - 0.5);
 
    // Quiz card creation
    let div = document.createElement("div");
    div.classList.add("container-mid", "hide");
 
    div.innerHTML += `
      <div class="question-color">${i.correct}</div>
      <div class="clue">${i.clue}</div>
      <div class="button-container">
        <button class="option-div" onclick="checker(this)" style="background-color: ${i.options[0]}" data-option="${i.options[0]}"></button>
        <button class="option-div" onclick="checker(this)" style="background-color: ${i.options[1]}" data-option="${i.options[1]}"></button>
        <button class="option-div" onclick="checker(this)" style="background-color: ${i.options[2]}" data-option="${i.options[2]}"></button>
        <button class="option-div" onclick="checker(this)" style="background-color: ${i.options[3]}" data-option="${i.options[3]}"></button>
      </div>
    `;
    quizContainer.appendChild(div);
  }
}
 
function checker(userOption) {
  let userSolution = userOption.getAttribute("data-option");
  let question =
    document.getElementsByClassName("container-mid")[questionCount];
  let options = question.querySelectorAll(".option-div");
  //If users clicked answer === correct
  if (userSolution === quizArray[questionCount].correct) {
    userOption.classList.add("correct");
    scoreCount++;
  } else {
    userOption.classList.add("incorrect");
    options.forEach((element) => {
      if (
        element.getAttribute("data-option") == quizArray[questionCount].correct
      ) {
        element.classList.add("correct");
      }
    });
  }
  //clear interval
  clearInterval(countdown);
  //disable all options
  options.forEach((element) => {
    element.disabled = true;
  });
  nextButton.classList.remove("hide");
 
// Start the timer for the next question
  countdown = setInterval(() => {
    timer.innerHTML = `<span>Time Left: </span> ${count}s`;
    count--;
    if (count == 0) {
      clearInterval(countdown);
      displayNext();
    }
  }, 1000);
}
 
function initial() {
  nextButton.classList.add("hide");
  quizContainer.innerHTML = "";
  questionCount = 0;
  scoreCount = 0;
  clearInterval(countdown);
  count = 60;
  // Reset question count display here
  numOfQuestions.innerHTML = questionCount + 1 + " of " + quizArray.length + " Question";
  timerDisplay();
  quizCreator();
  quizDisplay(questionCount);
}
 
//Restart game
restart.addEventListener("click", () => {
  displaContainer.classList.remove("hide");
  restart.classList.remove("hide");
  scoreContainer.classList.add("hide");
  quizArray = [];
  populateQuiz();
  initial();
 
});
 
//When user clicks on start button
startButton.addEventListener("click", () => {
  startScreen.classList.add("hide");
  displaContainer.classList.remove("hide");
  quizArray = [];
  populateQuiz();
  initial();
});
 
// Initialize the quiz when the page loads
window.onload = function () {
  populateQuiz();
  initial();
};
