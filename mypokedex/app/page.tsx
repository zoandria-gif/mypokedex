import { getPokemon } from '../lib/pokeapi';
import { getPokemonDetails } from '../lib/pokdetails';
import PokemonCard from '../components/pokemonCard';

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
      <div className="pokemon-list">
        {pokemonDetails.map((pokemon) => (
          <PokemonCard
            key={pokemon.id}
            id={pokemon.id}
            name={pokemon.name}
            image={pokemon.image}
          />
        ))}
      </div>
    </>
  );
}
