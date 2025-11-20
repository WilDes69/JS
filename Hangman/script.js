const lettercontainer = document.getElementById("letter-container")
const optionscontainer = document.getElementById("options-container")
const userInputSection = document.getElementById("user-input-section")
const newGameContainer = document.getElementById("new-game-container")
const newGameButton = document.getElementById("new-game")
const canvas = document.getElementById("canvas")
const resultText = document.getElementById("result-text")
let options = {
    fruits:[
        {
            word:"Apple",
            riddle:"I'm a fruit that's often red sometimes green and great in pies",
        },
         {
            word:"Banana",
            riddle:"I'm a fruit that's often red sometimes green and great in pies",
            
        },
        {
            word:"Watermelon",
            riddle:"i'm a fruit that is often be drunk by people in beaches",
        }

    ],
     objects:[
        {
            word:"Microwave",
            riddle:"19 and fourty five",
        },
         {
            word:"Green-iPhone-13",
            riddle:"im an object which is thrown into the microwave",
        },
        {
            word:"4DX-IMAX",
            riddle:"The explosive maximized format",
        }

    ],
      person:[
        {
            word:"222's-baby",
            riddle:"I am the one who humiliated Kirito and Trunks in the Sky Squid Game",
        },
         {
            word:"Vegeta",
            riddle:"Who destroyed the black swordsman",
        },
        {
            word:"Mas-kumis",
            riddle:"who raises his hand reminding of something",
        }

    ]
}
var winCount = 0
let count = 0
let hintCount = 0
let chosenWord = "";
const displayOptions = () => {
  optionscontainer.innerHTML += `<h3>Please Select An Option</h3>`;
  let buttonCon = document.createElement("div");
  for (let value in options) {
    buttonCon.innerHTML += `<button class="options" onclick="generateWord('${value}')">${value}</button>`;
  }
  optionscontainer.appendChild(buttonCon);
};

const blocker = () => {
    let optionsButtons = document.querySelectorAll(".options")
    let letterButtons = document.querySelectorAll(".letters")
    optionsButtons.forEach((button) => {
        button.disabled = true;
    });
    letterButtons.forEach((button)=>{
        button.disabled = true;

    });
    newGameContainer.classList.remove("hide");

};
const generateWord = (optionValue) =>{

    let optionsButtons = document.querySelectorAll(".options");
    optionsButtons.forEach((button) =>{
        if(button.innerText.toLowerCase() === optionValue){
            button.classList.add("active");
        }
        button.disabled = true;

    });
    lettercontainer.classList.remove("hide")
    userInputSection.innerHTML = "";
    let optionArray = options[optionValue];
    let randomIndex = Math.floor(Math.random()*optionArray.length);
    chosenWord = optionArray[randomIndex].word.toUpperCase();
    let riddle = optionArray[randomIndex].riddle;
    let displayItem = chosenWord.replace(/./g, '<span class="dashes">_</span>')
    userInputSection.innerHTML = riddle + "<br>"+displayItem;
};

