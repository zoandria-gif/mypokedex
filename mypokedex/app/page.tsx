'use client';
import { useState, useEffect } from 'react';
import { getPokemon } from '../lib/pokeapi';
import PokemonCard from '../components/pokemonCard';
import { getPokemonDetails } from '../lib/pokdetails';

type Pokemon = {
  id: number;
  name: string;
  image: string;
};
export default function Home() {
  const [pokemons, setPokemon] = useState<Pokemon[]>([]);

  useEffect(() => {
    const fetchPokemon = async () => {
      const data = await getPokemon();
      const details = await Promise.all(
        data.map((p: { name: string; url: string }) => getPokemonDetails(p.url))
      );
      setPokemon(details);
    };
    fetchPokemon();
  }, []);

  return (
    <><h1>Welcome to the Pokedex!</h1><div className="pokemon-list">
      {pokemons.map((pokemon) => (
        <PokemonCard  
          key={pokemon.id}
          id={pokemon.id}
          name={pokemon.name}
          image={pokemon.image} />
      ))}
    </div></>
  );
}
