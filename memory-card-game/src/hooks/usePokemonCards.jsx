import { useEffect, useState } from 'react';
import { fetchPokemonCards, createCardPairs } from '../utils/api';

export const usePokemonCards = () => {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadCards = async () => {
      try {
        setLoading(true);
        const pokemonCards = await fetchPokemonCards();
        const pairedCards = createCardPairs(pokemonCards);
        setCards(pairedCards);
        setError(null);
      } catch (err) {
        setError(err.message);
        setCards([]);
      } finally {
        setLoading(false);
      }
    };

    loadCards();
  }, []);

  return { cards, loading, error };
};
