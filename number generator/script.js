
var num = document.getElementById("Number");
var btn = document.getElementById("Btn");
btn.onclick = function Generate(){
    var Rndm = Math.ceil(Math.random()*1000);
    num.textContent = Rndm;
}
