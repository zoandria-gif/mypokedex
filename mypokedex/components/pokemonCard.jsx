function PokemonCard({ id, name, image }) {
    return (
        <div className="pokemon-card">
            <p className="pokemon-id">#{id}</p>
            <img src={image} alt={name} />
            <p className="pokemon-name">{name}</p>
        </div>
    );
}

export default PokemonCard;