import { useEffect, useState } from 'react';
import { ScoreBoard } from './components/ScoreBoard';
import { GameBoard } from './components/GameBoard';
import { useGame } from './hooks/useGame.jsx';
import { usePokemonCards } from './hooks/usePokemonCards.jsx';
import './App.css';

function App() {
  const { cards: pokemonCards, loading, error } = usePokemonCards();
  const [initialCards, setInitialCards] = useState([]);
  
  const {
    cards,
    flipped,
    matched,
    score,
    bestScore,
    moves,
    isGameWon,
    handleCardClick,
    restartGame
  } = useGame(initialCards);

  // Initialiser les cartes une seule fois
  useEffect(() => {
    if (pokemonCards.length > 0 && initialCards.length === 0) {
      setInitialCards(pokemonCards);
    }
  }, [pokemonCards, initialCards]);

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <p>⏳ Chargement des Pokémon...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">
          <p>❌ Erreur: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <ScoreBoard
        score={score}
        bestScore={bestScore}
        moves={moves}
        isGameWon={isGameWon}
        onRestart={restartGame}
      />
      {cards.length > 0 && (
        <GameBoard
          cards={cards}
          flipped={flipped}
          matched={matched}
          onCardClick={handleCardClick}
        />
      )}
    </div>
  );
}

export default App;
