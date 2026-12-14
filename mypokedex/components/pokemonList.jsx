import { useEffect, useState } from "react";
import { getPokemonApi } from "../PokeApi/Pokeapi";
import { getPokemonDetails } from "../PokeApi/Pokeapi";
import PokemonCard from "./pokemonCard";

 function PokemonList() {
    const [ pokemons, setPokemon ] = useState ([]);
    const [ search, setSearch ] = useState ("");
    const filteredPokemons = pokemons.filter((pokemon) =>
        pokemon.name.toLowerCase().includes(search.toLowerCase())
    );

 useEffect  (()=> {
    async function loadPokemons() {
        
        const list = await getPokemonApi();
        const promises = list.map(pokemon=> getPokemonDetails(pokemon.url));
       const details = await Promise.all(promises);
         setPokemon(details);
    }
    loadPokemons(); 
 },[]);
return (
    <div>
        <input type="text" 
        placeholder="Search Pokemon..." 
        onChange={
            (e)=> setSearch(e.target.value)
        } /> 
        <div className="pokemon-list">
            {filteredPokemons.map((pokemon) => (
                <PokemonCard
                    key={pokemon.id}
                    id={pokemon.id}
                    name={pokemon.name}
                    image={pokemon.image}
                />
            ))}
        </div>
    </div>
    );
}
export default PokemonList;