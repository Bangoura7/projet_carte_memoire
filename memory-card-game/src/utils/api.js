// Fetch 4 random Pokémon with their images
export const fetchPokemonCards = async () => {
  try {
    const randomIds = Array.from({ length: 4 }, () => 
      Math.floor(Math.random() * 1025) + 1
    );
    
    const pokemonPromises = randomIds.map(id =>
      fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
        .then(res => res.json())
    );
    
    const pokemonData = await Promise.all(pokemonPromises);
    
    return pokemonData.map(pokemon => ({
      id: pokemon.id,
      name: pokemon.name,
      image: pokemon.sprites.other['official-artwork'].front_default,
      uniqueId: `${pokemon.id}-0` // Pour les paires
    }));
  } catch (error) {
    console.error('Erreur lors de la récupération des Pokémon:', error);
    throw error;
  }
};

// Créer les paires de cartes
export const createCardPairs = (pokemonCards) => {
  return [
    ...pokemonCards.map(card => ({
      ...card,
      uniqueId: `${card.id}-0`,
      pairId: card.id
    })),
    ...pokemonCards.map(card => ({
      ...card,
      uniqueId: `${card.id}-1`,
      pairId: card.id
    }))
  ];
};
