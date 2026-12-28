import { cacheLife } from 'next/cache';
export async function getPokemonDetails(url) {
  "use cache";
  cacheLife("days");
    try{
  const response = await fetch(url);
  if(!response.ok){
    throw new Error (`Response status : ${response.status}`)
  }
  const result = await response.json();
  return {id : result.id, name : result.name, image: result.sprites.other["official-artwork"].front_default};


  }catch(error){
    console.log(error.message);
  }
  return { id : null, name: null, image: null };
}