const url = "https://v2.jokeapi.dev/joke/Any?blacklistFlags=religious";
const btn = document.getElementById("btn");
const joke = document.getElementById("joke")

let getJoke = () => {
    fetch(url)
    .then(data => data.json())
    .then(item => {
        joke.textContent = item.joke.toUpperCase();
    });
}

getJoke();