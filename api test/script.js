

 async function fetchData() {
        try{
            const PokemonName = document.getElementById("PokemonName").value.toLowerCase();

            const  response = await fetch(`https://pokeapi.co/api/v2/pokemon/${PokemonName}`);
            if (!response.ok){
                throw new Error("Couldnt fetch data");
            }

            const data = await response.json();
            const pokemonSprite = data.sprites.front_default;
            const images = document.getElementById("images");
            images.src = pokemonSprite;
            images.style.margin = "100px";
            images.style.width = "200px"
            images.style.alignContent = "center";
            images.classList.add = "imgs";
        }
        catch(error){
            console.error(error);
        }
    }
