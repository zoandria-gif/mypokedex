
import { cacheLife} from 'next/cache';
const url = 'https://pokeapi.co/api/v2/pokemon?limit=100';


export async function getPokemon() {
  "use cache";
  cacheLife("days"); // Cache for 24 hours
  const res = await fetch(url);
  const data = await res.json();
  return data.results;
}