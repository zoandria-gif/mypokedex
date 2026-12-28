'use client';
import {  useState } from "react";
import PokemonCard from "./PokemonCard";


export default function PokemonList({pokemons}) {
    const [ search, setSearch ] = useState ("");
    const filteredPokemons = pokemons.filter((pokemon) =>
        pokemon.name?.toLowerCase().includes(search.toLowerCase())
    );
    /* ?: si name est null ou undefined, on ne fait pas l'appel à toLowerCase() et on ne déclenche pas d'erreur. */

 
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
