var Oddbtn = document.getElementById("Oddbtn");
var num = document.getElementById("Number");
function generateRandom(){
    var rndm = Math.floor(Math.random()*100)
    num.textContent = rndm;
}
generateRandom();