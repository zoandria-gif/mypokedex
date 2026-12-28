import { cacheLife } from 'next/cache';
export async function getPokemonFull(id) {
  "use cache";
  cacheLife("days"); // Cache for 24 hours
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const result = await response.json();

  return {
    id: result.id,
    name: result.name,
    image: result.sprites.other["official-artwork"].front_default,
    height: result.height,
    weight: result.weight,
    types: result.types.map((t) => t.type.name)
  };
}