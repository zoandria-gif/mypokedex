import Link from 'next/link';
function PokemonCard({ id, name, image }) {
    return (
        <Link href={`/pokemon/${id}`} className="pokemon-card-link">
            <div className="pokemon-card">
                <p className="pokemon-id">#{id}</p>
                <img src={image} alt={name} />
                <p className="pokemon-name">{name}</p>
            </div>
        </Link>
    );
}

export default PokemonCard;