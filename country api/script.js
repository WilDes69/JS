let Search = document.getElementById("submit");
let countryInp = document.getElementById("countryName");

Search.addEventListener("click", ()=>{
    let CountryName = countryInp.value;
    let finalURL = `https://restcountries.com/v3.1/name/${CountryName}?fullText=true`;
    console.log(finalURL);
    fetch(finalURL)
    .then((response) => response.json())
    .then((data)=>{
     console.log(data[0]);
        console.log(data[0].capital[0]);
        console.log(data[0].flags.svg);
        console.log(data[0].name.common);
       
    });
    result.innerHTML = `<img src="${data[0].flags.svg}" class="flag-img">`

})      