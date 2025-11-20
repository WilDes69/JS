const api = "https://api.exchangerate-api.com/v4/latest/USD";
const input = document.getElementById("Input1");
const finalResult = document.getElementById("Final-Result")
const fromCurrency = document.getElementById("selectionFrom");
const toCurrency = document.getElementById("selectionTo");
let searchValue;
window.addEventListener("DOMContentLoaded", () => {
    fetch(api).then(res => res.json()).then(data => {
        const currentCurrencyKeys = Object.keys(data.rates);
       
        currentCurrencyKeys.forEach(currency =>{
            const option1 = document.createElement("option")
            option1.value = currency;
            option1.textContent = currency;
            fromCurrency.appendChild(option1)
            const option2 = document.createElement("option")
            option2.value = currency;
            option2.textContent = currency;
            toCurrency.appendChild(option2); 
           

        }) 
        
    })
    
});

function getResult(){
    fetch(`${api}`).then(currency => {
        return currency.json();
        
    }).then(displayResult);
}


function displayResult(currency){
    let fromRate = currency.rates[fromCurrency.value];
    let toRate = currency.rates[toCurrency.value];
    finalResult.innerHTML = ((toRate/fromRate)*input.value).toFixed(2);
}

function Reset(){
    finalResult.innerHTML = ""
    input.value = "" 
}