const initializer = () => {
  winCount = 0;
  count = 0;
  hintCount = 0;
 
  // Initially erase all content and hide letters and new game button
  userInputSection.innerHTML = "";
  optionscontainer.innerHTML = "";
  lettercontainer.classList.add("hide");
  newGameContainer.classList.add("hide");
  lettercontainer.innerHTML = "";
 
  // For creating letter buttons
  for (let i = 65; i < 91; i++) {
    let button = document.createElement("button");
    button.classList.add("letters");
    // Number to ASCII[A-Z]
    button.innerText = String.fromCharCode(i);
    // Character button click
    button.addEventListener("click", () => {
      let charArray = chosenWord.split("");
      let dashes = document.getElementsByClassName("dashes");
      // If array contains clicked value replace the matched dash with letter else draw on canvas
      if (charArray.includes(button.innerText)) {
        charArray.forEach((char, index) => {
          // If character in array is same as clicked button
          if (char === button.innerText) {
            // Replace dash with letter
            dashes[index].innerText = char;
            // Increment counter
            winCount += 1;
            // If winCount equals word length
            if (winCount == charArray.length) {
              resultText.innerHTML = `<h2 class='win-msg'>You Win!!</h2><p>The word was <span>${chosenWord}</span></p>`;
              // Block all buttons
              blocker();
            }
          }
        });
      } else {
        // Lose count
        count += 1;
        // For drawing man
        drawMan(count);
        // Count==6 because head,body,left arm, right arm,left leg,right leg
        if (count == 6) {
          resultText.innerHTML = `<h2 class='lose-msg'>You Lose!!</h2><p>The word was <span>${chosenWord}</span></p>`;
          blocker();
        }
      }
      // Disable clicked button
      button.disabled = true;
    });
    lettercontainer.append(button);
  }

   for (let i = 30; i < 58; i++) {
    let button = document.createElement("button");
    button.classList.add("letters");
    // Number to ASCII[A-Z]
    button.innerText = String.fromCharCode(i);
    // Character button click
    button.addEventListener("click", () => {
      let charArray = chosenWord.split("");
      let dashes = document.getElementsByClassName("dashes");
      // If array contains clicked value replace the matched dash with letter else draw on canvas
      if (charArray.includes(button.innerText)) {
        charArray.forEach((char, index) => {
          // If character in array is same as clicked button
          if (char === button.innerText) {
            // Replace dash with letter
            dashes[index].innerText = char;
            // Increment counter
            winCount += 1;
            // If winCount equals word length
            if (winCount == charArray.length) {
              resultText.innerHTML = `<h2 class='win-msg'>You Win!!</h2><p>The word was <span>${chosenWord}</span></p>`;
              // Block all buttons
              blocker();
            }
          }
        });
      } else {
        // Lose count
        count += 1;
        // For drawing man
        drawMan(count);
        // Count==6 because head,body,left arm, right arm,left leg,right leg
        if (count == 6) {
          resultText.innerHTML = `<h2 class='lose-msg'>You Lose!!</h2><p>The word was <span>${chosenWord}</span></p>`;
          blocker();
        }
      }
      // Disable clicked button
      button.disabled = true;
    });
    lettercontainer.append(button);
  }
 
  displayOptions();
  // Call to canvasCreator (for clearing previous canvas and creating initial canvas)
  let { initialDrawing } = canvasCreator();
  // initialDrawing would draw the frame
  initialDrawing();
};
 
 
 
 
// Canvas
const canvasCreator = () => {
  let context = canvas.getContext("2d");
  context.beginPath();
  context.strokeStyle = "#000";
  context.lineWidth = 2;
 
  // For drawing lines
  const drawLine = (fromX, fromY, toX, toY) => {
    context.moveTo(fromX, fromY);
    context.lineTo(toX, toY);
    context.stroke();
  };
 
  const head = () => {
    context.beginPath();
    context.arc(70, 30, 10, 0, Math.PI * 2, true);
    context.stroke();
  };
 
  const body = () => {
    drawLine(70, 40, 70, 80);
  };
 
  const leftArm = () => {
    drawLine(70, 50, 50, 70);
  };
 
  const rightArm = () => {
    drawLine(70, 50, 90, 70);
  };
 
  const leftLeg = () => {
    drawLine(70, 80, 50, 110);
  };
 
  const rightLeg = () => {
    drawLine(70, 80, 90, 110);
  };
 
  // Initial frame
  const initialDrawing = () => {
    // Clear canvas
    context.clearRect(0, 0, context.canvas.width, context.canvas.height);
    // Bottom line
    drawLine(10, 130, 130, 130);
    // Left line
    drawLine(10, 10, 10, 131);
    // Top line
    drawLine(10, 10, 70, 10);
    // Small top line
    drawLine(70, 10, 70, 20);
  };
 
  return { initialDrawing, head, body, leftArm, rightArm, leftLeg, rightLeg };
};
 
// Draw the man
const drawMan = (count) => {
  let { head, body, leftArm, rightArm, leftLeg, rightLeg } = canvasCreator();
  switch (count) {
    case 1:
      head();
      break;
    case 2:
      body();
      break;
    case 3:
      leftArm();
      break;
    case 4:
      rightArm();
      break;
    case 5:
      leftLeg();
      break;
    case 6:
      rightLeg();
      break;
    default:
      break;
  }
};

newGameButton.addEventListener("click", initializer);
window.onload = initializer;
