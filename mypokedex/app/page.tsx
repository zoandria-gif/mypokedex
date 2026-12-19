import { getPokemon } from '../lib/pokeapi';
import { getPokemonDetails } from '../lib/pokdetails';
import PokemonList from '../components/PokemonList';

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
      <PokemonList pokemons={pokemonDetails} />
    </>
  );
}
