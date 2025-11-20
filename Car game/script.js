const score = document.querySelector(".Score");
const startScreen = document.querySelector(".StartScreen");
const GameArea = document.querySelector(".GameArea");
 
let player = { speed: 5, score: 0 };
let highest = 0;
 
let keys = { ArrowUp: false, ArrowDown: false, ArrowRight: false, ArrowLeft: false };
 
startScreen.addEventListener("click", start);
document.addEventListener("keydown", keyDown);
document.addEventListener("keyup", keyUP);
 
function keyDown(e) {
  e.preventDefault();
  keys[e.key] = true;
}
 
function keyUP(e) {
  e.preventDefault();
  keys[e.key] = false;
}
 
function moveLines() {
  let lines = document.querySelectorAll('.lines');
  lines.forEach(function(item) {
    if (item.y >= 700) {
      item.y = -100;
    }
    item.y += player.speed;
    item.style.top = item.y + 'px';
  });
}
 
function EndGame() {
  player.start = false;
  startScreen.classList.remove('hide');
  GameArea.innerHTML = '';
}
 
function moveCar(car) {
  let other = document.querySelectorAll('.other');
  let carRect = car.getBoundingClientRect();
  let carBox = {
    top: carRect.top + 10,
    bottom: carRect.bottom - 10,
    left: carRect.left + 10,
    right: carRect.right - 10
  };
 
  other.forEach(function(item) {
    let itemRect = item.getBoundingClientRect();
    if (
      carBox.bottom >= itemRect.top &&
      carBox.top <= itemRect.bottom &&
      carBox.right >= itemRect.left &&
      carBox.left <= itemRect.right
    ) {
      console.log('HIT');
      EndGame();
    }
 
    if (item.y >= 750) {
      item.y = -300;
      item.style.left = Math.floor(Math.random() *GameArea.clientWidth) + 'px';
    }
 
    item.y += player.speed;
    item.style.top = item.y + 'px';
  });
 
}
 
function gamePlay() {
  let car = document.querySelector('.car');
  let road = GameArea.getBoundingClientRect();
 
  if (player.start) {
    moveLines();
    moveCar(car);
 
    if (keys.ArrowUp && player.y > road.top + 70) {
      player.y -= player.speed;
    }
    if (keys.ArrowDown && player.y < road.bottom - 70) {
      player.y += player.speed;
    }
    if (keys.ArrowLeft && player.x > 0) {
      player.x -= player.speed;
    }
    if (keys.ArrowRight && player.x < road.width - car.offsetWidth) {
      player.x += player.speed;
    }
 
    car.style.top = player.y + 'px';
    car.style.left = player.x + 'px';
 
    window.requestAnimationFrame(gamePlay);
    player.score++;
    score.innerHTML = "Ur score = " + player.score;
  }
}
 
function start() {
  startScreen.classList.add('hide');
  GameArea.innerHTML = '';
 
  let car = document.createElement('div');
  car.setAttribute('class', 'car');
  GameArea.appendChild(car);
 
  player.start = true;
  player.score = 0;
  player.x = 150;
  player.y = 500;
  car.style.left = player.x + 'px';
  car.style.top = player.y + 'px';
 
  window.requestAnimationFrame(gamePlay);
 
  for (let x = 0; x < 5; x++) {
    let roadline = document.createElement('div');
    roadline.setAttribute('class', 'lines');
    roadline.y = x * 150;
    roadline.style.top = roadline.y + 'px';
    GameArea.appendChild(roadline);
  }
 
  for (let x = 0; x < 3; x++) {
    let othercar = document.createElement('div');
    othercar.setAttribute('class', 'other');
    othercar.y = (x + 1) * 350 * -1;
    othercar.style.top = othercar.y + 'px';
    othercar.style.left = Math.floor(Math.random() * 350) + 'px';
    GameArea.appendChild(othercar);
  }
}
