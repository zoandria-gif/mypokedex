import { getPokemon } from '../lib/pokeapi';
import { getPokemonDetails } from '../lib/pokdetails';
import PokemonList from '../components/PokemonList';
import { Suspense } from 'react';
import PokemonData from './pokemonData';

export default async function Home() {
  const pokemonList = await getPokemon();
  const pokemonDetails = await Promise.all(
    pokemonList.map(async (pokemon: { name: string; url: string }) => {
      const details = await getPokemonDetails(pokemon.url);
      return details;
    })
  );
 return (
    <>
      <h1>Welcome to the Pokedex!</h1>
      <Suspense fallback={<p>Loading Pokemon...</p>}>
        <PokemonData />
      </Suspense>
    </>
  );
}
