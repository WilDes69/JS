const toFahrenheit = document.getElementById("toFahrenheit");
const toCelcius = document.getElementById("toCelcius");
const result = document.getElementById("result");
const UserInput = document.getElementById("UserInput");
let temp;

function Convert(){
    if(toFahrenheit.checked){
        temp = Number(UserInput.value);
        temp = temp*9/5 + 32;
        result.textContent = temp.toFixed(1)+"F";
    }
     else if(toCelcius.checked){
        temp = Number(UserInput.value);
        temp = (temp-32) *5/9;
        result.textContent = temp.toFixed(1)+"C";
    }
    else{
        result.textContent = "Select a Unit";
    }
}