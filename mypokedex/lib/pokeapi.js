const url = 'https://pokeapi.co/api/v2/pokemon?limit=100';

export async function getPokemon() {
  const res = await fetch(url);
  const data = await res.json();
  return data.results;
}