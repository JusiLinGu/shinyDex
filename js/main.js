const listaPokemon = document.querySelector("#listaPokemon");
const botonesHeader = document.querySelectorAll(".btn-header");
let URL = "https://pokeapi.co/api/v2/pokemon/";

//Un array para todas las promesas que vamos a recibir de la peticion fetch
const promesas = [];
//Una variable para guardar toda la informacion recibida de la api
let pokedexCompleta = [];

for (let i = 1; i <= 151; i++) {
    //Agregamos una promesa al array por cada pokemon (151 pokemon)
    promesas.push(
        //Se realiza la peticion a la api con i que equivale al numero de pokedex siendo este su identificador
        fetch(URL + i)
            .then(respuesta => respuesta.json()) //Se convierte a un objeto javascript a partir del json que recibimos
    )
}

    //Esperamos a que todas las promesas respondan y mantiene el orden original sin importar cual terminó primero
    Promise.all(promesas)
        .then(pokedex => { //pokedex es un array con los datos de los 151 pokemon
            
            pokedexCompleta = pokedex; //guardamos los 151 pokemon

            pokedex.forEach(datosPokemon => { //Recorremos cada objeto pokemon almacenado en el array pokedex usando datosPokemon
                mostrarPokemon(datosPokemon); //Llamamos a la funcion mostrarPokemon y le pasamos los datos del pokemon en turno
            });
        });

function mostrarPokemon(pokemon) {

    let idPokemon = pokemon.id.toString().padStart(3, '0');

    let tipos = pokemon.types.map(type => 
        `<p class="tipo ${type.type.name}">${type.type.name}</p>`)
        .join('');
        
    let habilidades = pokemon.abilities.map(habilidad => {
        const tipoHabilidad = habilidad.is_hidden ? "hOculta" : "habilidad";
        return `<p class="${tipoHabilidad}">${habilidad.ability.name}</p>`
    }).join('');

    const alturaPokemon = pokemon.height / 10;
    const pesoPokemon = pokemon.weight / 10;

    const div = document.createElement("div");
    div.classList.add("pokemon");
    div.innerHTML = `
    <p class="pokemon-id-back">#${idPokemon}</p>
                        <div class="pokemon-imagen">
                            <!-- <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/${pokemon.id}.png" 
                            alt="${pokemon.name} shiny"> -->
                            <img src="${pokemon.sprites.other["official-artwork"].front_shiny}"
                            alt="${pokemon.name} shiny">
                        </div>
                        <div class="pokemon-info">
                            <div class="nombre-contenedor">
                                <p class="pokemon-id">#${idPokemon}</p>
                                <h2 class="pokemon-nombre">${pokemon.name}</h2>
                            </div>
                            <div class="pokemon-tipos">
                                ${tipos}
                            </div>
                            <div class="pokemon-habilidades">
                                ${habilidades}
                            </div>
                            <div class="pokemon-stats">
                                <p class="stat">${alturaPokemon} m</p>
                                <p class="stat">${pesoPokemon} kg</p>
                            </div>
                        </div>
    `;
    listaPokemon.append(div);
}

botonesHeader.forEach(boton => boton.addEventListener("click", (event) => {
    const botonId = event.currentTarget.id;

    listaPokemon.innerHTML = "";

    //Filtrar los pokemon por tipos y habilidades
    pokedexCompleta.forEach(datosPokemon => {
        //Todos los tipos y todas las habilidades
        if (botonId == "ver-todos" || botonId == "habilidad") {
            mostrarPokemon(datosPokemon);
        //Filtrar por habilidades ocultas
        } else if (botonId == "hOculta") {
            const habilidadOculta = datosPokemon.abilities.some(ability => ability.is_hidden);
            
            if (habilidadOculta) {
                mostrarPokemon(datosPokemon);
            }
        //Filtrar por un tipo especifico
        } else {
            const tipos = datosPokemon.types.map(type => //Con some
                type.type.name);                         //type.type.name == botonId

            if (tipos.includes(botonId)) {              //if (tipos) {
                mostrarPokemon(datosPokemon);
            }

            //if (datosPokemon.types.some(type => type.type.name == botonId)) { mostrarPokemon(datosPokemon); }
        }
    });
}));

    /*
    botonesHeader.forEach(boton => boton.addEventListener("click", (event) => {
    const botonId = event.currentTarget.id;

    listaPokemon.innerHTML = "";

    const promesasTipos = [];

    for (let i = 1; i <= 151; i++) {
    //Agregamos una promesa al array por cada pokemon (151 pokemon)
        promesasTipos.push(
        //Se realiza la peticion a la api con i que equivale al numero de pokedex siendo este su identificador
            fetch(URL + i)
                .then(respuesta => respuesta.json()) //Se convierte a un objeto javascript a partir del json que recibimos
        )
    }
    
    Promise.all(promesasTipos)
        .then(pokedex => {
            pokedex.forEach(datosPokemon => { 
                const tipos = datosPokemon.types.map(type => type.type.name);
                //if (tipos.some(tipo => tipo.includes(botonId))) { Innecesario ya que includes es mas preciso
                if (tipos.includes(botonId)) {
                    mostrarPokemon(datosPokemon);
                }
            });
        });

    }));
    */