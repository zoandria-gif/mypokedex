import { getPokemonFull } from "../../../lib/PokemonFull";


export default async function PokemonPage({ params }: { params: Promise <{ id: string } >}) {
  const pokemonDetails = await getPokemonFull((await params).id);
  return (
    <div className="pokemon-details">
      <h1>{pokemonDetails.name}</h1>
      <img src={pokemonDetails.image} alt={pokemonDetails.name} />
      <p>Height: {pokemonDetails.height}</p>
      <p>Weight: {pokemonDetails.weight}</p>
      <p>Types: {pokemonDetails.types.join(', ')}</p>
    </div>
  );
}