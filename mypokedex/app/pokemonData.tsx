import { getPokemon } from '../lib/pokeapi';
import { getPokemonDetails } from '../lib/pokdetails';
import PokemonList from '../components/PokemonList';

export default async function PokemonData() {
  const pokemonList = await getPokemon();
  const pokemonDetails = await Promise.all(
    pokemonList.map((pokemon : { name: string , url: string }) => getPokemonDetails(pokemon.url))
  );

  return (

      <PokemonList pokemons={pokemonDetails} />
    
  );
}