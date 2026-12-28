
import { getPokemonFull } from "../../../lib/PokemonFull";
import Link from "next/link";

export default async function PokemonContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const pokemonDetails = await getPokemonFull((await params).id);

  return (
    <div className="pokemon-details">
      <Link href="/" className="back-link">
        <p>◎ Back to Pokedex</p>
      </Link>

      <h1>{pokemonDetails.name}</h1>

      <img src={pokemonDetails.image} alt={pokemonDetails.name} />

      <p>Height: {pokemonDetails.height}</p>
      <p>Weight: {pokemonDetails.weight}</p>
      <p>Types: {pokemonDetails.types.join(", ")}</p>
    </div>
  );
}
