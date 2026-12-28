import PokemonContent from "./pokemonContent";
import { Suspense } from "react";
export default function PokemonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p>Loading Pokémon...</p>}>
      <PokemonContent params={params} />
    </Suspense>
  );
}